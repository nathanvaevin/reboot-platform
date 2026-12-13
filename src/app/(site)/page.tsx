import { Audiences, Author, CircleSection, Closing, EngineRoom, Hero, Philosophy, Pillars } from "@/components/site/Home";

export default function HomePage() {
  return (
    <>
      <Hero />
      <Philosophy />
      <Pillars />
      <EngineRoom />
      <CircleSection />
      <Audiences />
      <Author />
      <Closing />
    </>
  );
}
