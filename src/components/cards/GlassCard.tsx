import styled from "styled-components";
import { createRenderer } from "../../utils/createRenderer";
import { CardConfig, CardProps } from "../../themeConfigs";

const render = createRenderer();

const CardContainer = styled.div`
  position: relative;
  padding: 32px;
  overflow: hidden;
  background: linear-gradient(135deg, #0c0c0c 0%, #1a1a2e 50%, #16213e 100%);
  box-sizing: border-box;
  font-family: -apple-system, BlinkMacSystemFont, "Segoe UI", "PingFang SC",
    "Hiragino Sans GB", "Microsoft YaHei", sans-serif;

  &::before {
    content: "";
    position: absolute;
    top: 20%;
    left: -30%;
    width: 60%;
    height: 60%;
    border-radius: 50%;
    background: radial-gradient(circle, rgba(99, 102, 241, 0.3), transparent 70%);
    filter: blur(40px);
  }

  &::after {
    content: "";
    position: absolute;
    bottom: 10%;
    right: -20%;
    width: 50%;
    height: 50%;
    border-radius: 50%;
    background: radial-gradient(circle, rgba(236, 72, 153, 0.25), transparent 70%);
    filter: blur(40px);
  }

  .card-content {
    position: relative;
    border-radius: 20px;
    padding: 28px 24px;
    background: rgba(255, 255, 255, 0.05);
    border: 1px solid rgba(255, 255, 255, 0.1);
    backdrop-filter: blur(24px);
    box-shadow: 0 8px 32px rgba(0, 0, 0, 0.3),
      inset 0 1px 0 rgba(255, 255, 255, 0.05);
    height: 100%;
    color: #e2e8f0;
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
    background: linear-gradient(135deg, #c084fc, #f472b6, #fb923c);
    -webkit-background-clip: text;
    -webkit-text-fill-color: transparent;
  }
  h2 { font-size: 1.4em; color: #e0aaff; }
  h3 { font-size: 1.15em; color: #c4b5fd; }

  p {
    margin: 0.8em 0;
    line-height: 1.8;
    color: #e2e8f0;
  }

  blockquote {
    border-left: 3px solid #a78bfa;
    padding: 12px 16px;
    margin: 16px 0;
    background: rgba(167, 139, 250, 0.06);
    border-radius: 0 10px 10px 0;
    color: #a5b4fc;
    font-size: 14px;
  }

  ul, ol {
    padding-left: 1.5em;
    margin: 12px 0;
  }
  li {
    margin: 6px 0;
    color: #e2e8f0;
    line-height: 1.7;
  }
  ol > li { list-style: decimal; }
  ul > li { list-style: disc; }

  pre {
    background: rgba(0, 0, 0, 0.25);
    padding: 16px;
    border-radius: 12px;
    border: 1px solid rgba(255, 255, 255, 0.06);
    overflow-x: auto;
    margin: 12px 0;
    font-size: 13px;
  }
  pre code {
    font-family: "JetBrains Mono", "Fira Code", Consolas, monospace;
    color: #c4b5fd;
    background: none;
    padding: 0;
  }
  .md-codespan {
    background: rgba(167, 139, 250, 0.12);
    padding: 2px 6px;
    border-radius: 4px;
    color: #a78bfa;
    font-size: 0.9em;
    font-family: "JetBrains Mono", "Fira Code", Consolas, monospace;
  }

  strong { color: #f0abfc; font-weight: 600; }
  em { color: #c4b5fd; font-style: italic; }

  table {
    border-collapse: collapse;
    width: 100%;
    margin: 16px 0;
    font-size: 14px;
  }
  thead { background: rgba(167, 139, 250, 0.08); }
  th {
    padding: 10px 12px;
    border-bottom: 1px solid rgba(167, 139, 250, 0.3);
    text-align: left;
    font-weight: 600;
    color: #c4b5fd;
  }
  td {
    padding: 8px 12px;
    border-bottom: 1px solid rgba(255, 255, 255, 0.05);
    color: #e2e8f0;
  }

  a {
    color: #a78bfa;
    text-decoration: none;
    border-bottom: 1px solid transparent;
    &:hover { border-bottom-color: #a78bfa; }
  }

  img {
    max-width: 100%;
    height: auto;
    border-radius: 12px;
    margin: 12px 0;
  }

  hr {
    border: none;
    height: 1px;
    background: linear-gradient(90deg, transparent, rgba(167, 139, 250, 0.5), rgba(244, 114, 182, 0.5), transparent);
    margin: 24px 0;
  }

  del { text-decoration: line-through; color: #64748b; }

  .katex-display {
    margin: 16px 0;
    overflow-x: auto;
    overflow-y: hidden;
    padding: 8px 0;
  }
  .katex { font-size: 1.05em; color: #f1f5f9; }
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
  name: "毛玻璃",
  component: Card,
  renderer: render,
};

export default ThemeConfig;
