import { marked } from "marked";
import markedKatex from "marked-katex-extension";
import "katex/dist/katex.min.css";
import useSettingsStore from "../stores/settingsStore";
import useEditorStore from "../stores/editorStore";

import "../styles/themes.css";
import { useEffect, useState } from "react";
import { cardComponents } from "../themeConfigs";
import PaginatedMarkdownViewer from "../utils/PaginatedMarkdownViewer";
import LongMarkdownViewer from "../utils/LongMarkdownViewer";

marked.use(markedKatex({ throwOnError: false }));

const CardPreview: React.FC = () => {
  const { content: markdown } = useEditorStore();
  const {
    selectedTheme,
    cardWidth: width,
    cardHeight: height,
    viewMode,
  } = useSettingsStore();

  const [html, setHtml] = useState('');
  const Card = cardComponents[selectedTheme].component;
  const renderer = cardComponents[selectedTheme].renderer;

  async function markdownToHtml(markdown: string) {
    return await marked.parse(markdown, { renderer });
  }

  useEffect(() => {
    markdownToHtml(markdown).then(parsed => setHtml(parsed));
  }, [markdown, renderer, selectedTheme]);

  return (
    <div className="bg-gray-100 rounded-lg shadow-sm p-8 overflow-auto h-full">
      <div id="preview" style={{ display: "inline-block" }}>
        {
          viewMode === "长卡片" ? (
            <LongMarkdownViewer
              html={html}
              CardComponent={Card}
              pageWidth={width}
            />
          ) : (
            <PaginatedMarkdownViewer
              CardComponent={Card}
              pageWidth={width}
              pageHeight={height}
              html={html} />
          )
        }
      </div>
    </div>
  );
};

export default CardPreview;
