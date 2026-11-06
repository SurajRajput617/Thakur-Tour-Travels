"use client";
import Image from "next/image";
import { useState } from "react";

export default function CarImage({ src, alt, priority = false }: { src: string; alt: string; priority?: boolean }) {
  const [failed, setFailed] = useState(false);
  return (
    <div className="car-img">
      {failed ? (
        <div className="car-ph" role="img" aria-label={alt}>Photo coming soon<br />{alt}</div>
      ) : (
        <Image src={src} alt={alt} fill sizes="(max-width: 700px) 100vw, 360px" priority={priority} onError={() => setFailed(true)} />
      )}
    </div>
  );
}
