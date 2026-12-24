Part 15 of 25. Open this part when using the dashboard. This part continues part 14. Read from part 14 through this part as one file.
Files in this part: package/dashboard.html (2/5)

===== FILE package/dashboard.html (2/5) =====
          <div class="phelp" id="h-q">The list waiting for your care team. Each question comes from the chat with its reason: why it's worth asking, and who to ask. After a visit, tell the chat what was asked and what was answered, and it prepares the update.</div>
          <p class="sub">Waiting for your care team.</p>
          <div id="p-q"></div>
        </div>
        <div class="two">
          <div class="panel" data-anchor="meds-panel"><h3>Medications <button class="ph" data-for="h-meds" aria-label="Explain this panel">?</button></h3>
            <div class="phelp" id="h-meds">The file opens with allergies, always, because every document needs them. After that: what's taken now, and what was stopped and why. Nothing is deleted. A medication that was stopped is still information.</div>
            <p class="sub">Allergies on top, always. Nothing is deleted.</p><div id="p-meds"></div></div>
          <div class="panel" data-anchor="symptoms-panel"><h3>Symptom log <span class="chip" id="c-sy">0</span> <button class="ph" data-for="h-sy" aria-label="Explain this panel">?</button></h3>
            <div class="phelp" id="h-sy">One line a day: what you felt, how strong it was (mild, moderate or severe), and what was going on around it. Missing days are normal. Doctors look for a pattern, not a perfect log.</div>
            <p class="sub">The pattern matters more than a complete log.</p><div id="p-sy"></div></div>
        </div>
        <div class="two">
          <div class="panel" data-anchor="timeline-panel"><h3>Timeline <span class="chip" id="c-tl">0</span> <button class="ph" data-for="h-tl" aria-label="Explain this panel">?</button></h3>
            <div class="phelp" id="h-tl">What happened and when: a visit, a treatment that was tried and how it went, a change, a document that arrived. One line per event, newest first. Reports take their timeline and "What was tried" from here.</div>
            <div id="p-tl"></div></div>
          <div class="panel" data-anchor="reports-panel"><h3>Reports <button class="ph" data-for="h-rep" aria-label="Explain this panel">?</button></h3>
            <div class="phelp" id="h-rep">Prep sheets, summaries and other documents from the chat are saved in the reports folder and listed here. Open them like any other file, and print from there.</div>
            <div id="p-rep"></div></div>
        </div>
      </div>
    </div>

  </section>

  <!-- ================= SCRUB VIEW ================= -->
  <section class="view" id="v-scrub" data-anchor="scrub">
    <div class="panel man">
      <h3>Clean up text before you share it</h3>
      <p class="sub">Paste text you're about to share: a summary, a question for a forum, a quote from a document. This marks the identifiers it recognizes, for you to review: Social Security and Medicare numbers, member, group, account, claim and record numbers, date of birth, name, street address, phone and email. It can miss some. Nothing is removed by itself. Click a mark to turn it off, and one button makes a clean copy.</p>
      <p class="sub"><b>Names of doctors and clinics stay, on purpose.</b> Where the care came from is worth keeping. Phone numbers and addresses get marked, including a clinic's.</p>
      <div style="display:flex; gap:8px; flex-wrap:wrap; align-items:center; margin-bottom:8px">
        <label for="scrubNames" style="font-size:14.5px">Names to mark:</label>
        <input type="text" id="scrubNames" style="max-width:340px" placeholder="First and last name, separated by commas">
      </div>
      <p class="note" id="scrubWho"></p>
      <textarea id="scrubIn" aria-label="Text to clean up" placeholder="Paste the text you're about to share."></textarea>
      <div style="margin-top:8px; display:flex; gap:8px; flex-wrap:wrap; align-items:center">
        <button class="btn" id="scrubBtn">Mark identifiers</button>
        <button class="ghost" id="scrubCopyBtn" hidden>Copy the clean version</button>
      </div>
      <div class="leg" id="scrubLeg" hidden></div>
      <div id="scrubOut" dir="auto" hidden></div>
      <p class="note" id="scrubNote" hidden>Before you share: what's in this text, and where is it going? If a mark isn't needed, click it to turn it off. In the clean copy, every active mark becomes brackets, such as [name] or [phone]. Read it through yourself. This tool helps you look, and your review decides.</p>
    </div>
  </section>

  <!-- ================= HELP VIEW ================= -->
  <section class="view" id="v-help" data-anchor="manual">
    <div class="panel man">
      <h3>How the dashboard works</h3>
      <p class="sub">Everything here happens on your computer. No network, no account, no server.</p>

      <h4>What this is</h4>
      <p>Your medical records are plain text files in a folder of yours. In the chat, you tell your assistant what happened, ask questions and prepare reports. The dashboard shows what's in the files, and adds what the chat proposed, only after you approve it. You can open every file without the dashboard, in any text editor. The files are yours, and they work without any AI tool.</p>

      <h4>Connecting for the first time</h4>
      <ul>
        <li>Save this file in the folder that will hold your records, for example a new folder named "My records".</li>
        <li>Double-click the file to open it in a computer browser that supports folder access, such as Chrome or Edge.</li>
        <li>Click "Choose the folder" and pick that same folder. The browser asks for your approval. It's the only permission the dashboard needs.</li>
        <li>The seven record files are created if they don't exist, and read if they do. You're connected.</li>
      </ul>

      <h4>Day to day</h4>
      <p>Ask the chat for an update block, paste it into the dashboard, and apply it. Your files are updated. To go the other way, "Message for the chat" prepares text that you copy and paste into your project's main chat, and "Copy the context block" gives your next chat a starting point.</p>

      <h4>Message for the chat</h4>
      <p>Write in the box, or start from one of the three: log a symptom, prepare for an appointment, or draft a request. Click "Copy", then open your project's main chat and paste. The dashboard can't put a message into the chat by itself, and it sends nothing.</p>

      <h4>The files</h4>
      <ul>
        <li><b>profile.md</b>: who this is for, and preferences.</li>
        <li><b>medications.md</b>: medications, with allergies always at the top.</li>
        <li><b>timeline.md</b>: what happened and when, one line per event.</li>
        <li><b>symptoms.md</b>: a quick symptom log.</li>
        <li><b>open-questions.md</b>: the questions waiting for your care team.</li>
        <li><b>professional-review.md</b>: only what real professionals said, in their words.</li>
        <li><b>inbox.md</b>: what isn't sorted yet.</li>
        <li><b>my-record.md</b>: one file with the same seven parts. If it's the only record in the folder, the dashboard reads it. If the seven files are there too, the dashboard shows those and doesn't merge the single file.</li>
        <li><b>reports/</b>: the reports the chat prepared, with dates.</li>
      </ul>

      <h4>Backup and restore</h4>
      <p>"Back up, download everything" saves one dated file with all your records. Keep it in a second place, such as a USB drive. To restore, give the backup file to the chat and it rebuilds the files. Images and reports aren't in the backup. Copy the whole folder to keep those.</p>

      <h4>Before you share something</h4>
      <p><b>Redact an image</b> is for photos of documents, before you upload them to a chat: black out areas, rename the file, download a clean copy. <b>Clean up text</b> is for text you're about to share: it marks identifiers for your review and makes a clean copy. Both run on your computer, and neither needs a connected folder.</p>

      <h4>Common questions</h4>
      <ul>
        <li><b>My browser doesn't support folder access.</b> Everything still works in the chat, which helps you save one file at a time. "Redact an image" and "Clean up text" work here either way.</li>
        <li><b>An item failed to apply.</b> It stays in the list and isn't lost. Try again, or ask the chat for a new block.</li>
        <li><b>Is anything sent over the internet?</b> No. This file doesn't use the network at all.</li>
        <li><b>Can I edit the files myself?</b> Yes, they're yours. The dashboard reads your changes the next time you connect.</li>
        <li><b>Do I have to use the dashboard?</b> No. It's a convenience. The chat alone is enough.</li>
      </ul>
    </div>
  </section>

  <!-- ================= CENSOR VIEW ================= -->
  <section class="view" id="v-censor" data-anchor="censor">
    <div class="panel">
      <h3>Redact an image before anyone sees it</h3>
      <p class="sub">Load a photo of a document, black out what shouldn't be shared, rename the file, and download a clean copy. It all happens on this computer. The original file doesn't change, and nothing is sent anywhere. Upload the clean copy to the chat, not the original.</p>
      <p class="sub">Works with images: a photo or a screenshot. It doesn't open PDFs. Take a screenshot of the page instead.</p>
      <input type="file" id="cfile" accept="image/*" aria-label="Choose an image">
      <div id="carea" hidden>
        <p class="note">Drag a rectangle over each area to black it out. The black is part of the copy's pixels and can't be removed from the downloaded file.</p>
        <div id="cwrap"><canvas id="cv"></canvas></div>
        <div style="display:flex; gap:8px; flex-wrap:wrap; margin-top:10px; align-items:center">
          <button class="ghost" id="undoBtn">Undo the last rectangle</button>
          <input type="text" id="rename" style="max-width:260px" aria-label="File name to save">
          <button class="btn" id="dlBtn">Download the clean copy</button>
        </div>
      </div>
    </div>
  </section>
</div>
<div id="toast" role="status" aria-live="polite" aria-atomic="true"></div>

<script>
/* @anchor: state */
var dir=null, files={};

/* PURE-START */
/* Pure functions: text in, text out. No page, no files, no clock except today().
   tools/dash_check.mjs runs this block by itself on the fixtures. */

/* HEBREW-ALIASES-START */
/* Read only. A record started in the Hebrew edition still opens. Nothing here is ever written. */
var OLD_NAMES={'הפרופיל שלי':'profile.md','הפרופיל':'profile.md','פרופיל':'profile.md','תרופות':'medications.md','ציר הזמן':'timeline.md','יומן תסמינים':'symptoms.md','תסמינים':'symptoms.md','שאלות פתוחות':'open-questions.md','שאלות':'open-questions.md','ממצאים מאנשי מקצוע':'professional-review.md','ממצאים':'professional-review.md','תיבת קליטה':'inbox.md'};
var OLD_TITLE='הרשומה שלי', OLD_UPDATED='עודכן לאחרונה', OLD_ALLERGY='אלרגיות', OLD_PREVIOUS='קודם', OLD_ON_TOP='אלרגיות למעלה';
var OLD_NOT_RECORDED='לא תועדו|לא תועד|טרם', OLD_NONE='אין אלרגיות ידועות|אין אלרגיות|אין ידועות|לא ידועות|אין|לא ידוע';
var OLD_PERSON='שם(?:\\s*(?:מלא|תצוגה|להצגה))?|מי כאן|עבור מי(?:\\s*הרשומה)?|הרשומה של|של מי הרשומה|מתוחזק(?:ת)?\\s*בידי';
/* HEBREW-ALIASES-END */

var RECORDS=['profile.md','medications.md','timeline.md','symptoms.md','open-questions.md','professional-review.md','inbox.md'];
/* The titles and the line under each: references/report-templates.md */
var FILE_TO_SECTION={'profile.md':'My profile','medications.md':'Medications','timeline.md':'Timeline','symptoms.md':'Symptom log','open-questions.md':'Open questions','professional-review.md':'What professionals said','inbox.md':'Inbox'};
var ABOUT={
 'profile.md':'Who this is for, and preferences. This file is yours. Tell me, or edit it yourself.',
 'medications.md':"**Allergies on top, always.** What's taken now, what was stopped and why. Nothing is deleted.",
 'timeline.md':'What happened and when. One line per event, newest first.',
 'symptoms.md':'The pattern matters more than a complete log. Missing days are normal.',
 'open-questions.md':'Everything waiting for the care team, including what they considered and set aside, with their reason in their words.',
 'professional-review.md':'Only what real professionals said, in their words. Empty here is real information, not a failure.',
 'inbox.md':'Everything not sorted yet: things dropped here, proposals, things for later. Nothing enters the records without a yes.'};
function template(name){
  if(!FILE_TO_SECTION[name]) return '# '+name+'\n';
  return '# '+FILE_TO_SECTION[name]+'\n'+ABOUT[name]+'\n'+(name==='medications.md'?'Allergies: not recorded\n':'')+'Last updated: (not yet) · new\n';
}
/* Names a chat may use for the seven targets. The first word on each line is the
   fixed one from references/records.md. The rest are close variants, on input only. */
var NAMES={
 'symptoms.md':['Symptoms','Symptom','Symptom log','Symptoms log'],
 'timeline.md':['Timeline','Time line'],
 'medications.md':['Medications','Medication','Medication list','Meds','Medicines','Medicine'],
 'open-questions.md':['Questions','Question','Open questions','Open question'],
 'inbox.md':['Inbox','Intake box','Intake'],
 'profile.md':['Profile','My profile'],
 'professional-review.md':['Findings','Finding','What professionals said','Professional review','Professional findings']};
function plainName(s){ return String(s).replace(/^[\s>#*\-\u2022]+/,'').replace(/[*`]/g,'').replace(/\.md\b/i,'')
  .replace(/[:\uFF1A]\s*$/,'').replace(/[-_\s]+/g,' ').trim().toLowerCase(); }
var LOOKUP=(function(){ var m=Object.create(null);
  Object.keys(NAMES).forEach(function(file){ NAMES[file].concat(file).forEach(function(n){ m[plainName(n)]=file; }); });
  Object.keys(OLD_NAMES).forEach(function(n){ m[plainName(n)]=OLD_NAMES[n]; });
  return m; })();
function fileFor(name){ return LOOKUP[plainName(name)]||null; }

function two(n){ return (n<10?'0':'')+n; }
function today(d){ d=d||new Date(); return d.getFullYear()+'-'+two(d.getMonth()+1)+'-'+two(d.getDate()); }

function stripMd(s){ return s.replace(/\*\*(.+?)\*\*/g,'$1').replace(/\*(.+?)\*/g,'$1'); }
var UPDATED_RE=new RegExp('^\\**(?:last updated|'+OLD_UPDATED+')','i');
function isUpdated(l){ return UPDATED_RE.test(l.trim()); }

/* my-record.md. Lines that belong to none of the seven parts are kept in lead and
   written back, so a save never drops text a person put there. */
function parseSingle(text){
  var out={files:{}, lead:[]}, current=null;
  String(text).split(/\r?\n/).forEach(function(l){
    var m=l.match(/^##\s+(.+?)\s*$/), f=m&&fileFor(m[1]);
    if(f && f!==current){ current=f; if(out.files[f]==null) out.files[f]=''; else out.files[f]+='\n'; return; }
    if(current) out.files[current]+=l+'\n'; else out.lead.push(l);
  });
  Object.keys(out.files).forEach(function(f){ out.files[f]=out.files[f].replace(/^\n+/,'').replace(/\n$/,''); });
===== END package/dashboard.html (2/5) =====

===== END PART 15 =====
Next part: advolog-part-16.md
