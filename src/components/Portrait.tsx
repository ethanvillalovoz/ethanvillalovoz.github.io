import Image from "next/image";
import { useState } from "react";
import portrait from "../../public/images/EthanVillalovozPic-optimized.jpg";

export default function Portrait() {
  const [failed, setFailed] = useState(false);
  return <span className="portfolio-portrait">
    {failed ? (
      <span className="portfolio-profile-image portfolio-image-fallback" aria-hidden="true">EV</span>
    ) : (
      <Image src={portrait} placeholder="blur" alt="Portrait of Ethan Villalovoz" width={112} height={112}
        sizes="(max-width: 599px) 64px, 72px" unoptimized priority className="portfolio-profile-image"
        onError={() => setFailed(true)} />
    )}
  </span>;
}
