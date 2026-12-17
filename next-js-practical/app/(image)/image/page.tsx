import Image from "next/image";
import ImagePropsTable from "./_components/image-props-table";

const photos = [20, 30, 40];

export default function ImageExample() {
  return (
    <main className="space-y-8 p-4">
      <header className="space-y-2">
        <h1 className="text-2xl font-bold">Image optimization</h1>
        <p>
          Compare a hero image, a thumbnail, and a responsive gallery. Next.js
          generates image sizes and can serve modern formats such as WebP.
        </p>
      </header>

      <section className="space-y-4" aria-labelledby="hero-title">
        <h2 id="hero-title" className="text-xl font-bold">1. Hero image</h2>
        <p>
          <code>preload</code> helps the browser discover this important image
          early. Its width and height reserve a 2:1 aspect ratio, while{" "}
          <code>sizes=&quot;100vw&quot;</code> describes its approximately full-width
          display. Preload the known main image, rather than every image.
        </p>
        <Image
          src="https://picsum.photos/id/10/1600/800"
          alt="Featured gallery photograph"
          width={1600}
          height={800}
          sizes="100vw"
          preload
          className="h-auto w-full"
        />
      </section>

      <section className="space-y-4" aria-labelledby="thumbnail-title">
        <h2 id="thumbnail-title" className="text-xl font-bold">2. Fixed-size thumbnail</h2>
        <p>
          This image displays at 80 by 80 pixels. Explicit dimensions reserve its
          space, and Next.js provides image candidates for different pixel
          densities. The rounded shape is CSS and does not reduce download size.
        </p>
        <Image
          src="https://picsum.photos/id/50/160/160"
          alt="Gallery thumbnail"
          width={80}
          height={80}
          className="rounded-full"
        />
      </section>

      <section className="space-y-4" aria-labelledby="gallery-title">
        <h2 id="gallery-title" className="text-xl font-bold">3. Responsive gallery</h2>
        <p>
          <code>fill</code> occupies each positioned 4:3 container. The grid has
          one, two, or three columns, and <code>sizes</code> helps the browser
          choose a suitable download width. Lazy loading defers images until
          they are near the viewport. Quality 50 trades some detail for smaller
          files; <code>object-cover</code> controls cropping only.
        </p>
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {photos.map((id) => (
            <div key={id} className="relative aspect-[4/3]">
              <Image
                src={`https://picsum.photos/id/${id}/800/600`}
                alt={`Gallery photograph ${id}`}
                fill
                sizes="(min-width: 1024px) 33vw, (min-width: 640px) 50vw, 100vw"
                loading="lazy"
                quality={50}
                className="rounded-lg object-cover"
              />
            </div>
          ))}
        </div>
      </section>

      <section className="space-y-4" aria-labelledby="blur-title">
        <h2 id="blur-title" className="text-xl font-bold">4. Blur placeholders for local images</h2>
        <p>
          A statically imported JPG, PNG, WebP, or AVIF photo can supply its
          dimensions and blur preview automatically. For example, after adding
          a photo at <code>public/photo.jpg</code>, use:
        </p>
        <pre className="overflow-x-auto rounded border border-gray-200 p-4">
          <code>{`import photo from "@/public/photo.jpg";

<Image src={photo} alt="Describe the photograph" placeholder="blur" />`}</code>
        </pre>
        <p>
          The preview improves perceived loading rather than reducing the final
          image size. Remote images need a manually supplied, small{" "}
          <code>blurDataURL</code>. Animated images do not receive an automatic
          blur preview.
        </p>
      </section>

      <ImagePropsTable />

      <section className="space-y-2" aria-labelledby="verify-title">
        <h2 id="verify-title" className="text-xl font-bold">Check the difference in DevTools</h2>
        <p>
          Open Network, filter by Img, and compare transferred sizes at different
          viewport widths. Use a fresh reload with browser caching disabled when
          comparing downloads. Lazy images may begin loading before they become
          visible because the browser uses a proximity threshold.
        </p>
      </section>
    </main>
  );
}
