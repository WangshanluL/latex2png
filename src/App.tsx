import MarkdownEditor from "./components/MarkdownEditor";
import CardPreview from "./components/CardPreview";
import SettingsPanel from "./components/SettingsPanel";
import Layout from "./components/Layout";
import Split from "react-split";
import "./App.css";

function App() {
  const handleExport = async () => {
    const cards = document.querySelectorAll("#preview .card-page");
    if (cards.length === 0) return;

    const htmlToImage = await import("html-to-image");
    const opts = { pixelRatio: 2 };

    // Warm up fonts once on the first card
    await htmlToImage.toPng(cards[0] as HTMLElement, opts);

    if (cards.length === 1) {
      const dataUrl = await htmlToImage.toPng(cards[0] as HTMLElement, opts);
      const link = document.createElement("a");
      link.download = "md2card.png";
      link.href = dataUrl;
      link.click();
      return;
    }

    // Multiple cards: capture all in parallel, then zip
    const pngPromises = Array.from(cards).map((card) =>
      htmlToImage.toPng(card as HTMLElement, opts),
    );
    const dataUrls = await Promise.all(pngPromises);

    const JSZip = (await import("jszip")).default;
    const zip = new JSZip();
    dataUrls.forEach((dataUrl, i) => {
      zip.file(
        `md2card-${String(i + 1).padStart(2, "0")}.png`,
        dataUrl.split(",")[1],
        { base64: true },
      );
    });

    const blob = await zip.generateAsync({ type: "blob" });
    const link = document.createElement("a");
    link.download = "md2card.zip";
    link.href = URL.createObjectURL(blob);
    link.click();
    URL.revokeObjectURL(link.href);
  };

  return (
    <Layout onExport={handleExport}>
      <Split
        className="split flex-1"
        style={{ width: "calc(100% - 300px)" }}
        gutterAlign="start"
        gutterSize={10}
      >
        <div>
          <MarkdownEditor />
        </div>
        <div>
          <CardPreview />
        </div>
      </Split>
      <SettingsPanel />
    </Layout>
  );
}

export default App;
