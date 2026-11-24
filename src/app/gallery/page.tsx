import { CtaBand } from "@/components/catering/CtaBand";
import { GalleryGrid } from "@/components/catering/GalleryGrid";
import { PageHero } from "@/components/ui/Section";
import { GALLERY } from "@/data/gallery";
import { pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata({
  title: "Food & Event Gallery",
  description: "Biryani, karahi, kababs, sweets and buffet setups: a visual taste of the Pakistani catering Alam Pakwan House prepares for events in Karachi.",
  path: "/gallery",
  image: "biryani-spread",
});

export default function GalleryPage() {
  return (
    <>
      <PageHero
        eyebrow="Gallery"
        title={
          <>
            A taste of <em className="text-accent-text">what we serve</em>
          </>
        }
        intro="Dishes and buffet setups from our menu. Tap any photo to view it full screen; use the arrow keys to browse."
        crumbs={[{ name: "Gallery", path: "/gallery" }]}
      >
        <p className="mt-6 max-w-2xl text-sm text-fg-subtle">
          These are licensed representative photographs, not photos of our own events. We’ll replace them with photos from our kitchen and events as they are added.
        </p>
      </PageHero>
      <section className="pb-12" aria-label="Photos">
        <div className="container-page">
          <GalleryGrid items={GALLERY} />
        </div>
      </section>
      <CtaBand />
    </>
  );
}
