import { Renderer, Tokens } from "marked";

export function createRenderer(): Renderer {
  const render = new Renderer();

  // Only override renderers whose content is NOT inline-parsed
  // (i.e., no math/bold/italic/etc. can appear inside them).
  // All other elements (heading, paragraph, list, table, blockquote,
  // strong, em, del, text, etc.) use the default renderer so that
  // inline tokens (including KaTeX math) are properly rendered.

  render.code = function ({ text, lang }: Tokens.Code) {
    const langClass = lang ? ` language-${lang}` : "";
    return `<pre class="md-pre"><code class="md-code${langClass}">${text}</code></pre>`;
  };
  render.codespan = function ({ text }: Tokens.Codespan) {
    return `<code class="md-codespan">${text}</code>`;
  };
  render.image = function ({ href, text }: Tokens.Image) {
    return `<img class="md-image" src="${href}" alt="${text || ""}" />`;
  };
  render.hr = function () {
    return '<hr class="md-hr" />';
  };

  return render;
}
