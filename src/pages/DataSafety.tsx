import { PageHero, Reveal } from "../components/ui";
import { Link } from "../lib/router";

const SUMMARY = [
  ["Data collected", "None", "No personal or usage data is collected for core offline reading, editing and export."],
  ["Data shared with third parties", "None", "Psyren does not share or sell user data."],
  ["Local storage & user control", "100% on-device", "Documents, notes, highlights and drafts remain in local storage you control."],
  ["Account required", "No", "Open and read local files without signing up."],
  ["Encryption in transit", "HTTPS where applicable", "Browser supports HTTPS-only mode for user-initiated web traffic."],
  ["Data deletion", "Anytime", "Delete in-app, clear storage in Android settings, or uninstall."],
];

const PERMS = [
  ["Storage / File access (user-selected)", "READ / Storage Access Framework", "To open the documents you pick and to save edited files and exported A4 PDFs to the location you choose."],
  ["Internet", "android.permission.INTERNET", "Only for actions you start: the built-in browser, downloading files, loading external images in a note, and optional online features like page translation."],
  ["Network state", "ACCESS_NETWORK_STATE", "To tell you when you're offline and pause or resume downloads gracefully."],
  ["Notifications (optional)", "POST_NOTIFICATIONS (Android 13+)", "To show download progress and completion. You can deny it and the app still works."],
  ["Foreground service (downloads)", "FOREGROUND_SERVICE", "Keeps large downloads running reliably while visible in the notification shade."],
];

export default function DataSafety() {
  return (
    <>
      <PageHero eyebrow="Google Play data safety" title="Data Safety & Permissions" subtitle="A transparent summary aligned with the Data Safety section on Google Play." />
      <div className="max-w-5xl mx-auto px-6 space-y-14">
        <Reveal>
          <div className="grid sm:grid-cols-3 gap-4">
            {[["0", "data types collected"], ["0", "data types shared"], ["100%", "stored on-device"]].map(([v, l]) => (
              <div key={l} className="glass rounded-3xl p-7 text-center">
                <p className="text-5xl font-semibold text-gradient tabular-nums">{v}</p>
                <p className="mt-2 text-zinc-400 text-sm">{l}</p>
              </div>
            ))}
          </div>
        </Reveal>

        <Reveal as="section">
          <h2 className="text-2xl font-semibold text-white mb-5">Summary</h2>
          <div className="glass rounded-3xl overflow-x-auto">
            <table className="w-full text-sm min-w-[600px]">
              <caption className="sr-only">Psyren data safety summary</caption>
              <thead><tr className="text-left text-zinc-500 border-b border-white/10"><th scope="col" className="p-5 font-medium">Category</th><th scope="col" className="p-5 font-medium">Status</th><th scope="col" className="p-5 font-medium">Details</th></tr></thead>
              <tbody>
                {SUMMARY.map(([c, s, d]) => (
                  <tr key={c} className="border-b border-white/5 last:border-0">
                    <th scope="row" className="p-5 text-left text-white font-medium">{c}</th>
                    <td className="p-5"><span className="inline-block rounded-full bg-emerald-400/15 text-emerald-300 border border-emerald-400/20 px-3 py-1 text-xs font-semibold whitespace-nowrap">{s}</span></td>
                    <td className="p-5 text-zinc-400">{d}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </Reveal>

        <Reveal as="section">
          <h2 className="text-2xl font-semibold text-white mb-5">Permissions — and why they're needed</h2>
          <ul className="grid md:grid-cols-2 gap-4">
            {PERMS.map(([name, tech, why]) => (
              <li key={name} className="glass rounded-3xl p-6">
                <h3 className="text-white font-semibold">{name}</h3>
                <p className="font-mono text-xs text-violet-300 mt-1">{tech}</p>
                <p className="text-zinc-400 text-sm mt-3 leading-relaxed"><span className="text-zinc-200">Why it's needed: </span>{why}</p>
              </li>
            ))}
          </ul>
          <p className="text-xs text-zinc-500 mt-5">Exact permission names may vary slightly by Android version. Psyren never requests contacts, location, camera, microphone or SMS access.</p>
        </Reveal>

        <Reveal className="text-center text-zinc-400">Full details in our <Link to="/privacy-policy" className="text-cyan-300 underline underline-offset-4">Privacy Policy</Link>.</Reveal>
      </div>
    </>
  );
}
