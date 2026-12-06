:root {
  color-scheme: light;
  --ink: #222b3d;
  --muted: #8490a2;
  --line: #e9edf2;
  --paper: #ffffff;
  --canvas: #f7f8fb;
  --violet: #7358e8;
  --violet-dark: #6146d6;
  --mint: #b6f1dc;
  --code: #22293b;
  font-family: "DM Sans", sans-serif;
  font-synthesis: none;
  text-rendering: optimizeLegibility;
}

* { box-sizing: border-box; }
body { margin: 0; min-width: 360px; min-height: 100vh; color: var(--ink); background: var(--canvas); }
button, input, textarea { font: inherit; }
button { color: inherit; }
button:focus-visible, a:focus-visible, input:focus-visible, textarea:focus-visible { outline: 3px solid #aa9bf5; outline-offset: 3px; }
.app-shell { min-height: 100vh; }

.sidebar {
  position: fixed; inset: 0 auto 0 0; z-index: 3; display: flex; flex-direction: column;
  width: 248px; padding: 27px 19px 16px; background: var(--paper); border-right: 1px solid #edf0f4;
  overflow-y: auto; overscroll-behavior: contain;
}
.brand { display: flex; align-items: center; gap: 9px; margin: 0 0 45px 7px; color: #242d40; text-decoration: none; font: 800 24px/1 "Manrope", sans-serif; letter-spacing: -1.6px; }
.brand-mark { width: 32px; height: 32px; display: grid; place-items: center; color: var(--violet); }
.brand-mark svg { width: 31px; height: 31px; }
.brand-period { color: var(--violet); }
.sidebar-label { padding: 0 11px; color: #a4adbb; font-size: 9px; font-weight: 700; letter-spacing: 1.15px; }
.main-nav { display: grid; gap: 5px; margin-top: 13px; }
.nav-link { position: relative; display: flex; align-items: center; gap: 13px; height: 42px; padding: 0 11px; color: #7f899a; text-decoration: none; font-size: 12px; font-weight: 600; border-radius: 8px; transition: background .18s, color .18s; }
.nav-link:hover { color: var(--ink); background: #f8f7ff; }
.nav-link.active { color: var(--violet); background: #f1efff; }
.nav-link svg { width: 17px; height: 17px; fill: none; stroke: currentColor; stroke-width: 1.65; stroke-linecap: round; stroke-linejoin: round; }
.nav-dot { width: 5px; height: 5px; margin-left: auto; border-radius: 50%; background: var(--violet); }
.course-label { margin-top: 35px; }
.learning-path { margin-top: 18px; }
.path-course { display: flex; align-items: center; gap: 10px; width: 100%; min-height: 48px; padding: 4px 7px; text-align: left; background: transparent; border: 0; border-radius: 8px; cursor: pointer; transition: background .15s; }
.path-course:hover { background: #f8f7ff; }
.path-course-muted:hover { background: #fbfbfd; }
.path-course + .path-course { margin-top: 5px; }
.path-icon { display: grid; place-items: center; width: 30px; height: 30px; flex: 0 0 auto; border-radius: 9px; font: 700 10px "DM Mono", monospace; }
.python-icon { background: #f0efff; color: #7662df; }
.js-icon { background: #fff3d4; color: #d29d1d; }
.web-icon { background: #e4f7ef; color: #38a783; font-size: 8px; }
.path-copy { display: grid; gap: 3px; min-width: 0; }
.path-copy strong { color: #485367; font-size: 10px; font-weight: 600; }
.path-copy small { color: #9da6b4; font-size: 9px; }
.path-chevron, .lock-icon { margin-left: auto; color: #aeb6c3; }
.path-chevron { font-size: 21px; line-height: 1; }
.lock-icon { font-size: 16px; transform: rotate(180deg); }
.path-progress { height: 3px; margin: 0 7px 10px 47px; overflow: hidden; background: #ece9fa; border-radius: 8px; }
.path-progress span { display: block; width: 58%; height: 100%; background: #8d78ed; border-radius: inherit; }
.path-course-muted { opacity: .7; }
.sidebar-spacer { flex: 1; min-height: 24px; }
.streak-card { width: calc(100% - 4px); margin: 0 2px 14px; padding: 13px 13px 12px; text-align: left; font-family: inherit; background: #fbf9ff; border: 1px solid #f0edfc; border-radius: 10px; cursor: pointer; transition: background .15s, border-color .15s; }
.streak-card:hover { background: #f7f4ff; border-color: #e4defa; }
.streak-top { display: flex; align-items: center; gap: 7px; }
.streak-flame { color: #f5a657; font-size: 15px; }
.streak-count { color: #51456d; font-size: 10px; font-weight: 700; }
.streak-spark { margin-left: auto; color: #9a8bdf; font-size: 13px; }
.streak-description { display: block; margin: 7px 0 11px; color: #9298a8; font-size: 9px; line-height: 1.5; }
.streak-days { display: flex; justify-content: space-between; }
.streak-days span { display: grid; place-items: center; width: 20px; height: 20px; color: #b2b7c1; background: #f2f1f8; border-radius: 50%; font-size: 8px; font-weight: 600; }
.streak-days .done { color: white; background: #a493ee; }
.streak-days .today { color: var(--violet); background: white; border: 1px solid #9785ea; }
.profile-button { display: flex; align-items: center; gap: 9px; padding: 10px 4px 2px; text-align: left; background: transparent; border: 0; border-top: 1px solid #eef0f4; cursor: pointer; }
.avatar, .top-avatar { display: grid; place-items: center; width: 31px; height: 31px; color: #fff; background: #e29b7a; border-radius: 50%; font-size: 12px; font-weight: 700; }
.profile-copy { display: grid; gap: 3px; }
.profile-copy strong { color: #505a6b; font-size: 10px; }
.profile-copy small { color: #a1a8b3; font-size: 9px; }
.profile-more { margin-left: auto; color: #9ba4b2; letter-spacing: 2px; }

.main-content { min-height: 100vh; margin-left: 248px; padding: 0 34px 32px; }
.topbar { display: flex; align-items: center; justify-content: space-between; height: 69px; border-bottom: 1px solid #ebeff3; }
.breadcrumbs { display: flex; align-items: center; gap: 10px; color: #929baa; font-size: 10px; }
.breadcrumbs strong { color: #4a5568; font-weight: 600; }
.breadcrumb-link { color: inherit; text-decoration: none; }
.breadcrumb-link:hover { color: var(--violet); }
.crumb-slash { color: #c4cad2; }
.topbar-actions { display: flex; align-items: center; gap: 18px; }
.help-button, .upgrade-button, .icon-button { display: inline-flex; align-items: center; gap: 7px; padding: 0; border: 0; background: transparent; color: #7d8798; font-size: 10px; font-weight: 600; cursor: pointer; }
.icon-button svg { width: 17px; height: 17px; fill: none; stroke: currentColor; stroke-width: 1.7; stroke-linecap: round; }
.help-icon { display: grid; place-items: center; width: 14px; height: 14px; border: 1px solid #aeb6c3; border-radius: 50%; font-size: 9px; }
.upgrade-button { padding: 8px 11px; color: #7058d8; background: #f1efff; border-radius: 7px; }
.upgrade-button span { font-size: 12px; }
.language-select { max-width: 103px; padding: 7px 8px; color: #687487; background: white; border: 1px solid #e8ebf0; border-radius: 7px; font-size: 9px; cursor: pointer; }
.language-select:focus-visible { outline: 3px solid #aa9bf5; outline-offset: 2px; }
.top-avatar { width: 28px; height: 28px; font-size: 10px; border: 0; cursor: pointer; }
.mobile-menu { display: none; }
.lesson-heading { display: flex; align-items: end; justify-content: space-between; padding: 26px 0 24px; }
.eyebrow { color: #9ba4b2; font-size: 8px; font-weight: 700; letter-spacing: 1px; }
.eyebrow-dot { display: inline-block; width: 6px; height: 6px; margin-right: 5px; border-radius: 50%; background: #8a76e9; vertical-align: 1px; }
.eyebrow-divider { margin: 0 4px; color: #d0d5dd; }
h1 { margin: 8px 0 5px; color: #252e40; font: 700 24px/1.2 "Manrope", sans-serif; letter-spacing: -.8px; }
.lesson-title-wrap p { margin: 0; color: #8b95a5; font-size: 11px; }
.lesson-progress-wrap { width: 180px; padding-bottom: 1px; }
.lesson-progress-meta { display: flex; align-items: center; justify-content: space-between; margin-bottom: 8px; color: #a3acb9; font-size: 8px; font-weight: 700; letter-spacing: .7px; }
.lesson-progress-meta strong { color: #596578; font-size: 10px; letter-spacing: 0; }
.lesson-progress-meta small { color: #9ba4b1; font-size: 9px; font-weight: 500; }
.lesson-progress { height: 5px; overflow: hidden; background: #e9eaf1; border-radius: 10px; }
.lesson-progress span { display: block; width: 58%; height: 100%; background: #8b77ea; border-radius: 10px; }
.workspace-grid { display: grid; grid-template-columns: minmax(0, 1fr) 310px; gap: 18px; align-items: start; max-width: 1170px; margin: 0 auto; }
.page-view { max-width: 1170px; margin: 0 auto; padding: 28px 0 8px; }
.page-heading { display: flex; align-items: center; justify-content: space-between; gap: 18px; margin-bottom: 22px; }
.page-heading h1 { margin-top: 9px; }
.page-heading p { margin: 0; color: #8b95a5; font-size: 11px; line-height: 1.6; }
.primary-action, .secondary-action { display: inline-flex; align-items: center; justify-content: center; min-height: 32px; padding: 0 12px; border: 0; border-radius: 7px; font-size: 10px; font-weight: 600; text-decoration: none; cursor: pointer; transition: background .15s, border-color .15s; }
.primary-action { color: white; background: var(--violet); }
.primary-action:hover { background: var(--violet-dark); }
.secondary-action { color: #7058d8; background: #f1efff; }
.secondary-action:hover { background: #e7e3ff; }
.overview-grid { display: grid; grid-template-columns: repeat(2, minmax(0, 1fr)); gap: 14px; }
.overview-card, .course-card, .progress-list-card { min-width: 0; padding: 18px; background: white; border: 1px solid #ebeff3; border-radius: 11px; box-shadow: 0 3px 12px rgba(40, 49, 67, .025); }
.overview-card-top { display: flex; align-items: center; justify-content: space-between; gap: 12px; color: #8e98a7; font-size: 10px; font-weight: 600; }
.overview-card-top > span:first-child { color: #8e98a7; font-size: 9px; font-weight: 700; letter-spacing: .45px; }
.overview-card-top strong { color: #596578; font-size: 13px; }
.overview-card-top small { color: #9ba4b1; font-size: 9px; font-weight: 500; }
.overview-card p { margin: 10px 0 14px; color: #8792a2; font-size: 10px; line-height: 1.6; }
.view-progress-track { height: 6px; margin-top: 14px; overflow: hidden; background: #e9eaf1; border-radius: 10px; }
.view-progress-track span { display: block; width: 0; height: 100%; background: #8b77ea; border-radius: inherit; transition: width .2s ease; }
.overview-card .secondary-action { margin-top: 2px; }
.course-grid { display: grid; grid-template-columns: repeat(2, minmax(0, 1fr)); gap: 14px; }
.course-card:first-child { grid-column: 1 / -1; }
.course-card-heading { display: flex; align-items: center; gap: 11px; margin-bottom: 14px; }
.course-card-heading h2 { margin: 0 0 4px; font-size: 13px; }
.course-card-heading p { margin: 0; color: #929baa; font-size: 10px; }
.course-lesson-list, .progress-lesson-list { display: grid; gap: 8px; }
.lesson-list-entry { display: grid; grid-template-columns: minmax(0, 1fr) auto auto; align-items: center; gap: 12px; padding: 10px 11px; background: #fbfbfd; border: 1px solid #eef0f4; border-radius: 8px; }
.lesson-list-entry.is-complete { background: #f6fbf8; border-color: #e4f2eb; }
.lesson-list-entry.is-current { border-color: #dcd5fa; background: #faf9ff; }
.lesson-list-details { display: grid; gap: 3px; min-width: 0; }
.lesson-list-number { color: #a0a9b5; font-size: 7px; font-weight: 700; letter-spacing: .6px; }
.lesson-list-details strong { overflow: hidden; color: #4d596d; font-size: 10px; text-overflow: ellipsis; white-space: nowrap; }
.lesson-list-details small { color: #929baa; font-size: 9px; }
.lesson-list-status { color: #8c96a5; font-size: 9px; white-space: nowrap; }
.lesson-list-entry.is-complete .lesson-list-status { color: #4d9c79; }
.lesson-list-entry.is-current .lesson-list-status { color: #7358e8; }
.lesson-open { min-width: 88px; }
.progress-summary-grid { margin-bottom: 14px; }
.progress-list-card .overview-card-top { margin-bottom: 13px; }
.lesson-column { min-width: 0; }
.challenge-card, .editor-card, .tutor-card { background: var(--paper); border: 1px solid #ebeff3; border-radius: 11px; box-shadow: 0 3px 12px rgba(40, 49, 67, .025); }
.challenge-card { padding: 18px 20px 14px; }
.challenge-top { display: flex; align-items: center; justify-content: space-between; }
.challenge-type { display: flex; align-items: center; gap: 7px; color: #8e97a6; font-size: 8px; font-weight: 700; letter-spacing: .8px; }
.challenge-icon { display: grid; place-items: center; width: 19px; height: 19px; color: #7c66e4; background: #f1efff; border-radius: 6px; font-size: 12px; }
.difficulty { display: flex; align-items: center; gap: 5px; padding: 5px 8px; color: #829287; background: #f1faf6; border-radius: 20px; font-size: 8px; font-weight: 600; }
.difficulty span { width: 5px; height: 5px; border-radius: 50%; background: #6bc49e; }
h2 { margin: 13px 0 5px; color: #2a3447; font: 700 16px/1.25 "Manrope", sans-serif; letter-spacing: -.2px; }
.challenge-description { max-width: 490px; margin: 0; color: #7f899a; font-size: 10px; line-height: 1.65; }
.challenge-description code, .message-content code { padding: 1px 4px; color: #745ce2; background: #f1efff; border-radius: 3px; font: 10px "DM Mono", monospace; }
.example-box { margin-top: 13px; padding: 9px 11px; background: #fafbfc; border: 1px solid #eff1f4; border-radius: 7px; }
.example-label { color: #abb2bf; font-size: 7px; font-weight: 700; letter-spacing: .8px; }
.example-row { display: flex; align-items: center; gap: 11px; margin-top: 6px; }
.example-row code { color: #576277; font: 9px "DM Mono", monospace; }
.example-row span { color: #aeb5c0; font-size: 10px; }
.challenge-hint { display: flex; align-items: flex-start; gap: 7px; margin-top: 10px; color: #9b91c8; font-size: 9px; line-height: 1.5; }
.hint-bulb { color: #a28eea; font-size: 12px; }

.editor-card { margin-top: 13px; overflow: hidden; }
.editor-toolbar { display: flex; align-items: center; justify-content: space-between; height: 39px; padding: 0 13px; border-bottom: 1px solid #eef0f4; }
.editor-file { display: flex; align-items: center; gap: 7px; color: #606b7e; font-size: 9px; }
.file-python { display: grid; place-items: center; width: 17px; height: 17px; color: #7d69df; background: #f1efff; border-radius: 4px; font: 700 8px "DM Mono", monospace; }
.unsaved-dot { width: 5px; height: 5px; background: #edae61; border-radius: 50%; }
.editor-tools { display: flex; align-items: center; gap: 12px; }
.editor-language { color: #a1aab8; font: 8px "DM Mono", monospace; }
.reset-button, .editor-more { display: grid; place-items: center; width: 22px; height: 22px; padding: 0; color: #929cac; background: transparent; border: 0; cursor: pointer; }
.reset-button svg { width: 14px; height: 14px; fill: none; stroke: currentColor; stroke-width: 1.7; stroke-linecap: round; stroke-linejoin: round; }
.editor-more { font-size: 16px; letter-spacing: 1px; }
.code-area { display: flex; min-height: 166px; padding: 12px 0 10px; background: #fcfcfe; }
.line-numbers { width: 40px; flex: 0 0 auto; padding: 0 11px 0 0; color: #bac0cc; text-align: right; font: 10px/20px "DM Mono", monospace; user-select: none; }
#code-input { display: block; width: 100%; min-height: 140px; padding: 0 12px 0 0; resize: vertical; color: var(--code); background: transparent; border: 0; outline: 0; font: 10px/20px "DM Mono", monospace; tab-size: 4; }
#code-input:focus-visible { outline: none; }
.editor-footer { display: flex; align-items: center; justify-content: space-between; min-height: 45px; padding: 7px 12px; border-top: 1px solid #eef0f4; }
.editor-status { display: flex; align-items: center; gap: 6px; color: #a0a9b5; font-size: 8px; }
.status-dot { width: 5px; height: 5px; border-radius: 50%; background: #9ec9b4; }
.run-button { display: inline-flex; align-items: center; gap: 6px; min-height: 29px; padding: 0 12px; color: white; background: var(--violet); border: 0; border-radius: 6px; font-size: 9px; font-weight: 600; cursor: pointer; transition: background .15s, transform .15s; }
.run-button:hover { background: var(--violet-dark); transform: translateY(-1px); }
.run-button svg { width: 12px; height: 12px; fill: currentColor; }
.output-panel { padding: 10px 13px 11px; background: #fbfbfd; border-top: 1px solid #eef0f4; }
.output-heading { display: flex; align-items: center; justify-content: space-between; color: #a5adba; font-size: 7px; font-weight: 700; letter-spacing: .7px; }
#output-state { color: #aeb5bf; font-weight: 500; letter-spacing: 0; text-transform: none; }
#output-message { margin: 6px 0 0; color: #a2aab6; font: 9px "DM Mono", monospace; }
.output-panel.success #output-state, .output-panel.success #output-message { color: #459c7a; }
.output-panel.error #output-state, .output-panel.error #output-message { color: #ce7373; }
.lesson-footer { display: flex; align-items: center; justify-content: space-between; padding: 15px 1px 0; }
.text-button, .previous-button, .next-button { display: inline-flex; align-items: center; justify-content: center; gap: 7px; border: 0; cursor: pointer; }
.text-button { padding: 7px 0; color: #959eac; background: transparent; font-size: 9px; }
.text-button:hover { color: #6550ce; }
.lesson-navigation { display: flex; gap: 8px; }
.previous-button { width: 30px; height: 29px; color: #929baa; background: white; border: 1px solid #e8ebf0; border-radius: 6px; }
.next-button { min-height: 29px; padding: 0 11px; color: #7260d1; background: #f0eeff; border-radius: 6px; font-size: 9px; font-weight: 600; }
.next-button:hover { background: #e7e3ff; }

.tutor-card { position: sticky; top: 16px; display: flex; flex-direction: column; min-height: 557px; overflow: hidden; }
.tutor-header { display: flex; align-items: center; gap: 9px; min-height: 61px; padding: 10px 13px; border-bottom: 1px solid #eef0f4; }
.tutor-avatar { display: grid; place-items: center; width: 32px; height: 32px; color: white; background: linear-gradient(145deg, #9985f0, #7158db); border-radius: 10px; box-shadow: 0 3px 7px #8977d92b; }
.tutor-avatar svg { width: 20px; height: 20px; }
.tutor-title { display: grid; gap: 4px; }
.tutor-title strong { color: #394457; font-size: 10px; }
.tutor-title span { display: flex; align-items: center; gap: 5px; color: #a0a9b5; font-size: 8px; }
.tutor-title i { width: 5px; height: 5px; background: #70c69b; border-radius: 50%; }
.tutor-menu { margin-left: auto; padding: 4px; color: #9ca5b2; background: transparent; border: 0; font-size: 17px; letter-spacing: 1px; cursor: pointer; }
.tutor-conversation { display: flex; flex: 1; flex-direction: column; gap: 13px; min-height: 0; padding: 16px 13px 12px; }
.message-time { align-self: center; margin: 1px 0 1px; color: #b1b8c2; font-size: 7px; font-weight: 700; letter-spacing: .8px; }
.tutor-message { display: flex; align-items: flex-start; gap: 7px; max-width: 100%; }
.mini-tutor-avatar { display: grid; place-items: center; width: 20px; height: 20px; flex: 0 0 auto; color: white; background: #8c78e6; border-radius: 6px; font-size: 11px; }
.message-content { padding: 9px 10px; color: #697487; background: #f7f7fc; border: 1px solid #f0eff8; border-radius: 2px 9px 9px 9px; font-size: 9px; line-height: 1.65; }
.message-content p { margin: 0; }
.message-content p + p { margin-top: 7px; }
.message-content code { font-size: 8px; }
.student-message { align-self: flex-end; max-width: 84%; padding: 8px 10px; color: white; background: #7963de; border-radius: 9px 2px 9px 9px; font-size: 9px; line-height: 1.5; }
.inline-tip { display: flex; gap: 6px; margin-top: 9px; padding: 7px; color: #8178a5; background: #f0edff; border-radius: 6px; line-height: 1.55; }
.inline-tip > span:first-child { color: #8b75e8; font-size: 11px; }
.inline-tip code { color: #725bdc; background: #e4dfff; }
.typing-indicator { display: none; align-items: center; gap: 3px; align-self: flex-start; margin-left: 27px; padding: 8px 10px; background: #f7f7fc; border-radius: 8px; }
.typing-indicator.visible { display: flex; }
.typing-indicator span { width: 4px; height: 4px; background: #9b8de1; border-radius: 50%; animation: pulse 1s infinite ease-in-out; }
.typing-indicator span:nth-child(2) { animation-delay: .14s; }
.typing-indicator span:nth-child(3) { animation-delay: .28s; }
@keyframes pulse { 0%, 60%, 100% { opacity: .35; transform: translateY(0); } 30% { opacity: 1; transform: translateY(-3px); } }
.tutor-shortcuts { display: flex; gap: 6px; padding: 0 12px 10px; }
.shortcut-chip { display: inline-flex; align-items: center; gap: 5px; padding: 6px 8px; color: #8174c3; background: white; border: 1px solid #e9e5fa; border-radius: 20px; font-size: 8px; cursor: pointer; }
.shortcut-chip:hover { background: #f7f5ff; border-color: #d5cef6; }
.shortcut-chip span { font-size: 10px; }
.chat-form { display: flex; align-items: center; gap: 8px; margin: 0 11px; padding: 6px 6px 6px 10px; border: 1px solid #e8ebf0; border-radius: 8px; transition: border-color .15s; }
.chat-form:focus-within { border-color: #a394ed; }
.chat-form input { width: 100%; min-width: 0; padding: 3px 0; color: #525d70; background: transparent; border: 0; outline: 0; font-size: 9px; }
.chat-form input::placeholder { color: #b0b7c2; }
.send-button { display: grid; place-items: center; width: 26px; height: 26px; flex: 0 0 auto; color: white; background: #7e69e2; border: 0; border-radius: 6px; cursor: pointer; }
.send-button:hover { background: var(--violet-dark); }
.send-button svg { width: 13px; height: 13px; fill: none; stroke: currentColor; stroke-width: 1.7; stroke-linecap: round; stroke-linejoin: round; }
.tutor-footnote { display: flex; justify-content: center; align-items: center; gap: 5px; padding: 10px 8px 12px; color: #b0b6c1; font-size: 7px; }
.tutor-footnote span { color: #ad9be7; }
.toast { position: fixed; right: 24px; bottom: 24px; z-index: 5; padding: 10px 14px; color: white; background: #30374a; border-radius: 8px; box-shadow: 0 8px 25px #20283a2e; font-size: 11px; opacity: 0; pointer-events: none; transform: translateY(8px); transition: opacity .2s, transform .2s; }
.toast.visible { opacity: 1; transform: translateY(0); }
.app-dialog { width: min(420px, calc(100vw - 32px)); padding: 0; color: var(--ink); background: white; border: 1px solid #e8ebf0; border-radius: 12px; box-shadow: 0 20px 70px rgba(34, 43, 61, .22); }
.app-dialog::backdrop { background: rgba(31, 39, 55, .35); backdrop-filter: blur(2px); }
.dialog-header { display: flex; align-items: center; justify-content: space-between; padding: 16px 18px 12px; border-bottom: 1px solid #eef0f4; }
.dialog-header h2 { margin: 0; font-size: 15px; }
.dialog-close { display: grid; place-items: center; width: 28px; height: 28px; padding: 0; color: #858fa0; background: #f6f7fa; border: 0; border-radius: 7px; font-size: 19px; cursor: pointer; }
.dialog-content { padding: 16px 18px 4px; color: #707b8d; font-size: 11px; line-height: 1.65; }
.dialog-content p { margin: 0 0 10px; }
.dialog-content p:last-child { margin-bottom: 0; }
.dialog-actions { display: flex; justify-content: flex-end; gap: 8px; padding: 14px 18px 17px; }
.dialog-action { min-height: 32px; padding: 0 12px; color: #697487; background: white; border: 1px solid #e5e8ee; border-radius: 6px; font-size: 10px; font-weight: 600; cursor: pointer; }
.dialog-action:hover { background: #f8f7ff; border-color: #d8d2f5; }
.dialog-action.primary { color: white; background: var(--violet); border-color: var(--violet); }
.dialog-action.primary:hover { background: var(--violet-dark); }
.sr-only { position: absolute; width: 1px; height: 1px; padding: 0; margin: -1px; overflow: hidden; clip: rect(0, 0, 0, 0); white-space: nowrap; border: 0; }

@media (min-width: 1400px) {
  .main-content { padding-right: 52px; padding-left: 52px; }
  .workspace-grid { grid-template-columns: minmax(0, 1fr) 340px; gap: 22px; }
  .tutor-card { min-height: 580px; }
}
@media (max-width: 1050px) {
  .sidebar { width: 218px; padding-right: 14px; padding-left: 14px; }
  .main-content { margin-left: 218px; padding-right: 22px; padding-left: 22px; }
  .workspace-grid { grid-template-columns: minmax(0, 1fr) 290px; gap: 13px; }
}
@media (max-width: 820px) {
  .sidebar { width: 70px; align-items: center; padding: 20px 9px 12px; }
  .brand { margin: 0 0 38px; }
  .brand > span:last-child, .sidebar-label, .nav-link > span:not(.nav-dot), .learning-path, .streak-card, .profile-copy, .profile-more { display: none; }
  .main-nav { width: 100%; }
  .nav-link { justify-content: center; padding: 0; }
  .nav-link svg { width: 19px; height: 19px; }
  .nav-dot { position: absolute; top: 7px; right: 8px; }
  .profile-button { justify-content: center; width: 100%; }
  .main-content { margin-left: 70px; }
  .workspace-grid { grid-template-columns: minmax(0, 1fr); max-width: 600px; }
  .page-view { max-width: 600px; }
  .tutor-card { position: static; min-height: 390px; }
  .tutor-conversation { min-height: 240px; }
  .mobile-menu { position: relative; z-index: 4; display: inline-flex; }
  .sidebar.sidebar-open { width: 238px; align-items: stretch; padding-right: 14px; padding-left: 14px; box-shadow: 8px 0 25px rgba(34, 43, 61, .12); }
  .sidebar.sidebar-open .brand { margin: 0 0 38px 7px; }
  .sidebar.sidebar-open .brand > span:last-child, .sidebar.sidebar-open .sidebar-label, .sidebar.sidebar-open .learning-path, .sidebar.sidebar-open .streak-card, .sidebar.sidebar-open .profile-copy, .sidebar.sidebar-open .profile-more { display: initial; }
  .sidebar.sidebar-open .sidebar-label { padding: 0 11px; }
  .sidebar.sidebar-open .main-nav { width: auto; }
  .sidebar.sidebar-open .nav-link { justify-content: flex-start; padding: 0 11px; }
  .sidebar.sidebar-open .nav-link > span:not(.nav-dot) { display: initial; }
  .sidebar.sidebar-open .profile-button { justify-content: flex-start; }
}
@media (max-width: 560px) {
  .main-content { padding: 0 15px 22px; }
  .topbar { height: 58px; }
  .breadcrumbs { gap: 6px; font-size: 9px; }
  .topbar-actions { gap: 11px; }
  .help-button { display: none; }
  .language-select { max-width: 82px; padding: 6px 5px; font-size: 8px; }
  .upgrade-button { padding: 7px; font-size: 0; }
  .upgrade-button span { font-size: 12px; }
  .lesson-heading { align-items: flex-start; flex-direction: column; gap: 17px; padding: 22px 0 17px; }
  .page-view { padding-top: 22px; }
  .page-heading { align-items: flex-start; flex-direction: column; gap: 13px; }
  .overview-grid, .course-grid { grid-template-columns: minmax(0, 1fr); }
  .course-card:first-child { grid-column: auto; }
  .lesson-list-entry { grid-template-columns: minmax(0, 1fr) auto; gap: 8px; }
  .lesson-list-status { grid-column: 1; }
  .lesson-open { grid-column: 2; grid-row: 1 / span 2; }
  h1 { font-size: 21px; }
  .lesson-progress-wrap { width: 100%; }
  .challenge-card { padding: 15px 14px 13px; }
  .workspace-grid { gap: 14px; }
  .code-area { min-height: 166px; }
  .lesson-footer { padding-top: 10px; }
}
@media (prefers-reduced-motion: reduce) {
  *, *::before, *::after { scroll-behavior: auto !important; animation-duration: .01ms !important; animation-iteration-count: 1 !important; transition-duration: .01ms !important; }
}
