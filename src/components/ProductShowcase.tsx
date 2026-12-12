function CheckIcon() {
  return (
    <svg viewBox="0 0 20 20" aria-hidden="true">
      <path d="m4 10 4 4 8-8" />
    </svg>
  );
}

function DocumentIcon() {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true">
      <path d="M7 3.75h6.5L18 8.3v11.95H7zM13.5 3.75V8.5H18M9.5 12h6M9.5 15.5h6" />
    </svg>
  );
}

function ShieldIcon() {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true">
      <path d="M12 3 19 6v5c0 4.6-2.9 8-7 10-4.1-2-7-5.4-7-10V6zM9 12l2 2 4-4" />
    </svg>
  );
}

export function ProductShowcase() {
  return (
    <div className="product-showcase" aria-hidden="true">
      <div className="showcase-glow" />
      <div className="showcase-orbit showcase-orbit--one" />
      <div className="showcase-orbit showcase-orbit--two" />
      <div className="showcase-spark showcase-spark--one" />
      <div className="showcase-spark showcase-spark--two" />

      <div className="showcase-phone">
        <div className="showcase-screen">
          <div className="showcase-status">
            <span>9:41</span>
            <span className="showcase-status-icons"><i /><i /><b /></span>
          </div>
          <header className="showcase-appbar">
            <span className="showcase-app-icon">p</span>
            <span className="showcase-app-name">Psyren <small>YOUR LIBRARY</small></span>
            <span className="showcase-menu-dots">•••</span>
          </header>

          <div className="showcase-content">
            <div className="showcase-greeting">
              <span>YOUR STUDY SPACE</span>
              <h2>Pick up where<br />you left off.</h2>
            </div>

            <article className="showcase-recent">
              <div className="showcase-cover">
                <span>CHAPTER 04</span>
                <strong>Quantum<br />Mechanics</strong>
                <i>ψ</i>
              </div>
              <div className="showcase-recent-info">
                <span className="showcase-file-type">PDF&nbsp; · &nbsp;18 PAGES</span>
                <strong>Quantum notes</strong>
                <span>Last opened just now</span>
                <div className="showcase-progress"><i /></div>
                <small>PAGE 12 OF 18</small>
              </div>
            </article>

            <div className="showcase-section-heading">
              <strong>Recent notes</strong>
              <span>View all&nbsp; →</span>
            </div>
            <article className="showcase-note">
              <span className="showcase-note-symbol">∑</span>
              <span><strong>Thermodynamics</strong><small>Markdown · Edited today</small></span>
              <span className="showcase-note-arrow">↗</span>
            </article>
            <article className="showcase-note showcase-note--last">
              <span className="showcase-note-symbol showcase-note-symbol--mint">A₄</span>
              <span><strong>Lecture 08 — Fields</strong><small>AI notes · 6 min read</small></span>
              <span className="showcase-note-arrow">↗</span>
            </article>
          </div>

          <nav className="showcase-tabbar">
            <span className="showcase-tab showcase-tab--active"><i>▤</i>Library</span>
            <span className="showcase-tab"><i>⌕</i>Search</span>
            <span className="showcase-tab"><i>✦</i>Study</span>
            <span className="showcase-tab"><i>◌</i>Settings</span>
          </nav>
        </div>
      </div>

      <div className="showcase-float showcase-float--formats">
        <span className="showcase-float-icon"><DocumentIcon /></span>
        <span><strong>19+ formats</strong><small>One calm reading space</small></span>
        <span className="showcase-format-pills"><i>PDF</i><i>EPUB</i><i>DOCX</i></span>
      </div>

      <div className="showcase-float showcase-float--offline">
        <span className="showcase-float-icon showcase-float-icon--mint"><ShieldIcon /></span>
        <span><strong>Works offline</strong><small>Your files stay yours</small></span>
        <span className="showcase-check"><CheckIcon /></span>
      </div>

      <div className="showcase-float showcase-float--export">
        <span className="showcase-export-badge">A4</span>
        <span><strong>Ready to print</strong><small>Notes → polished PDF</small></span>
        <span className="showcase-export-arrow">↗</span>
      </div>
    </div>
  );
}
