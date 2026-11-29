import { useState } from "react";
import { FiImage } from "react-icons/fi";

export default function ProductImage({
  src,
  alt = "Product Image",
  className = ""
}) {

  return (
    <ImageLoader
      key={src}
      src={src}
      alt={alt}
      className={className}
    />
  );
}

function ImageLoader({ src, alt, className }) {

  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(false);

  return (

    <div className={`relative w-full h-full overflow-hidden bg-[#292929] ${className}`}>

      {/* Loading Skeleton */}

      {loading && !error && (

        <div className="absolute inset-0 bg-[#353535] animate-pulse" />

      )}

      {/* Error Message */}

      {error ? (

        <div className="absolute inset-0 flex flex-col items-center justify-center gap-3 text-white/40">

          <FiImage size={35} />

          <p className="text-xs">
            Image not available
          </p>

        </div>

      ) : (

        <img
          src={src}
          alt={alt}
          loading="lazy"
          onLoad={() => setLoading(false)}
          onError={() => {
            setLoading(false);
            setError(true);
            console.error("Image not found:", src);
          }}
          className={`w-full h-full object-cover object-top transition-opacity duration-500 ${
            loading ? "opacity-0" : "opacity-100"
          }`}
        />

      )}

    </div>

  );
}