import styled from "styled-components";
import { createRenderer } from "../../utils/createRenderer";
import { CardConfig, CardProps } from "../../themeConfigs";

const render = createRenderer();

const CardContainer = styled.div`
  position: relative;
  padding: 32px;
  background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
  box-sizing: border-box;
  font-family: -apple-system, BlinkMacSystemFont, "Segoe UI", "PingFang SC",
    "Hiragino Sans GB", "Microsoft YaHei", sans-serif;

  .card-content {
    position: relative;
    border-radius: 16px;
    padding: 28px 24px;
    background: rgba(255, 255, 255, 0.95);
    backdrop-filter: blur(20px);
    height: 100%;
    color: #2d3748;
    font-size: 15px;
    line-height: 1.8;
  }

  h1, h2, h3, h4, h5, h6 {
    color: #1a202c;
    margin: 1.2em 0 0.6em;
    font-weight: 700;
    letter-spacing: -0.02em;
  }
  h1 {
    font-size: 1.75em;
    background: linear-gradient(135deg, #667eea, #764ba2);
    -webkit-background-clip: text;
    -webkit-text-fill-color: transparent;
  }
  h2 { font-size: 1.4em; color: #553c9a; }
  h3 { font-size: 1.15em; color: #6b46c1; }

  p {
    margin: 0.8em 0;
    line-height: 1.8;
    color: #4a5568;
  }

  blockquote {
    border-left: 3px solid #805ad5;
    padding: 12px 16px;
    margin: 16px 0;
    background: rgba(102, 126, 234, 0.06);
    border-radius: 0 8px 8px 0;
    color: #4a5568;
    font-size: 14px;
  }

  ul, ol {
    padding-left: 1.5em;
    margin: 12px 0;
  }
  li {
    margin: 6px 0;
    color: #4a5568;
    line-height: 1.7;
  }
  ol > li { list-style: decimal; }
  ul > li { list-style: disc; }

  pre {
    background: #f7f6fd;
    padding: 16px;
    border-radius: 10px;
    border: 1px solid rgba(102, 126, 234, 0.15);
    overflow-x: auto;
    margin: 12px 0;
    font-size: 13px;
  }
  pre code {
    font-family: "JetBrains Mono", "Fira Code", Consolas, monospace;
    color: #553c9a;
    background: none;
    padding: 0;
  }
  .md-codespan {
    background: rgba(102, 126, 234, 0.1);
    padding: 2px 6px;
    border-radius: 4px;
    color: #6b46c1;
    font-size: 0.9em;
    font-family: "JetBrains Mono", "Fira Code", Consolas, monospace;
  }

  strong { color: #553c9a; font-weight: 600; }
  em { color: #805ad5; font-style: italic; }

  table {
    border-collapse: collapse;
    width: 100%;
    margin: 16px 0;
    font-size: 14px;
  }
  thead { background: rgba(102, 126, 234, 0.08); }
  th {
    padding: 10px 12px;
    border-bottom: 2px solid #805ad5;
    text-align: left;
    font-weight: 600;
    color: #553c9a;
  }
  td {
    padding: 8px 12px;
    border-bottom: 1px solid #e2e8f0;
    color: #4a5568;
  }

  a {
    color: #667eea;
    text-decoration: none;
    border-bottom: 1px solid transparent;
    &:hover { border-bottom-color: #667eea; }
  }

  img {
    max-width: 100%;
    height: auto;
    border-radius: 10px;
    margin: 12px 0;
  }

  hr {
    border: none;
    height: 2px;
    background: linear-gradient(90deg, transparent, #805ad5, transparent);
    margin: 24px 0;
  }

  del { text-decoration: line-through; color: #a0aec0; }

  .katex-display {
    margin: 16px 0;
    overflow-x: auto;
    overflow-y: hidden;
    padding: 8px 0;
  }
  .katex { font-size: 1.05em; }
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
  name: "默认",
  component: Card,
  renderer: render,
};

export default ThemeConfig;
