"use client";

import dynamic from "next/dynamic";
import Header from "../(main)/components/header";

const PdfViewer = dynamic(() => import("@/app/(main)/components/pdf-viewer"), {
  ssr: false,
  loading: () => (
    <p style={{ padding: "2rem", textAlign: "center" }}>Laster inn avtale...</p>
  ),
});

export default function Kontrakt() {
  return (
    <>
      <Header />
      <div
        style={{
          width: "90vw",
          justifyContent: "right",
          alignItems: "right",
          display: "flex",
        }}
      >
        <a href="/files/Medlemsavtale.pdf" download>
          <i className="fas fa-download" />
        </a>
      </div>
      <PdfViewer file="/files/Medlemsavtale.pdf" />{" "}
    </>
  );
}
