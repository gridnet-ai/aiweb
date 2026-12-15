import { useEffect, useState } from 'react';
import { Wifi } from 'lucide-react';
import { AiWhMeterIcon } from '@/components/corp/AiWhMeterIcon';

export const NETWORK_NODES = [
  {
    id: 'sf',
    city: 'San Francisco, CA',
    // Contiguous US map % — San Francisco Bay Area
    x: 8.8,
    y: 39.0,
    labelSide: 'left' as const,
    status: 'live' as const,
    networkClass: 'AI-MAN' as const,
    detail: null as null | { place: string; pool: string },
  },
  {
    id: 'sa',
    city: 'San Antonio, TX',
    // Contiguous US map % — San Antonio, south-central Texas
    x: 46.5,
    y: 78.0,
    labelSide: 'right' as const,
    status: 'live' as const,
    networkClass: 'AI-MAN' as const,
    detail: {
      place: 'District One',
      pool: '1,000,000 aiWh pool guideline',
    },
  },
] as const;

type NetworkCoverageMapProps = {
  /** Show the San Antonio aiWh detail popup on desktop overlays. */
  showDesktopDetail?: boolean;
  className?: string;
};

function NodeBadge({
  status,
  networkClass,
}: {
  status: (typeof NETWORK_NODES)[number]['status'];
  networkClass: (typeof NETWORK_NODES)[number]['networkClass'];
}) {
  if (status !== 'live') {
    return <>In development</>;
  }

  return (
    <>
      <Wifi className="lv2p-network-badge-wifi" size={11} strokeWidth={2.5} aria-hidden />
      <span>{networkClass}</span>
    </>
  );
}

export function NetworkCoverageMap({
  showDesktopDetail = true,
  className = '',
}: NetworkCoverageMapProps) {
  const [activeIndex, setActiveIndex] = useState(0);
  const [showDetail, setShowDetail] = useState(false);

  useEffect(() => {
    const prefersReduced =
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced) {
      setActiveIndex(NETWORK_NODES.length - 1);
      setShowDetail(true);
      return;
    }

    let step = 0;
    let timer = 0;
    const run = () => {
      if (step === 0) {
        setActiveIndex(0);
        setShowDetail(false);
        timer = window.setTimeout(() => {
          step = 1;
          run();
        }, 1600);
      } else if (step === 1) {
        setActiveIndex(1);
        setShowDetail(false);
        timer = window.setTimeout(() => {
          step = 2;
          run();
        }, 1400);
      } else if (step === 2) {
        setShowDetail(true);
        timer = window.setTimeout(() => {
          step = 3;
          run();
        }, 2200);
      } else {
        setActiveIndex(-1);
        setShowDetail(false);
        timer = window.setTimeout(() => {
          step = 0;
          run();
        }, 700);
      }
    };
    run();
    return () => window.clearTimeout(timer);
  }, []);

  const focusedNode = activeIndex >= 0 ? NETWORK_NODES[activeIndex] : null;

  return (
    <div className={`lv2p-network-stage${className ? ` ${className}` : ''}`}>
      <div className="lv2p-network-grid" aria-hidden />
      <div className="lv2p-network-map-wrap">
        <img
          className="lv2p-network-map"
          src="/corporate/network/us-map.png"
          alt="Map of the contiguous United States with AIWEB network nodes. San Antonio and San Francisco are live."
        />
        {NETWORK_NODES.map((node, index) => {
          const isHighlighted = activeIndex >= index;
          const isActive = activeIndex === index;
          const isLiveNode = node.status === 'live';
          return (
            <div
              key={node.id}
              className={`lv2p-network-node lv2p-network-node--${node.labelSide}${isHighlighted ? ' is-live' : ''}${isActive ? ' is-active' : ''}${isLiveNode ? ' is-live-node' : ' is-dev-node'}`}
              style={{ left: `${node.x}%`, top: `${node.y}%` }}
            >
              <span className="lv2p-network-dot" />
              <span className="lv2p-network-pulse" />
              <div className="lv2p-network-callout lv2p-network-callout--overlay">
                <span className="lv2p-network-city">{node.city}</span>
                <span
                  className={`lv2p-network-badge${isLiveNode ? '' : ' lv2p-network-badge--dev'}`}
                >
                  <NodeBadge status={node.status} networkClass={node.networkClass} />
                </span>
              </div>
              {showDesktopDetail && node.detail && showDetail && isHighlighted ? (
                <div className="lv2p-network-detail lv2p-network-detail--overlay">
                  <div className="lv2p-network-detail-row">
                    <AiWhMeterIcon className="lv2p-network-detail-meter" value={26} max={50} size={18} />
                    <span className="lv2p-network-detail-unit">aiWh</span>
                  </div>
                  <p className="lv2p-network-detail-place">{node.detail.place}</p>
                  <p className="lv2p-network-detail-pool">{node.detail.pool}</p>
                </div>
              ) : null}
            </div>
          );
        })}
      </div>

      <div className="lv2p-network-legend" aria-live="polite">
        {focusedNode ? (
          <div key={focusedNode.id} className="lv2p-network-legend-card">
            <span className="lv2p-network-legend-marker" aria-hidden />
            <div className="lv2p-network-legend-body">
              <div className="lv2p-network-legend-callout">
                <span className="lv2p-network-city">{focusedNode.city}</span>
                <span
                  className={`lv2p-network-badge${focusedNode.status === 'live' ? '' : ' lv2p-network-badge--dev'}`}
                >
                  <NodeBadge
                    status={focusedNode.status}
                    networkClass={focusedNode.networkClass}
                  />
                </span>
              </div>
            </div>
          </div>
        ) : (
          <div className="lv2p-network-legend-placeholder" aria-hidden />
        )}
      </div>
    </div>
  );
}
