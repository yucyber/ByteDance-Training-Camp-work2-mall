import { useState } from 'react'

export function ImageGallery({ images }: { images: string[] }) {
  const [active, setActive] = useState(0)

  return (
    <div className="flex flex-col gap-4">
      {/* Main Image */}
      <div className="relative aspect-[4/3] w-full overflow-hidden rounded-2xl bg-gray-100 shadow-sm">
        <img
          src={images[active]}
          alt="Product Detail"
          className="h-full w-full object-cover object-center transition-all duration-500 hover:scale-105 cursor-zoom-in"
        />
      </div>

      {/* Thumbnails */}
      <div className="flex gap-4 overflow-x-auto pb-2 scrollbar-hide">
        {images.map((src, i) => (
          <button
            key={i}
            onClick={() => setActive(i)}
            className={`relative flex-shrink-0 w-20 h-20 rounded-lg overflow-hidden transition-all duration-200 ${i === active
                ? 'ring-2 ring-indigo-600 ring-offset-2 opacity-100'
                : 'opacity-70 hover:opacity-100 ring-1 ring-gray-200'
              }`}
          >
            <img
              src={src}
              alt={`Thumbnail ${i + 1}`}
              className="h-full w-full object-cover"
            />
            {i === active && (
              <div className="absolute inset-0 bg-indigo-600/10" />
            )}
          </button>
        ))}
      </div>
    </div>
  )
}
