import { LegalPage } from "../components/LegalPage";
import { Mail } from "../components/ui";
import { Link } from "../lib/router";
import { SITE } from "../lib/site";

const TOC = [
  { id: "acceptance", label: "Acceptance" },
  { id: "license", label: "License to Use" },
  { id: "user-content", label: "Your Content & IP" },
  { id: "responsibility", label: "Local Files & Downloads" },
  { id: "acceptable-use", label: "Acceptable Use" },
  { id: "third-party", label: "Third-Party Content" },
  { id: "ip", label: "Psyren's IP" },
  { id: "warranty", label: "Disclaimer of Warranties" },
  { id: "liability", label: "Limitation of Liability" },
  { id: "termination", label: "Termination" },
  { id: "changes", label: "Changes to Terms" },
  { id: "contact", label: "Contact" },
];

export default function Terms() {
  return (
    <LegalPage eyebrow="Legal" title="Terms of Service" subtitle="The rules for using Psyren, written as plainly as possible." toc={TOC}>
      <h2 id="acceptance">1. Acceptance of Terms</h2>
      <p>By downloading, installing or using the Psyren Android application ("Psyren"), you agree to these Terms of Service and our <Link to="/privacy-policy">Privacy Policy</Link>. If you do not agree, do not use the app. Your use of Psyren obtained through Google Play is also subject to the Google Play Terms of Service.</p>

      <h2 id="license">2. License to Use the App</h2>
      <p>Subject to these Terms, we grant you a personal, limited, non-exclusive, non-transferable, revocable license to install and use Psyren on Android devices you own or control. You may not copy, modify, reverse-engineer (except where permitted by law), redistribute, sell or sublicense the app.</p>

      <h2 id="user-content">3. Your Content & Intellectual Property</h2>
      <p>You retain <strong>all ownership rights</strong> in the documents, notes, highlights, drafts and exported PDFs you create or open with Psyren ("User Content"). Because User Content is processed on your device, we do not access, claim or license it.</p>

      <h2 id="responsibility">4. Responsibility for Local Files & Web Downloads</h2>
      <ul>
        <li>You are solely responsible for the files you open, edit, store and export, and for keeping your own backups.</li>
        <li>You are responsible for content you access or download through the built-in browser and download manager, and for ensuring you have the right to do so.</li>
        <li>Automatic file-type detection and <code>.bin</code> repair are provided as convenience features; always exercise caution with files from untrusted sources.</li>
      </ul>

      <h2 id="acceptable-use">5. Acceptable Use</h2>
      <p>You agree not to use Psyren to:</p>
      <ul>
        <li>Infringe copyrights, trademarks or other intellectual property rights of others;</li>
        <li>Access, store or distribute unlawful content;</li>
        <li>Attempt to disrupt, tamper with or circumvent the app's security features;</li>
        <li>Violate any applicable law or regulation.</li>
      </ul>

      <h2 id="third-party">6. Third-Party Websites & AI Services</h2>
      <p>Psyren can display content you paste from third-party AI services (such as ChatGPT, Gemini, Claude or Perplexity) and websites you visit in the built-in browser. Psyren is not affiliated with or endorsed by those services; their content and terms are their own responsibility. AI-generated content may be inaccurate — verify important information independently.</p>

      <h2 id="ip">7. Psyren's Intellectual Property</h2>
      <p>The Psyren name, logo, app design and software are owned by the Psyren team and protected by applicable laws. Open-source components are licensed under their respective licenses — see <Link to="/attributions">Open-Source Notices</Link>.</p>

      <h2 id="warranty">8. Disclaimer of Warranties</h2>
      <p>Psyren is provided <strong>"as is" and "as available"</strong> without warranties of any kind, express or implied, including merchantability, fitness for a particular purpose and non-infringement. We do not warrant that the app will be error-free, uninterrupted, or that every file will render perfectly.</p>

      <h2 id="liability">9. Limitation of Liability</h2>
      <p>To the maximum extent permitted by law, we shall not be liable for any indirect, incidental, special, consequential or punitive damages, or any loss of data, files, profits or goodwill arising from your use of or inability to use Psyren. Nothing in these Terms limits liability that cannot be limited under applicable law.</p>

      <h2 id="termination">10. Termination</h2>
      <p>You may stop using Psyren at any time by uninstalling it. We may suspend or end the license if you materially breach these Terms.</p>

      <h2 id="changes">11. Updates to These Terms</h2>
      <p>We may revise these Terms. Updated versions will be posted at this URL with a new effective date. Continued use of Psyren after changes take effect means you accept the revised Terms.</p>

      <h2 id="contact">12. Contact</h2>
      <p>Questions about these Terms: <Mail email={SITE.supportEmail} />.</p>
    </LegalPage>
  );
}
