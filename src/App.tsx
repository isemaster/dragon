import { useCallback, useState } from "react";
import { Header } from "./components/Header";
import { Hero } from "./components/Hero";
import { Manifesto, PhraseMarquee, PressStrip } from "./components/Intro";
import { Anatomy } from "./components/Anatomy";
import { Gallery } from "./components/Gallery";
import { FacingWest } from "./components/FacingWest";
import { TheText } from "./components/TheText";
import { Process } from "./components/Process";
import { Editions, Guarantees } from "./components/Editions";
import { FAQ, Testimonials } from "./components/Trust";
import { Reserve } from "./components/Reserve";
import { Footer, StickyCTA } from "./components/Footer";
import { EDITIONS, PARTS, type EditionId } from "./data/content";
import { scrollToId } from "./lib/hooks";

const MAQUETTE = EDITIONS[0];
const MAQUETTES_LEFT = MAQUETTE.editionSize - MAQUETTE.reserved;

export default function App() {
  const [edition, setEdition] = useState<EditionId>("maquette");
  const [part, setPart] = useState<string>(PARTS[0].id);

  const reserve = useCallback((id?: EditionId) => {
    if (id) setEdition(id);
    scrollToId("reserve");
  }, []);

  const reserveDefault = useCallback(() => reserve(), [reserve]);

  const goToTarget = useCallback((target: string) => {
    if (target.startsWith("#")) {
      scrollToId(target);
      return;
    }
    setPart(target);
    scrollToId("anatomy");
  }, []);

  return (
    <>
      <div className="grain" aria-hidden="true" />
      <Header onReserve={reserveDefault} remaining={MAQUETTES_LEFT} />

      <main>
        <Hero onReserve={reserveDefault} />
        <PressStrip />
        <Manifesto />
        <Anatomy active={part} onSelect={setPart} onReserve={reserveDefault} />
        <Gallery />
        <PhraseMarquee />
        <FacingWest />
        <TheText onTarget={goToTarget} />
        <Process onReserve={reserveDefault} />
        <Editions selected={edition} onSelect={setEdition} onReserve={reserve} />
        <Guarantees />
        <Testimonials />
        <FAQ />
        <Reserve edition={edition} onEditionChange={setEdition} />
      </main>

      <Footer />
      <StickyCTA onReserve={reserveDefault} remaining={MAQUETTES_LEFT} />
    </>
  );
}
