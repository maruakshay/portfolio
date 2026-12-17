import { SiteHeader } from "@/components/site-header";
import { Opening } from "@/components/story/opening";
import { Community, Credits, NextScene, Showcase, Why, Work } from "@/components/story/scenes";
import { TwoWorlds } from "@/components/story/two-worlds";

// The home page is shot like a short film (the style, not his job: Akshay is a
// senior creative AI developer, freelance). Scenes: opening, why he builds,
// what he creates, the showcase (Ferris wheel), two worlds (work / play), credits, community, next scene.
export default function Home() {
  return (
    <>
      <a
        href="#story"
        className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-20 focus:z-[70] focus:rounded-full focus:bg-ink focus:px-4 focus:py-2 focus:text-canvas"
      >
        Skip to the story
      </a>
      <SiteHeader />
      <main>
        <Opening />
        <Why />
        <Work />
        <Showcase />
        <TwoWorlds />
        <Credits />
        <Community />
      </main>
      <NextScene />
    </>
  );
}
