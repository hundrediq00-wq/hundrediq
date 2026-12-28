import { getImageProps, type StaticImageData } from "next/image";
import { Layer } from "@/components/layer";
import { Motion } from "@/components/motion";
import { Nav } from "@/components/nav";
import { Contact } from "@/components/sections/contact";
import { Making } from "@/components/sections/making";
import { Opening } from "@/components/sections/opening";
import { People } from "@/components/sections/people";
import { Product } from "@/components/sections/product";
import { Services } from "@/components/sections/services";
import { SkipLink } from "@/components/skip-link";
import { type Product as ProductContent, showEshtraky, showSufra, site } from "@/content/site";

/** 750 pixels wide, as sharp as the 3D phone ever gets. The full size makes it stutter. */
const screenImage = (image: StaticImageData) =>
  getImageProps({ src: image, alt: "", width: 375 }).props.src;

const appImages = ({ screens, crowd, scanned }: ProductContent) => ({
  screens: screens.map(({ image }) => screenImage(image)),
  crowd: crowd.map(screenImage),
  scanned,
});

const images = {
  apps: {
    ...(showEshtraky && { eshtraky: appImages(site.eshtraky) }),
    ...(showSufra && { sufra: appImages(site.sufra) }),
  },
  founders: site.people.founders.map(({ photo }) => photo?.src),
};

export default function Home() {
  return (
    <>
      <SkipLink />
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
              <Product product={site.eshtraky} />
              <Layer tone="paper" solidNav className="bg-white">
                <Making />
              </Layer>
            </>
          )}
          {showSufra && (
            <>
              <div id="sufra" />
              <Product product={site.sufra} />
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
