import Header from "../(main)/components/header";

export default function Galleri() {
  return (
    <div style={{ width: "100vw", height: "100vh", overflowY: "hidden" }}>
      <Header />
      <div className="watermarkBlocker" />
      <div
        className="tagembed-widget"
        style={{ width: "100%", height: "100%", overflow: "auto" }}
        data-widget-id="335310"
        data-website="1"
        suppressHydrationWarning
      ></div>
      <script
        suppressHydrationWarning
        src="https://widget.tagembed.com/embed.min.js"
        type="text/javascript"
        async
      ></script>
    </div>
  );
}
