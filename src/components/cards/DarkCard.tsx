import styled from "styled-components";
import { createRenderer } from "../../utils/createRenderer";
import { CardConfig, CardProps } from "../../themeConfigs";

const render = createRenderer();

const CardContainer = styled.div`
  position: relative;
  padding: 32px;
  overflow: hidden;
  background: #0f172a;
  box-sizing: border-box;
  font-family: -apple-system, BlinkMacSystemFont, "Segoe UI", "PingFang SC",
    "Hiragino Sans GB", "Microsoft YaHei", sans-serif;

  &::before {
    content: "";
    position: absolute;
    top: -80px;
    left: -80px;
    width: 200px;
    height: 200px;
    border-radius: 50%;
    background: #6366f1;
    opacity: 0.15;
    filter: blur(60px);
  }

  &::after {
    content: "";
    position: absolute;
    bottom: -80px;
    right: -80px;
    width: 200px;
    height: 200px;
    border-radius: 50%;
    background: #22d3ee;
    opacity: 0.12;
    filter: blur(60px);
  }

  .card-content {
    position: relative;
    border-radius: 16px;
    padding: 28px 24px;
    background: rgba(15, 23, 42, 0.6);
    border: 1px solid rgba(99, 102, 241, 0.15);
    backdrop-filter: blur(20px);
    height: 100%;
    color: #cbd5e1;
    font-size: 15px;
    line-height: 1.8;
    z-index: 1;
  }

  h1, h2, h3, h4, h5, h6 {
    margin: 1.2em 0 0.6em;
    font-weight: 700;
    letter-spacing: -0.02em;
  }
  h1 {
    font-size: 1.75em;
    background: linear-gradient(135deg, #818cf8, #22d3ee);
    -webkit-background-clip: text;
    -webkit-text-fill-color: transparent;
  }
  h2 { font-size: 1.4em; color: #a5b4fc; }
  h3 { font-size: 1.15em; color: #93c5fd; }

  p {
    margin: 0.8em 0;
    line-height: 1.8;
    color: #cbd5e1;
  }

  blockquote {
    border-left: 3px solid #6366f1;
    padding: 12px 16px;
    margin: 16px 0;
    background: rgba(99, 102, 241, 0.08);
    border-radius: 0 8px 8px 0;
    color: #94a3b8;
    font-size: 14px;
  }

  ul, ol {
    padding-left: 1.5em;
    margin: 12px 0;
  }
  li {
    margin: 6px 0;
    color: #cbd5e1;
    line-height: 1.7;
  }
  ol > li { list-style: decimal; }
  ul > li { list-style: disc; }

  pre {
    background: rgba(0, 0, 0, 0.3);
    padding: 16px;
    border-radius: 10px;
    border: 1px solid rgba(99, 102, 241, 0.12);
    overflow-x: auto;
    margin: 12px 0;
    font-size: 13px;
  }
  pre code {
    font-family: "JetBrains Mono", "Fira Code", Consolas, monospace;
    color: #a5b4fc;
    background: none;
    padding: 0;
  }
  .md-codespan {
    background: rgba(99, 102, 241, 0.12);
    padding: 2px 6px;
    border-radius: 4px;
    color: #818cf8;
    font-size: 0.9em;
    font-family: "JetBrains Mono", "Fira Code", Consolas, monospace;
  }

  strong { color: #a5b4fc; font-weight: 600; }
  em { color: #c4b5fd; font-style: italic; }

  table {
    border-collapse: collapse;
    width: 100%;
    margin: 16px 0;
    font-size: 14px;
  }
  thead { background: rgba(99, 102, 241, 0.1); }
  th {
    padding: 10px 12px;
    border-bottom: 2px solid #6366f1;
    text-align: left;
    font-weight: 600;
    color: #a5b4fc;
  }
  td {
    padding: 8px 12px;
    border-bottom: 1px solid rgba(148, 163, 184, 0.1);
    color: #cbd5e1;
  }

  a {
    color: #818cf8;
    text-decoration: none;
    border-bottom: 1px solid transparent;
    &:hover { border-bottom-color: #818cf8; }
  }

  img {
    max-width: 100%;
    height: auto;
    border-radius: 10px;
    margin: 12px 0;
  }

  hr {
    border: none;
    height: 1px;
    background: linear-gradient(90deg, transparent, #6366f1, transparent);
    margin: 24px 0;
  }

  del { text-decoration: line-through; color: #64748b; }

  .katex-display {
    margin: 16px 0;
    overflow-x: auto;
    overflow-y: hidden;
    padding: 8px 0;
  }
  .katex { font-size: 1.05em; color: #e2e8f0; }
`;

const Card: React.FC<CardProps> = ({
  page,
  width: settingWidth,
  height: settingHeight,
  containerRef,
}) => {
  const width = settingWidth;
  const height = ~settingHeight ? "auto" : settingHeight;

  return (
    <CardContainer className="card-page" style={{ width, height }}>
      <div
        className="card-content"
        ref={containerRef}
        dangerouslySetInnerHTML={{ __html: page }}
      />
    </CardContainer>
  );
};

const ThemeConfig: CardConfig = {
  name: "暗夜科技",
  component: Card,
  renderer: render,
};

export default ThemeConfig;
