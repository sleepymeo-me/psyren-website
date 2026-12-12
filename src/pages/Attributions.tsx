import { LegalPage } from "../components/LegalPage";
import { Mail } from "../components/ui";
import { Link } from "../lib/router";
import { SITE } from "../lib/site";

const TOC = [
  { id: "neutral", label: "Neutral Reader Notice" },
  { id: "dmca", label: "Copyright / DMCA" },
  { id: "fonts", label: "Open-Source Fonts" },
  { id: "libraries", label: "Open-Source Libraries" },
  { id: "trademarks", label: "Trademarks" },
];

const FONTS = [
  ["DM Sans", "SIL Open Font License 1.1"],
  ["Space Grotesk", "SIL Open Font License 1.1"],
  ["Instrument Serif", "SIL Open Font License 1.1"],
  ["Noto Sans", "SIL Open Font License 1.1"],
  ["Hind Siliguri", "SIL Open Font License 1.1"],
  ["Liberation Fonts", "SIL Open Font License 1.1"],
  ["DejaVu Math TeX Gyre", "GUST Font License / Free license"],
];

const LIBS = [
  ["Markdown & GFM rendering engine", "MIT / BSD-style licenses"],
  ["LaTeX math typesetting library", "MIT License"],
  ["Mermaid diagram renderer", "MIT License"],
  ["E-book (EPUB / MOBI / FB2) parsing components", "Apache 2.0 / MIT"],
  ["Office document (DOCX / PPTX / XLSX) parsing components", "Apache 2.0"],
  ["AndroidX & Jetpack libraries", "Apache License 2.0"],
  ["Kotlin standard library", "Apache License 2.0"],
];

export default function Attributions() {
  return (
    <LegalPage eyebrow="Legal" title="Content & Open-Source Notices" subtitle="Psyren stands on the shoulders of open-source. Here's our thanks — and our copyright policy." toc={TOC}>
      <h2 id="neutral">1. Neutral Document Reader</h2>
      <p>Psyren is a <strong>neutral document reader and productivity tool</strong> for content owned by or lawfully available to its users. Psyren does not host, provide, index or distribute any books, comics, documents or other copyrighted media. Users are responsible for ensuring they have the right to open, edit and export the files they use.</p>

      <h2 id="dmca">2. Copyright / DMCA Notice</h2>
      <p>We respect intellectual property rights. If you believe material associated with Psyren (such as our store listing, website or app assets) infringes your copyright, please send a notice including: identification of the copyrighted work, the allegedly infringing material and its location, your contact information, a good-faith statement, and a statement under penalty of perjury that you are authorized to act.</p>
      <p>Send copyright and DMCA notices to: <Mail email={SITE.legalEmail} />.</p>

      <h2 id="fonts">3. Bundled Open-Source Fonts</h2>
      <ul>
        {FONTS.map(([n, l]) => <li key={n}><strong>{n}</strong> — {l}</li>)}
      </ul>
      <p>This website uses DM Sans, Space Grotesk and Instrument Serif. Their SIL Open Font License 1.1 notices are available here: <Link to="/licenses/OFL-DM-Sans.txt" target="_blank" rel="noopener noreferrer">DM Sans</Link>, <Link to="/licenses/OFL-Space-Grotesk.txt" target="_blank" rel="noopener noreferrer">Space Grotesk</Link> and <Link to="/licenses/OFL-Instrument-Serif.txt" target="_blank" rel="noopener noreferrer">Instrument Serif</Link>. App fonts are distributed under their respective licenses; full app license texts are available under <strong>Settings → About → Open-Source Licenses</strong>.</p>

      <h2 id="libraries">4. Open-Source Libraries</h2>
      <p>Psyren incorporates open-source software components, including:</p>
      <ul>
        {LIBS.map(([n, l]) => <li key={n}><strong>{n}</strong> — {l}</li>)}
      </ul>
      <p>We are grateful to every maintainer and contributor. Complete component names, copyright notices and license texts are listed in-app.</p>

      <h2 id="trademarks">5. Trademarks</h2>
      <p>Android and Google Play are trademarks of Google LLC. ChatGPT is a trademark of OpenAI; Gemini of Google LLC; Claude of Anthropic; Perplexity of Perplexity AI. All other trademarks belong to their respective owners. Their mention describes compatibility only and does not imply affiliation or endorsement.</p>
    </LegalPage>
  );
}
