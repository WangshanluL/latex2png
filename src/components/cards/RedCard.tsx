import styled from "styled-components";
import { createRenderer } from "../../utils/createRenderer";
import { CardConfig, CardProps } from "../../themeConfigs";

const render = createRenderer();

const CardContainer = styled.div`
  position: relative;
  padding: 32px;
  background: linear-gradient(145deg, #fef2f2 0%, #fee2e2 40%, #fecaca 100%);
  box-sizing: border-box;
  font-family: "PingFang SC", "Hiragino Sans GB", "Microsoft YaHei",
    -apple-system, sans-serif;

  &::before {
    content: "";
    position: absolute;
    top: 16px;
    left: 16px;
    right: 16px;
    bottom: 16px;
    border: 1px solid rgba(220, 38, 38, 0.15);
    border-radius: 4px;
    pointer-events: none;
  }

  .card-content {
    position: relative;
    padding: 28px 24px;
    height: 100%;
    color: #44403c;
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
    color: #b91c1c;
    border-bottom: 2px solid #dc2626;
    padding-bottom: 8px;
  }
  h2 { font-size: 1.4em; color: #b91c1c; }
  h3 { font-size: 1.15em; color: #dc2626; }

  p { margin: 0.8em 0; line-height: 1.8; color: #57534e; }

  blockquote {
    border-left: 3px solid #dc2626;
    padding: 12px 16px;
    margin: 16px 0;
    background: rgba(220, 38, 38, 0.04);
    border-radius: 0 6px 6px 0;
    color: #78716c;
    font-size: 14px;
  }

  ul, ol { padding-left: 1.5em; margin: 12px 0; }
  li { margin: 6px 0; color: #57534e; line-height: 1.7; }
  ol > li { list-style: decimal; }
  ul > li { list-style: disc; }

  pre {
    background: rgba(255, 255, 255, 0.7);
    padding: 16px;
    border-radius: 8px;
    border: 1px solid rgba(220, 38, 38, 0.1);
    overflow-x: auto;
    margin: 12px 0;
    font-size: 13px;
  }
  pre code {
    font-family: "JetBrains Mono", "Fira Code", Consolas, monospace;
    color: #b91c1c;
    background: none;
    padding: 0;
  }
  .md-codespan {
    background: rgba(220, 38, 38, 0.06);
    padding: 2px 6px;
    border-radius: 4px;
    color: #dc2626;
    font-size: 0.9em;
    font-family: "JetBrains Mono", "Fira Code", Consolas, monospace;
  }

  strong { color: #b91c1c; font-weight: 600; }
  em { color: #dc2626; font-style: italic; }

  table { border-collapse: collapse; width: 100%; margin: 16px 0; font-size: 14px; }
  thead { background: rgba(220, 38, 38, 0.05); }
  th { padding: 10px 12px; border-bottom: 2px solid #dc2626; text-align: left; font-weight: 600; color: #b91c1c; }
  td { padding: 8px 12px; border-bottom: 1px solid #fecaca; color: #57534e; }

  a { color: #dc2626; text-decoration: none; }
  img { max-width: 100%; height: auto; border-radius: 8px; margin: 12px 0; }
  hr { border: none; height: 1px; background: linear-gradient(90deg, transparent, #dc2626, transparent); margin: 24px 0; }
  del { text-decoration: line-through; color: #a8a29e; }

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

const ThemeConfig: CardConfig = { name: "中国红", component: Card, renderer: render };
export default ThemeConfig;
