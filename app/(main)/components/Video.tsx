"use client";

import { useEffect, useRef } from "react";
import Hls from "hls.js";

interface LiveVideoProps {
  stream: string;
}

export default function LiveVideo({ stream }: LiveVideoProps) {
  return (
    <iframe
      width="748"
      height="420"
      src={stream}
      title="Direktesending fra Terra bois"
      allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
    ></iframe>
  );
}
