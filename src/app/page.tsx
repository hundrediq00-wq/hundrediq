import { Layer } from "@/components/layer";
import { Motion } from "@/components/motion";
import { Nav } from "@/components/nav";
import { Contact } from "@/components/sections/contact";
import { Eshtraky } from "@/components/sections/eshtraky";
import { Making } from "@/components/sections/making";
import { Opening } from "@/components/sections/opening";
import { People } from "@/components/sections/people";
import { Services } from "@/components/sections/services";
import { showEshtraky, site } from "@/content/site";

const images = {
  screens: showEshtraky ? site.eshtraky.screens.map(({ image }) => image.src) : [],
  crowd: showEshtraky ? site.eshtraky.crowd.map(({ src }) => src) : [],
  founders: site.people.founders.map(({ photo }) => photo?.src),
};

export default function Home() {
  return (
    <>
      <a
        href="#main"
        className="sr-only focus:not-sr-only focus:fixed focus:top-4 focus:left-side focus:z-40 focus:bg-ink focus:px-5 focus:py-3 focus:text-white"
      >
        Skip to content
      </a>
      <Nav />
      {/* One shared parent, so that every layer can stay under the ones after it.
          The empty anchors keep links right while the layers are pinned. */}
      <div id="top" className="bg-ink">
        <main id="main" className="contents">
          <Opening />
          <div id="what-we-do" />
          <Services />
          {showEshtraky && (
            <>
              <div id="eshtraky" />
              <Eshtraky />
              <Layer tone="paper" solidNav className="bg-white">
                <Making />
              </Layer>
            </>
          )}
          <div id="people" />
          <People />
        </main>
        <Contact />
        <div id="contact" />
      </div>
      <Motion images={images} />
    </>
  );
}
