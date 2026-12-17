const imageProps = [
  {
    prop: "src",
    example: 'src="https://picsum.photos/id/10/1600/800"',
    benefit: "Selects the image to optimize. Remote URLs must match remotePatterns.",
  },
  {
    prop: "alt",
    example: 'alt="Featured gallery photograph"',
    benefit: "Describes the image for accessibility; it does not reduce download size.",
  },
  {
    prop: "width / height",
    example: "width={1600} height={800}",
    benefit: "Describe the source aspect ratio and reserve space to reduce layout shift.",
  },
  {
    prop: "fill",
    example: "fill",
    benefit: "Fills a positioned parent. Give the parent a size and supply sizes for efficient downloads.",
  },
  {
    prop: "sizes",
    example: 'sizes="(min-width: 1024px) 33vw, 100vw"',
    benefit: "Helps the browser choose a suitable image width from srcset, reducing oversized downloads.",
  },
  {
    prop: "loading",
    example: 'loading="lazy"',
    benefit: "The default. Defers downloads until images are near the viewport, saving initial bandwidth.",
  },
  {
    prop: "loading",
    example: 'loading="eager"',
    benefit: "Starts loading immediately. Useful above the fold; using it everywhere competes for bandwidth.",
  },
  {
    prop: "preload",
    example: "preload",
    benefit: "Adds an early loading hint for a known hero/LCP image. Avoid preloading the whole gallery.",
  },
  {
    prop: "fetchPriority",
    example: 'fetchPriority="high"',
    benefit: "Asks the browser to prioritize a request. By itself, it does not disable lazy loading.",
  },
  {
    prop: "quality",
    example: "quality={50}",
    benefit: "Lower values usually produce smaller files with a visual-quality tradeoff. Values must be allowed in images.qualities.",
  },
  {
    prop: "placeholder / blurDataURL",
    example: 'placeholder="blur"',
    benefit: "Displays a small preview while loading. Improves perceived loading, not the final download size.",
  },
  {
    prop: "className",
    example: 'className="object-cover"',
    benefit: "Controls cropping and layout. CSS cropping does not make the downloaded image smaller.",
  },
  {
    prop: "unoptimized",
    example: "unoptimized",
    benefit: "Serves the source directly and skips resizing, quality changes, and format conversion. Use only when optimization is unsuitable.",
  },
];

export default function ImagePropsTable() {
  return (
    <section className="space-y-4" aria-labelledby="image-props-title">
      <h2 id="image-props-title" className="text-xl font-bold">
        Image props and performance
      </h2>
      <div className="overflow-x-auto">
        <table className="w-full border-collapse text-left">
          <caption className="mb-2 text-left">
            Common next/image options and how they affect loading
          </caption>
          <thead>
            <tr className="border-b border-gray-300">
              <th scope="col" className="px-4 py-2">Prop</th>
              <th scope="col" className="px-4 py-2">Example</th>
              <th scope="col" className="px-4 py-2">Purpose and performance effect</th>
            </tr>
          </thead>
          <tbody>
            {imageProps.map(({ prop, example, benefit }) => (
              <tr key={example} className="border-b border-gray-200 align-top">
                <th scope="row" className="px-4 py-2 font-normal">
                  <code>{prop}</code>
                </th>
                <td className="px-4 py-2"><code>{example}</code></td>
                <td className="px-4 py-2">{benefit}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      <p>
        In Next.js 16, priority is deprecated. Use preload for an early loading
        hint, or loading=&quot;eager&quot; when you only need to disable lazy loading.
      </p>
    </section>
  );
}
