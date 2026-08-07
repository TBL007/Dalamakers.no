import Header from "../(main)/components/header";

export default function Galleri() {
  return (
    <div style={{ width: "100vw", height: "100vh", overflowY: "hidden" }}>
      <Header />
      <embed
        src="https://widgets.sociablekit.com/instagram-feed/iframe/25703570"
        width="100%"
        height="100%"
      ></embed>
    </div>
  );
}
