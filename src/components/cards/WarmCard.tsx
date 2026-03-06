import styled from "styled-components";
import { createRenderer } from "../../utils/createRenderer";
import { CardConfig, CardProps } from "../../themeConfigs";

const render = createRenderer();

const CardContainer = styled.div`
  position: relative;
  padding: 32px;
  overflow: hidden;
  background: linear-gradient(145deg, #fdf2f8 0%, #fce7f3 30%, #fff1f2 70%, #fef3c7 100%);
  box-sizing: border-box;
  font-family: -apple-system, BlinkMacSystemFont, "Segoe UI", "PingFang SC",
    "Hiragino Sans GB", "Microsoft YaHei", sans-serif;

  &::before {
    content: "";
    position: absolute;
    top: -60px;
    right: -60px;
    width: 180px;
    height: 180px;
    border-radius: 50%;
    background: rgba(251, 146, 60, 0.12);
    filter: blur(40px);
  }

  &::after {
    content: "";
    position: absolute;
    bottom: -40px;
    left: -40px;
    width: 150px;
    height: 150px;
    border-radius: 50%;
    background: rgba(244, 114, 182, 0.1);
    filter: blur(40px);
  }

  .card-content {
    position: relative;
    border-radius: 16px;
    padding: 28px 24px;
    background: rgba(255, 255, 255, 0.85);
    border: 1px solid rgba(244, 114, 182, 0.12);
    backdrop-filter: blur(20px);
    height: 100%;
    color: #44403c;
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
    background: linear-gradient(135deg, #f472b6, #fb923c);
    -webkit-background-clip: text;
    -webkit-text-fill-color: transparent;
  }
  h2 { font-size: 1.4em; color: #be185d; }
  h3 { font-size: 1.15em; color: #db2777; }

  p {
    margin: 0.8em 0;
    line-height: 1.8;
    color: #57534e;
  }

  blockquote {
    border-left: 3px solid #f472b6;
    padding: 12px 16px;
    margin: 16px 0;
    background: rgba(244, 114, 182, 0.06);
    border-radius: 0 8px 8px 0;
    color: #78716c;
    font-size: 14px;
  }

  ul, ol {
    padding-left: 1.5em;
    margin: 12px 0;
  }
  li {
    margin: 6px 0;
    color: #57534e;
    line-height: 1.7;
  }
  ol > li { list-style: decimal; }
  ul > li { list-style: disc; }

  pre {
    background: rgba(255, 255, 255, 0.8);
    padding: 16px;
    border-radius: 10px;
    border: 1px solid rgba(244, 114, 182, 0.12);
    overflow-x: auto;
    margin: 12px 0;
    font-size: 13px;
  }
  pre code {
    font-family: "JetBrains Mono", "Fira Code", Consolas, monospace;
    color: #be185d;
    background: none;
    padding: 0;
  }
  .md-codespan {
    background: rgba(244, 114, 182, 0.08);
    padding: 2px 6px;
    border-radius: 4px;
    color: #db2777;
    font-size: 0.9em;
    font-family: "JetBrains Mono", "Fira Code", Consolas, monospace;
  }

  strong { color: #be185d; font-weight: 600; }
  em { color: #f472b6; font-style: italic; }

  table {
    border-collapse: collapse;
    width: 100%;
    margin: 16px 0;
    font-size: 14px;
  }
  thead { background: rgba(244, 114, 182, 0.06); }
  th {
    padding: 10px 12px;
    border-bottom: 2px solid #f9a8d4;
    text-align: left;
    font-weight: 600;
    color: #be185d;
  }
  td {
    padding: 8px 12px;
    border-bottom: 1px solid #fce7f3;
    color: #57534e;
  }

  a {
    color: #ec4899;
    text-decoration: none;
    border-bottom: 1px solid transparent;
    &:hover { border-bottom-color: #ec4899; }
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
    background: linear-gradient(90deg, transparent, #f9a8d4, #fbbf24, transparent);
    margin: 24px 0;
  }

  del { text-decoration: line-through; color: #a8a29e; }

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
  name: "温暖卡片",
  component: Card,
  renderer: render,
};

export default ThemeConfig;
