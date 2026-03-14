import React from 'react';

export default function ImageGallery({ images, title }) {
  const [activeImage, setActiveImage] = React.useState(images[0]);

  React.useEffect(() => {
    setActiveImage(images[0]);
  }, [images]);

  return (
    <div className="space-y-4">
      <div className="surface-card overflow-hidden">
        <img src={activeImage} alt={title} className="h-[420px] w-full object-cover" />
      </div>
      <div className="grid grid-cols-4 gap-3">
        {images.map((image) => (
          <button
            key={image}
            type="button"
            onClick={() => setActiveImage(image)}
            className={`overflow-hidden rounded-2xl border ${
              activeImage === image ? 'border-accent' : 'border-[var(--border)]'
            }`}
          >
            <img src={image} alt={title} className="h-24 w-full object-cover" />
          </button>
        ))}
      </div>
    </div>
  );
}
