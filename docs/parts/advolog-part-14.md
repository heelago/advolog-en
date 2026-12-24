Part 14 of 25. Open this part when using the dashboard.
Files in this part: package/dashboard.html (1/5)

===== FILE package/dashboard.html (1/5) =====
<!doctype html>
<!-- Advolog, the dashboard (tier B).
     One self-contained file. No network requests, ever. It reads and writes the same
     record files as every other way of working, through the File System Access API.
     Named anchors throughout (@anchor comments and data-anchor).
     It writes English headings, and also reads records started in the Hebrew edition.
     tools/dash_check.mjs runs the block between PURE-START and PURE-END. -->
<html lang="en" dir="ltr" data-theme="light">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<!-- Defense-in-depth: this file never talks to the network. The CSP blocks any external
     fetch/script/beacon, so even if crafted text slipped past the textContent rendering
     it could not exfiltrate the record folder. Inline script/style are self-contained here;
     data:/blob: images are the redaction tool's own local pixels.
     frame-ancestors is omitted: a meta CSP ignores it, and the console warns. -->
<meta http-equiv="Content-Security-Policy" content="default-src 'none'; script-src 'unsafe-inline'; style-src 'unsafe-inline'; img-src data: blob:; font-src data:; base-uri 'none'; form-action 'none'">
<title>Advolog · Dashboard</title>
<style>
  :root{
    --ground:#F5F7F8; --surface:#FFFFFF; --ink:#1C2A28; --muted:#44524F; --line:#C9D3D1;
    --accent:#25675B; --accent-ink:#FFFFFF; --accent-soft:#DFEDEA;
    --amber:#8F4D0D; --amber-bg:#F7EBDA; --alert:#8E3526; --alert-bg:#F6E7E3; --good:#2F6B3F;
  }
  :root[data-theme="dark"]{
    --ground:#141B1A; --surface:#1C2624; --ink:#E6ECEA; --muted:#A8B5B1; --line:#2C3936;
    --accent:#5FB4A3; --accent-ink:#0F1A18; --accent-soft:#24413C;
    --amber:#D89A55; --amber-bg:#3A2E1D; --alert:#D07862; --alert-bg:#3C2723; --good:#7CB98A;
  }
  *{box-sizing:border-box}
  body{background:var(--ground); color:var(--ink); margin:0; font-size:16px; line-height:1.6;
    font-family:"Segoe UI","Helvetica Neue",Arial,sans-serif;}
  .wrap{max-width:1100px; margin:0 auto; padding:18px 18px 60px;}
  header{display:flex; flex-wrap:wrap; gap:10px; align-items:center; justify-content:space-between; margin-bottom:12px;}
  header h1{font-size:20px; margin:0;}
  .hbtns{display:flex; gap:8px; flex-wrap:wrap;}
  .tabs{display:flex; gap:8px; margin:0 0 14px; flex-wrap:wrap;}
  .tab{border:1px solid var(--line); background:var(--surface); color:var(--ink); border-radius:999px;
    padding:8px 18px; font-size:15.5px; cursor:pointer; font-weight:600;}
  .tab[aria-selected="true"]{background:var(--accent); border-color:var(--accent); color:var(--accent-ink);}
  button:focus-visible,input:focus-visible{outline:2px solid var(--accent); outline-offset:2px;}
  .view{display:none}.view.on{display:block}
  .banner{border-radius:8px; padding:11px 15px; margin-bottom:14px; display:flex; gap:12px; align-items:center; flex-wrap:wrap;
    border:1px solid var(--line); border-inline-start:5px solid var(--amber); background:var(--amber-bg); font-size:15.5px;}
  .banner.rec{border-inline-start-color:var(--alert); background:var(--alert-bg);}
  .banner .sp{flex:1}
  .grid{display:grid; grid-template-columns:300px 1fr; gap:14px;}
  @media (max-width:840px){ .grid{grid-template-columns:1fr} }
  .col{display:flex; flex-direction:column; gap:14px;}
  .two{display:grid; grid-template-columns:1fr 1fr; gap:14px;} @media (max-width:660px){.two{grid-template-columns:1fr}}
  .panel{background:var(--surface); border:1px solid var(--line); border-radius:10px; padding:14px 16px;}
  .panel h3{margin:0 0 4px; font-size:16.5px;}
  .panel .sub{color:var(--muted); font-size:15px; margin:0 0 10px;}
  .item{padding:9px 0; border-top:1px solid var(--line); font-size:15.5px; overflow-wrap:anywhere;}
  .item:first-of-type{border-top:none}
  .empty{color:var(--muted); font-size:15px; padding:6px 0;}
  .chip{display:inline-block; border-radius:7px; padding:1px 9px; font-size:12.5px; background:var(--accent-soft); color:var(--accent); font-weight:600; margin-inline-start:6px;}
  .btn{background:var(--accent); color:var(--accent-ink); border:none; border-radius:8px; padding:8px 15px; font-size:15px; font-weight:600; cursor:pointer;}
  .btn.sm{padding:5px 11px; font-size:13.5px;}
  .ghost{border:1px solid var(--line); background:transparent; color:var(--ink); border-radius:8px; padding:6px 13px; font-size:14px; cursor:pointer;}
  .btn:disabled{opacity:.5; cursor:default}
  textarea, input[type=text]{width:100%; background:var(--ground); color:var(--ink); border:1px solid var(--line);
    border-radius:8px; padding:9px 11px; font-size:15px; font-family:inherit;}
  textarea{min-height:110px; resize:vertical}
  .pend{border:1px dashed var(--accent); border-radius:8px; padding:9px 11px; margin-top:8px; font-size:14.5px;
    display:flex; gap:8px; align-items:center; justify-content:space-between; flex-wrap:wrap;}
  .pend.err{border-color:var(--alert); color:var(--alert)}
  .note{color:var(--muted); font-size:14px; margin-top:8px;}
  #cwrap{border:1px solid var(--line); border-radius:10px; background:var(--surface); padding:10px; touch-action:none;}
  #cv{max-width:100%; display:block; margin:0 auto; cursor:crosshair; border-radius:6px;}
  .gate{background:var(--surface); border:1px solid var(--line); border-radius:10px; padding:22px; max-width:640px; margin:30px auto; font-size:16px;}
  .gate h2{margin:0 0 8px; font-size:18px;}
  .gate p{margin:8px 0}
  #toast{position:fixed; bottom:24px; left:50%; transform:translateX(-50%); background:var(--ink); color:var(--ground);
    border:2px solid var(--accent); border-radius:12px; padding:16px 22px; font-size:18px; font-weight:600;
    line-height:1.45; max-width:min(560px, calc(100% - 32px)); text-align:center;
    box-shadow:0 10px 28px rgba(0,0,0,.35); opacity:0; transition:opacity .25s; pointer-events:none; z-index:20;}
  .ph{border:1px solid var(--line); background:transparent; color:var(--muted); border-radius:50%;
    width:22px; height:22px; font-size:13px; cursor:pointer; line-height:1; padding:0; margin-inline-start:6px; font-weight:600;}
  .phelp{display:none; color:var(--muted); font-size:14.5px; border-inline-start:3px solid var(--accent-soft); padding:4px 10px; margin:6px 0 8px;}
  .phelp.on{display:block}
  .chk{display:flex; align-items:center; justify-content:space-between; gap:10px; padding:7px 0;}
  .chk + .chk{border-top:1px solid var(--line);}
  .chk span{font-size:15px}
  mark.mk{background:var(--amber-bg); color:inherit; border-bottom:2px solid var(--amber); border-radius:3px; padding:0 2px; cursor:pointer;}
  mark.mk.off{background:transparent; border-bottom:2px dotted var(--line); opacity:.65; text-decoration:line-through;}
  #scrubOut{background:var(--ground); border:1px solid var(--line); border-radius:8px; padding:10px 12px; font-size:15px;
    line-height:1.8; white-space:pre-wrap; overflow-wrap:anywhere; margin-top:8px;}
  .leg{display:flex; gap:8px; flex-wrap:wrap; margin-top:8px; font-size:13.5px; color:var(--muted);}
  .leg span{border:1px solid var(--line); border-radius:7px; padding:1px 8px;}
  .man{max-width:760px;} .man h4{margin:16px 0 4px; font-size:16px;} .man p,.man li{font-size:15px;} .man ul{padding-inline-start:20px;}
  @media (prefers-reduced-motion: reduce){ *{transition:none !important} }
</style>
</head>
<body>
<div class="wrap">
  <header data-anchor="header">
    <h1>Advolog · Dashboard</h1>
    <div class="hbtns">
      <button class="ghost" id="themeBtn">Dark mode</button>
      <button class="ghost" id="exportBtn" disabled>Back up, download everything</button>
    </div>
  </header>

  <div class="tabs" role="tablist" data-anchor="tabs">
    <button class="tab" role="tab" data-v="board" aria-selected="true">Dashboard</button>
    <button class="tab" role="tab" data-v="redact" aria-selected="false">Redact an image</button>
    <button class="tab" role="tab" data-v="scrub" aria-selected="false">Clean up text</button>
    <button class="tab" role="tab" data-v="help" aria-selected="false">Help</button>
  </div>

  <!-- @anchor: gate, connect / unsupported -->
  <div id="gate" class="gate">
    <h2>Connect your folder</h2>
    <p>The dashboard reads and writes your record files directly, in the folder where this file sits. It sends nothing anywhere: no network, no account, no server.</p>
    <p>"Message for the chat" needs a connected folder. Without one, keep working in the chat itself.</p>
    <p id="gateMsg"></p>
    <button class="btn" id="connectBtn">Choose the folder</button>
    <p class="note" id="dropHint">You can also drag the folder into this window. It does the same thing.</p>
    <p class="note">If your browser doesn't offer folder access, keep working in the chat, or open the dashboard in a computer browser that does. "Redact an image" and "Clean up text" work without a folder.</p>
  </div>

  <!-- ================= BOARD VIEW ================= -->
  <section class="view" id="v-board" data-anchor="board">
    <div class="banner" id="allergyBanner" data-anchor="allergy-banner">
      <span id="allergyTx" dir="auto"></span>
      <span class="sp"></span>
    </div>

    <div class="grid">
      <div class="col">
        <div class="panel" data-anchor="sync-panel">
          <h3>Paste from the chat <button class="ph" data-for="h-sync" aria-label="Explain this panel">?</button></h3>
          <div class="phelp" id="h-sync">At the end of a chat, or when you ask, your assistant gives you an update block: one piece of text with everything new. Copy it, paste it here, and click "Check the block". Each item waits for your approval. Nothing is written to your files until you click "Apply".</div>
          <p class="sub">One block per chat. Paste it, check it, then apply items one by one or all together.</p>
          <textarea id="syncIn" aria-label="Update block from the chat" placeholder="◇ Update from the chat · 2026-12-03&#10;Symptoms + · 2026-12-03 · ...&#10;Timeline + · 2026-12-03 · ...&#10;Questions + · Q-05 · ..."></textarea>
          <div style="margin-top:8px"><button class="btn" id="parseBtn">Check the block</button>
            <button class="ghost" id="applyAllBtn" hidden>Apply all</button></div>
          <div id="pends"></div>
          <div class="note" id="syncNote"></div>
        </div>
        <div class="panel" data-anchor="context-panel">
          <h3>Context for the next chat <button class="ph" data-for="h-ctx" aria-label="Explain this panel">?</button></h3>
          <div class="phelp" id="h-ctx">This goes the other way. Click, and you get a short block to paste as the first message of a new chat. It tells your assistant where things stand, so you don't have to start over. It doesn't carry the whole record.</div>
          <p class="sub">An opening block for your next chat, taken from what's in your files now.</p>
          <button class="ghost" id="ctxBtn">Copy the context block</button>
        </div>
        <div class="panel" data-anchor="message-panel">
          <h3>Message for the chat</h3>
          <p class="sub">Write here, copy, and paste into your project's main chat. Nothing leaves this computer until you paste it.</p>
          <div class="chk"><span>Log a symptom</span><button class="ghost" type="button" data-msg="I want to log a symptom. Ask me one question, and save only after I say yes.">Insert</button></div>
          <div class="chk"><span>Prepare for an appointment</span><button class="ghost" type="button" data-msg="I have an appointment coming up. Prepare one short page: what happened, what was tried, and what matters most to ask. Don't diagnose, and don't suggest changing a medication.">Insert</button></div>
          <div class="chk"><span>Draft a request</span><button class="ghost" type="button" data-msg="I want a draft of a request. Don't send it. If my profile has no consent note you can read, don't draft anything for another person, and tell me why.">Insert</button></div>
          <textarea id="msgOut" aria-label="Message for the chat" placeholder="Or write your own message here."></textarea>
          <div style="margin-top:8px"><button class="btn" id="msgCopy" type="button">Copy</button></div>
          <p class="note">After you copy, open your project's main chat and paste. The dashboard can't send the message for you.</p>
        </div>
        <div class="panel" data-anchor="inbox-panel">
          <h3>Inbox <span class="chip" id="c-inbox">0</span> <button class="ph" data-for="h-inbox" aria-label="Explain this panel">?</button></h3>
          <div class="phelp" id="h-inbox">Everything that came in and isn't sorted yet: notes from busy moments, and proposals waiting for your decision. You sort them in the chat, when you have the time. Nothing enters the records without a yes.</div>
          <p class="sub">Not sorted yet. Sorting happens in the chat.</p>
          <div id="p-inbox"></div>
        </div>
        <div class="panel" data-anchor="checkups-panel">
          <h3>Regular checks <button class="ph" data-for="h-chk" aria-label="Explain this panel">?</button></h3>
          <div class="phelp" id="h-chk">Checks worth running now and then. The dashboard has no network, so it can't run them. Click "Copy", paste into the chat, and your assistant runs the check. The result goes to your inbox as a proposal, never straight into your records.</div>
          <p class="sub">Copy one and paste it into the chat. The result goes to your inbox.</p>
          <div class="chk"><span>Research sweep</span><button class="ghost" data-chk="Please run the research sweep: a short, current digest for my situation, every claim with its tier label, link and date. Include patient reports only if my anecdote preference is on. &quot;Nothing new this time&quot; is a complete result. Put it in my inbox as a [pending] proposal.">Copy</button></div>
          <div class="chk"><span>New files in the folder</span><button class="ghost" data-chk="Please check whether my folder has new files or notes since last time. If you can't read the folder, ask me. Suggest where each one belongs, one line each, as [pending] items in my inbox. Change nothing without my yes.">Copy</button></div>
          <div class="chk"><span>Capabilities and Advolog updates</span><button class="ghost" data-chk="Please run the capabilities check: what's new and relevant to this setup, from official sources only, every claim linked and dated, ten lines at most. Put it in my inbox as a [pending] proposal, and change nothing yourself. &quot;Nothing relevant this month&quot; is a complete answer.">Copy</button></div>
          <div class="chk"><span>Wrap up and hand off</span><button class="ghost" data-chk="Please wrap up this session and write the handoff note: what was done, what's waiting, and the next step. Ten lines at most, with no name and no medical details. I'll use it to start a new chat.">Copy</button></div>
        </div>
      </div>

      <div class="col">
        <div class="panel" data-anchor="questions-panel">
          <h3>Open questions <span class="chip" id="c-q">0</span> <button class="ph" data-for="h-q" aria-label="Explain this panel">?</button></h3>
===== END package/dashboard.html (1/5) =====

===== END PART 14 =====
Next part: advolog-part-15.md
