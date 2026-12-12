import Image from "next/image";
import { useState } from "react";
import type { ResearchPublication } from "@/data/research";

export default function ResearchMedia({ publication, index }: { publication: ResearchPublication; index: number }) {
  const [failed, setFailed] = useState(false);
  if (failed) {
    return (
      <div className="portfolio-work-media portfolio-image-fallback" role="img" aria-label={publication.imageAlt}>
        {publication.shortTitle}
      </div>
    );
  }
  return (
    <div className="portfolio-work-media">
      <Image
        src={publication.image}
        alt={publication.imageAlt}
        width={800}
        height={500}
        unoptimized
        onError={() => setFailed(true)}
        loading={index === 0 ? "eager" : "lazy"}
        sizes="(max-width: 691px) calc(100vw - 48px), 180px"
        className="portfolio-work-image"
      />
    </div>
  );
}
