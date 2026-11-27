import { VerticalPitchDeckPage } from '@/pitchdeck/ProsperPitchDeckPage';
import { PROSPER_DECK_SLIDES as BROWSER_DECK_SLIDES } from '@/pitchdeck/browserContent';

/** Browser pitch deck — cloned from Business; edit `browserContent.ts`. */
export function BrowserPitchDeckPage() {
  return (
    <VerticalPitchDeckPage
      coverAccent="For Business"
      brandName="AIWEB Browser"
      documentTitle="AIWEB — Browser Pitch Deck"
      accentTone="business"
      deckSlides={BROWSER_DECK_SLIDES}
    />
  );
}
