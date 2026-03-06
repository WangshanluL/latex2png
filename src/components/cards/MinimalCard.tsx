import styled from "styled-components";
import { createRenderer } from "../../utils/createRenderer";
import { CardConfig, CardProps } from "../../themeConfigs";

const render = createRenderer();

const CardContainer = styled.div`
  position: relative;
  padding: 32px;
  background: #ffffff;
  box-sizing: border-box;
  font-family: -apple-system, BlinkMacSystemFont, "Segoe UI", "PingFang SC",
    "Hiragino Sans GB", "Microsoft YaHei", sans-serif;

  .card-content {
    position: relative;
    padding: 28px 24px;
    height: 100%;
    color: #1a1a1a;
    font-size: 15px;
    line-height: 1.9;
    border-left: 3px solid #1a1a1a;
  }

  h1, h2, h3, h4, h5, h6 {
    margin: 1.2em 0 0.6em;
    font-weight: 800;
    color: #1a1a1a;
    letter-spacing: -0.03em;
  }
  h1 { font-size: 1.85em; }
  h2 { font-size: 1.45em; }
  h3 { font-size: 1.15em; }

  p { margin: 0.8em 0; line-height: 1.9; color: #333; }

  blockquote {
    border-left: 3px solid #d1d5db;
    padding: 12px 16px;
    margin: 16px 0;
    background: #f9fafb;
    color: #6b7280;
    font-size: 14px;
  }

  ul, ol { padding-left: 1.5em; margin: 12px 0; }
  li { margin: 6px 0; color: #333; line-height: 1.7; }
  ol > li { list-style: decimal; }
  ul > li { list-style: disc; }

  pre {
    background: #f3f4f6;
    padding: 16px;
    border-radius: 6px;
    overflow-x: auto;
    margin: 12px 0;
    font-size: 13px;
  }
  pre code {
    font-family: "JetBrains Mono", "Fira Code", Consolas, monospace;
    color: #1f2937;
    background: none;
    padding: 0;
  }
  .md-codespan {
    background: #f3f4f6;
    padding: 2px 6px;
    border-radius: 3px;
    color: #1f2937;
    font-size: 0.9em;
    font-family: "JetBrains Mono", "Fira Code", Consolas, monospace;
  }

  strong { color: #000; font-weight: 700; }
  em { color: #6b7280; font-style: italic; }

  table { border-collapse: collapse; width: 100%; margin: 16px 0; font-size: 14px; }
  thead { border-bottom: 2px solid #1a1a1a; }
  th { padding: 10px 12px; text-align: left; font-weight: 700; color: #1a1a1a; }
  td { padding: 8px 12px; border-bottom: 1px solid #e5e7eb; color: #333; }

  a { color: #1a1a1a; text-decoration: underline; }
  img { max-width: 100%; height: auto; margin: 12px 0; }
  hr { border: none; height: 1px; background: #1a1a1a; margin: 24px 0; }
  del { text-decoration: line-through; color: #9ca3af; }

  .katex-display { margin: 16px 0; overflow-x: auto; overflow-y: hidden; padding: 8px 0; }
  .katex { font-size: 1.05em; }
`;

const Card: React.FC<CardProps> = ({ page, width: settingWidth, height: settingHeight, containerRef }) => {
  const width = settingWidth;
  const height = ~settingHeight ? "auto" : settingHeight;
  return (
    <CardContainer className="card-page" style={{ width, height }}>
      <div className="card-content" ref={containerRef} dangerouslySetInnerHTML={{ __html: page }} />
    </CardContainer>
  );
};

const ThemeConfig: CardConfig = { name: "极简白", component: Card, renderer: render };
export default ThemeConfig;
