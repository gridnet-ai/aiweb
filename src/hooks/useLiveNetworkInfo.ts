import { useEffect, useState } from 'react';

export type LiveNetworkInfo = {
  ip: string | null;
  localIp: string | null;
  city: string | null;
  region: string | null;
  country: string | null;
  org: string | null;
  timezone: string | null;
  iface: string | null;
  connectionType: string | null;
  downlink: string | null;
  /** Wi‑Fi SSID — browsers do not expose this to web apps. */
  ssid: string | null;
  /** Wi‑Fi BSSID — browsers do not expose this to web apps. */
  bssid: string | null;
  ssidStatus: 'unsupported' | 'pending' | 'ready';
  status: 'loading' | 'ready' | 'error';
};

type IpLookup = {
  ip?: string;
  city?: string;
  region?: string;
  country_name?: string;
  org?: string;
  timezone?: string;
};

function readConnectionHints(): Pick<LiveNetworkInfo, 'iface' | 'connectionType' | 'downlink'> {
  const nav = navigator as Navigator & {
    connection?: {
      effectiveType?: string;
      downlink?: number;
      type?: string;
    };
  };
  const conn = nav.connection;
  if (!conn) {
    return { iface: null, connectionType: null, downlink: null };
  }
  return {
    iface: conn.type || null,
    connectionType: conn.effectiveType || null,
    downlink: typeof conn.downlink === 'number' ? `${conn.downlink} Mbps` : null,
  };
}

function isPrivateIp(ip: string) {
  return (
    /^10\./.test(ip) ||
    /^192\.168\./.test(ip) ||
    /^172\.(1[6-9]|2\d|3[0-1])\./.test(ip) ||
    /^100\.(6[4-9]|[7-9]\d|1[01]\d|12[0-7])\./.test(ip)
  );
}

/** Best-effort LAN address via WebRTC ICE — not SSID/BSSID. */
async function discoverLocalIp(timeoutMs = 2500): Promise<string | null> {
  if (typeof RTCPeerConnection === 'undefined') return null;

  const pc = new RTCPeerConnection({ iceServers: [] });
  const found = new Set<string>();

  try {
    pc.createDataChannel('aiweb-net');
    const offer = await pc.createOffer();
    await pc.setLocalDescription(offer);

    await new Promise<void>((resolve) => {
      const done = () => resolve();
      const timer = window.setTimeout(done, timeoutMs);

      pc.onicecandidate = (event) => {
        const candidate = event.candidate?.candidate;
        if (!candidate) {
          if (event.candidate === null) {
            window.clearTimeout(timer);
            done();
          }
          return;
        }
        const match = candidate.match(
          /([0-9]{1,3}(?:\.[0-9]{1,3}){3})|([a-f0-9:]+:+[a-f0-9:]+)/i,
        );
        const ip = match?.[1] || match?.[2];
        if (ip && ip !== '0.0.0.0' && !ip.includes('.local')) {
          found.add(ip);
          if (isPrivateIp(ip)) {
            window.clearTimeout(timer);
            done();
          }
        }
      };
    });
  } catch {
    /* ignore */
  } finally {
    pc.close();
  }

  const ips = [...found];
  return ips.find(isPrivateIp) ?? ips[0] ?? null;
}

const emptyInfo = (): LiveNetworkInfo => ({
  ip: null,
  localIp: null,
  city: null,
  region: null,
  country: null,
  org: null,
  timezone: null,
  iface: null,
  connectionType: null,
  downlink: null,
  ssid: null,
  bssid: null,
  ssidStatus: 'unsupported',
  status: 'loading',
});

export function useLiveNetworkInfo(): LiveNetworkInfo {
  const [info, setInfo] = useState<LiveNetworkInfo>(emptyInfo);

  useEffect(() => {
    let cancelled = false;
    const hints = readConnectionHints();

    const apply = (partial: Partial<LiveNetworkInfo>) => {
      if (cancelled) return;
      setInfo((prev) => ({ ...prev, ...partial }));
    };

    const load = async () => {
      const localIpPromise = discoverLocalIp();

      try {
        const res = await fetch('https://ipapi.co/json/', { signal: AbortSignal.timeout(8000) });
        if (!res.ok) throw new Error(`lookup ${res.status}`);
        const data = (await res.json()) as IpLookup;
        const localIp = await localIpPromise;
        apply({
          ip: data.ip ?? null,
          localIp,
          city: data.city ?? null,
          region: data.region ?? null,
          country: data.country_name ?? null,
          org: data.org ?? null,
          timezone: data.timezone ?? Intl.DateTimeFormat().resolvedOptions().timeZone ?? null,
          iface: hints.iface,
          connectionType: hints.connectionType,
          downlink: hints.downlink,
          ssid: null,
          bssid: null,
          ssidStatus: 'unsupported',
          status: 'ready',
        });
      } catch {
        try {
          const res = await fetch('https://api.ipify.org?format=json', {
            signal: AbortSignal.timeout(6000),
          });
          if (!res.ok) throw new Error(`ipify ${res.status}`);
          const data = (await res.json()) as { ip?: string };
          const localIp = await localIpPromise;
          apply({
            ip: data.ip ?? null,
            localIp,
            city: null,
            region: null,
            country: null,
            org: null,
            timezone: Intl.DateTimeFormat().resolvedOptions().timeZone ?? null,
            iface: hints.iface,
            connectionType: hints.connectionType,
            downlink: hints.downlink,
            ssid: null,
            bssid: null,
            ssidStatus: 'unsupported',
            status: data.ip ? 'ready' : 'error',
          });
        } catch {
          const localIp = await localIpPromise;
          apply({
            ip: null,
            localIp,
            city: null,
            region: null,
            country: null,
            org: null,
            timezone: Intl.DateTimeFormat().resolvedOptions().timeZone ?? null,
            iface: hints.iface,
            connectionType: hints.connectionType,
            downlink: hints.downlink,
            ssid: null,
            bssid: null,
            ssidStatus: 'unsupported',
            status: localIp ? 'ready' : 'error',
          });
        }
      }
    };

    void load();
    return () => {
      cancelled = true;
    };
  }, []);

  return info;
}
