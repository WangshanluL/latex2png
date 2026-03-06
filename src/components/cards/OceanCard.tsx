import styled from "styled-components";
import { createRenderer } from "../../utils/createRenderer";
import { CardConfig, CardProps } from "../../themeConfigs";

const render = createRenderer();

const CardContainer = styled.div`
  position: relative;
  padding: 32px;
  overflow: hidden;
  background: linear-gradient(145deg, #eff6ff 0%, #dbeafe 40%, #bfdbfe 100%);
  box-sizing: border-box;
  font-family: -apple-system, BlinkMacSystemFont, "Segoe UI", "PingFang SC",
    "Hiragino Sans GB", "Microsoft YaHei", sans-serif;

  &::before {
    content: "";
    position: absolute;
    bottom: -60px;
    left: -60px;
    width: 180px;
    height: 180px;
    border-radius: 50%;
    background: rgba(59, 130, 246, 0.1);
    filter: blur(40px);
  }

  &::after {
    content: "";
    position: absolute;
    top: -40px;
    right: -40px;
    width: 140px;
    height: 140px;
    border-radius: 50%;
    background: rgba(99, 102, 241, 0.08);
    filter: blur(40px);
  }

  .card-content {
    position: relative;
    border-radius: 16px;
    padding: 28px 24px;
    background: rgba(255, 255, 255, 0.88);
    border: 1px solid rgba(59, 130, 246, 0.1);
    backdrop-filter: blur(20px);
    height: 100%;
    color: #1e3a5f;
    font-size: 15px;
    line-height: 1.8;
    z-index: 1;
  }

  h1, h2, h3, h4, h5, h6 {
    margin: 1.2em 0 0.6em;
    font-weight: 700;
  }
  h1 {
    font-size: 1.75em;
    background: linear-gradient(135deg, #2563eb, #3b82f6);
    -webkit-background-clip: text;
    -webkit-text-fill-color: transparent;
  }
  h2 { font-size: 1.4em; color: #1d4ed8; }
  h3 { font-size: 1.15em; color: #2563eb; }

  p { margin: 0.8em 0; line-height: 1.8; color: #374151; }

  blockquote {
    border-left: 3px solid #3b82f6;
    padding: 12px 16px;
    margin: 16px 0;
    background: rgba(59, 130, 246, 0.05);
    border-radius: 0 8px 8px 0;
    color: #6b7280;
    font-size: 14px;
  }

  ul, ol { padding-left: 1.5em; margin: 12px 0; }
  li { margin: 6px 0; color: #374151; line-height: 1.7; }
  ol > li { list-style: decimal; }
  ul > li { list-style: disc; }

  pre {
    background: #eff6ff;
    padding: 16px;
    border-radius: 10px;
    border: 1px solid rgba(59, 130, 246, 0.1);
    overflow-x: auto;
    margin: 12px 0;
    font-size: 13px;
  }
  pre code {
    font-family: "JetBrains Mono", "Fira Code", Consolas, monospace;
    color: #1d4ed8;
    background: none;
    padding: 0;
  }
  .md-codespan {
    background: rgba(59, 130, 246, 0.08);
    padding: 2px 6px;
    border-radius: 4px;
    color: #2563eb;
    font-size: 0.9em;
    font-family: "JetBrains Mono", "Fira Code", Consolas, monospace;
  }

  strong { color: #1d4ed8; font-weight: 600; }
  em { color: #3b82f6; font-style: italic; }

  table { border-collapse: collapse; width: 100%; margin: 16px 0; font-size: 14px; }
  thead { background: rgba(59, 130, 246, 0.06); }
  th { padding: 10px 12px; border-bottom: 2px solid #3b82f6; text-align: left; font-weight: 600; color: #1d4ed8; }
  td { padding: 8px 12px; border-bottom: 1px solid #dbeafe; color: #374151; }

  a { color: #2563eb; text-decoration: none; }
  img { max-width: 100%; height: auto; border-radius: 10px; margin: 12px 0; }
  hr { border: none; height: 2px; background: linear-gradient(90deg, transparent, #3b82f6, transparent); margin: 24px 0; }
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

const ThemeConfig: CardConfig = { name: "海洋蓝", component: Card, renderer: render };
export default ThemeConfig;
