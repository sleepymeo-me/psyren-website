import { LegalPage } from "../components/LegalPage";
import { Mail } from "../components/ui";
import { Link } from "../lib/router";
import { SITE } from "../lib/site";

const TOC = [
  { id: "overview", label: "Overview" },
  { id: "on-device", label: "On-Device Processing" },
  { id: "no-collection", label: "No Data Collection or Selling" },
  { id: "network", label: "Optional Network Features" },
  { id: "permissions", label: "App Permissions" },
  { id: "deletion", label: "Data Deletion & Control" },
  { id: "security", label: "Security" },
  { id: "children", label: "Children's Privacy" },
  { id: "rights", label: "Your Rights (GDPR/CCPA)" },
  { id: "updates", label: "Policy Updates & Contact" },
];

export default function Privacy() {
  return (
    <LegalPage eyebrow="Legal" title="Privacy Policy" subtitle="Psyren is offline-first by design. This policy explains exactly what that means for your data." toc={TOC}>
      <h2 id="overview">1. Overview</h2>
      <p>This Privacy Policy describes how the Psyren Android application ("Psyren", "the app", "we", "us") handles information. Psyren is a document reader, study workspace and AI note studio designed to work offline. <strong>Your documents, notes and drafts stay on your device.</strong> We do not sell your data and we do not use intrusive tracking.</p>

      <h2 id="on-device">2. On-Device Processing</h2>
      <p>All core functionality runs locally on your device. The following data is processed and stored <strong>only in the app's local storage or in locations you choose</strong>:</p>
      <ul>
        <li>Documents and files you open (PDF, EPUB, DOCX, CBZ, LaTeX, Markdown, etc.)</li>
        <li>Bookmarks, reading positions, highlights, annotations, split-notes and flashcards</li>
        <li>Text you paste into Paste & Read / AI Chat Studio, and drafts you edit</li>
        <li>PDFs you export, and app preferences/settings</li>
      </ul>
      <p>This data is not transmitted to us or to any third party by the app's core reading, editing or export features.</p>

      <h2 id="no-collection">3. No Personal Data Collection / No Data Selling</h2>
      <ul>
        <li>Psyren <strong>does not require an account</strong> to read local files.</li>
        <li>We <strong>do not collect</strong> personal information such as your name, email, contacts, location or device identifiers through the core app.</li>
        <li>We <strong>do not sell, rent or trade</strong> user data to third parties.</li>
        <li>We do not include third-party advertising or behavioral analytics SDKs in the core reading experience.</li>
      </ul>
      <p>If you contact us by email, we receive only the information you choose to send (e.g. your email address and message) and use it solely to respond to you.</p>

      <h2 id="network">4. Optional Network Features</h2>
      <p>Psyren uses internet access <strong>only when you explicitly initiate</strong> an online action, such as:</p>
      <ul>
        <li>Opening the built-in web browser and visiting websites</li>
        <li>Loading external image URLs contained in a note you open or paste</li>
        <li>Downloading files through the download manager</li>
        <li>Using optional online features (for example, page translation) where offered</li>
      </ul>
      <p>When you do this, your device communicates directly with the website or service you access, which may receive standard technical information (such as your IP address and browser user-agent) under its own privacy policy. Psyren's browser provides HTTPS-only mode, a privacy shield and pop-up controls to help you limit exposure.</p>

      <h2 id="permissions">5. App Permissions Explained</h2>
      <ul>
        <li><strong>File / storage access (user-selected):</strong> to open documents you choose and to save edited files and exported PDFs to locations you select. Psyren uses Android's system file picker / Storage Access Framework where possible.</li>
        <li><strong>Internet:</strong> used only for the optional, user-initiated network features listed above.</li>
        <li><strong>Notifications (optional, Android 13+):</strong> to show download progress, if you allow it.</li>
      </ul>
      <p>A full plain-English list is available on our <Link to="/data-safety">Data Safety page</Link>.</p>

      <h2 id="deletion">6. Data Deletion & User Control</h2>
      <p>Because your data lives on your device, you are always in control:</p>
      <ul>
        <li>Delete individual drafts, notes, highlights or downloads inside the app.</li>
        <li>Clear the app cache from Psyren's settings.</li>
        <li>Clear all app data via Android <strong>Settings → Apps → Psyren → Storage → Clear storage</strong>.</li>
        <li>Uninstall the app to remove all app-private local data.</li>
      </ul>
      <p>Files you saved to shared folders (such as Downloads or Documents) remain yours and can be removed with any file manager. Since we do not hold your data on our servers, there is nothing for us to delete on our side; you may still contact us with any deletion question.</p>

      <h2 id="security">7. Security</h2>
      <p>Your data is protected by Android's application sandbox. We recommend keeping your device updated and secured with a screen lock. No method of storage is 100% secure, but keeping data on-device minimizes exposure.</p>

      <h2 id="children">8. Children's Privacy</h2>
      <p>Psyren is a general-audience productivity tool and is not directed at children under 13 (or the applicable minimum age in your country). We do not knowingly collect personal information from children, consistent with Google Play Families policies, COPPA and GDPR principles. If you believe a child has provided us personal information via email, contact us and we will delete it.</p>

      <h2 id="rights">9. Your Rights (GDPR / CCPA)</h2>
      <p>Depending on where you live, you may have rights to access, correct, delete or restrict processing of your personal data. Because Psyren does not collect personal data through the app, these rights are primarily exercised directly on your device. For any request regarding email correspondence with us, contact the address below.</p>

      <h2 id="updates">10. Policy Updates & Contact</h2>
      <p>We may update this policy from time to time. Changes will be posted on this page with a new effective date, and material changes will be highlighted in the app's release notes.</p>
      <p>Questions? Contact us at <Mail email={SITE.supportEmail} />.</p>
    </LegalPage>
  );
}
