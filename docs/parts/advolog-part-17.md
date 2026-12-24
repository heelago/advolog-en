Part 17 of 25. Open this part when using the dashboard. This part continues part 16. Read from part 14 through this part as one file.
Files in this part: package/dashboard.html (4/5)

===== FILE package/dashboard.html (4/5) =====
  $('gateMsg').innerHTML='<b>This browser can\'t open a folder.</b> The dashboard is made for a computer: open this file in Chrome or Edge there. On a phone, keep working in the chat, with my-record.md.';
}
async function connectWith(handle){
  dir=handle;
  await loadAll(); $('gate').hidden=true; $('v-board').classList.add('on'); $('exportBtn').disabled=false;
  if(!loadNote) toast('Connected. Your records are loaded.'); else toast(loadNote);
}
$('connectBtn').onclick=async function(){
  var h; try{ h=await window.showDirectoryPicker({mode:'readwrite'}); }
  catch(e){
    if(e && e.name==='AbortError') $('gateMsg').textContent='No folder was chosen. You can try again.';
    else $('gateMsg').textContent="The folder didn't connect. Try Chrome or Edge on a computer. You can also keep working in the chat alone.";
    return;
  }
  await connectWith(h);
};
/* drop-to-connect: dropping the records folder is the same grant, one motion (§9.2 one-step care) */
document.addEventListener('dragover',function(ev){ ev.preventDefault(); });
document.addEventListener('drop',async function(ev){
  ev.preventDefault();
  if(dir || !ev.dataTransfer || !ev.dataTransfer.items || !ev.dataTransfer.items.length) return;
  var it=null; for(var i=0;i<ev.dataTransfer.items.length;i++){ if(ev.dataTransfer.items[i].kind==='file'){ it=ev.dataTransfer.items[i]; break; } }
  if(!it || !it.getAsFileSystemHandle) return;
  var h=await it.getAsFileSystemHandle();
  if(!h || h.kind!=='directory'){ toast("That isn't a folder. Drag in the records folder itself."); return; }
  if(h.queryPermission && await h.queryPermission({mode:'readwrite'})!=='granted'
     && h.requestPermission && await h.requestPermission({mode:'readwrite'})!=='granted'){
    toast('The browser didn\'t allow writing to that folder. Try "Choose the folder" instead.'); return; }
  await connectWith(h);
});
async function ensure(name){ if(singleFile){ if(files[name]==null) files[name]=template(name); return files[name]; } var h=await dir.getFileHandle(name,{create:true});
  var f=await h.getFile(); var tx=await f.text();
  if(!tx.trim()){ tx=template(name); await write(name,tx,true); }
  files[name]=tx; return tx; }
var singleFile=false, singleLead='', loadNote='';
async function flushSingle(){
  var h=await dir.getFileHandle('my-record.md',{create:true});
  var w=await h.createWritable(); await w.write(buildSingle(files,singleLead,today())); await w.close();
}
async function fileExists(name){ try{ await dir.getFileHandle(name); return true; }catch(e){ return false; } }
async function write(name,text,silent){
  var before=files[name];
  files[name]=text;
  try{
    if(singleFile) await flushSingle();
    else { var h=await dir.getFileHandle(name,{create:true});
      var w=await h.createWritable(); await w.write(text); await w.close(); }
  }catch(e){ /* not on disk, so not in memory either: a second try must not find it "already in the records" */
    if(before===undefined) delete files[name]; else files[name]=before;
    throw e; }
  if(!silent) toast('Saved: '+(singleFile?'my-record.md':name)); }
async function loadAll(){
  singleFile=false; singleLead=''; loadNote='';
  var hasSingle=await fileExists('my-record.md');
  var hasSeven=false;
  for(var i=0;i<RECORDS.length;i++){ if(await fileExists(RECORDS[i])){ hasSeven=true; break; } }
  if(hasSingle && !hasSeven){
    singleFile=true;
    var h=await dir.getFileHandle('my-record.md');
    var one=parseSingle(await (await h.getFile()).text());
    files=one.files; singleLead=one.lead;
  } else {
    if(hasSingle && hasSeven) loadNote='This folder has both the seven files and my-record.md. Showing the seven files.';
    for(var j=0;j<RECORDS.length;j++){ await ensure(RECORDS[j]); }
  }
  render(); }

/* @anchor: render, simple honest views: entry-looking lines from each file */
/* teaching empty states, each panel says what will appear here and how it arrives (P-47) */
var EMPTIES={
 'open-questions.md':'No open questions right now. When something in the chat is worth asking, it lands here with the reason.',
 'symptoms.md':"The log is empty, and that's fine. A first entry is one sentence in the chat: \"Log a headache since noon.\"",
 'timeline.md':'The timeline fills up from the chat: a visit, a treatment that was tried, a document. One line per event, newest first.',
 'medications.md':'No medications recorded yet. "I don\'t take anything" is worth a line too, and allergies matter most.',
 'inbox.md':'Empty. Everything is sorted. Whatever comes in next waits here until you sort it.'};
function fill(panelId, chipId, name, max, lines){ var ls=lines||entryLines(files[name]), p=$(panelId); p.innerHTML='';
  if(chipId) $(chipId).textContent=ls.length;
  if(!ls.length){ var e=document.createElement('div'); e.className='empty';
    e.textContent=EMPTIES[name]||"Nothing here yet, and that's fine."; p.appendChild(e); return; }
  ls.slice(0,max||6).forEach(function(l){ var d=document.createElement('div'); d.className='item'; d.dir='auto'; d.textContent=stripMd(l); p.appendChild(d); }); }
async function render(){
  fill('p-q','c-q','open-questions.md',5,openQuestionLines(files['open-questions.md']));
  fill('p-sy','c-sy','symptoms.md',5);
  fill('p-tl','c-tl','timeline.md',5);
  fill('p-meds',null,'medications.md',6);
  fill('p-inbox','c-inbox','inbox.md',5);
  /* four honest states: not recorded (nudge), check the file (nudge), none known (calm), listed (alert) */
  var al=allergyState(files['medications.md']), b=$('allergyBanner'); b.classList.toggle('rec', al.state==='listed');
  var safe=document.createElement('span'); safe.textContent=al.value;
  $('allergyTx').innerHTML=
    al.state==='listed'||al.state==='none-known' ? '<b>Allergies: '+safe.innerHTML+'</b>' :
    al.state==='check' ? '<b>Allergies: check '+(singleFile?'my-record.md':'medications.md')+'.</b> The medications record mentions an allergy, but not on the "Allergies:" line. Ask the chat for an update block that fixes the line.' :
    "<b>Allergies: not recorded.</b> This is the most important safety detail to write down. You can add it through the chat at any time.";
  var rep=$('p-rep'); rep.innerHTML='';
  try{ var rd=await dir.getDirectoryHandle('reports',{create:false}); var any=false;
    for await (var e of rd.values()){ if(e.kind==='file'){ any=true; var d=document.createElement('div'); d.className='item'; d.textContent=e.name; rep.appendChild(d);} }
    if(!any) rep.innerHTML='<div class="empty">No reports yet. When you save a prep sheet or a summary in the reports folder, it shows up here.</div>';
  }catch(e){ rep.innerHTML='<div class="empty">No reports yet. When you save a prep sheet or a summary in the reports folder, it shows up here.</div>'; }
}

/* @anchor: sync-parse, the one friendly motion in */
var pending=[];
$('parseBtn').onclick=function(){
  var got=parseSync($('syncIn').value), orphans=got.orphans; pending=got.items; $('pends').innerHTML='';
  if(!pending.length && !orphans.length){ $('applyAllBtn').hidden=true; $('syncNote').textContent='No update lines found. A line looks like this: "Symptoms + · ...". You can ask the chat for the block again.'; return; }
  $('syncNote').textContent= pending.length? 'Nothing is written yet. Each item waits for you to apply it.' : '';
  $('applyAllBtn').hidden=!pending.length;
  pending.forEach(function(p,i){ var d=document.createElement('div'); d.className='pend';
    /* SECURITY: p.label/p.entry are AI-produced, user-pasted text, render as text, never
       as markup (textContent, not innerHTML), so a crafted delta line cannot inject active
       HTML into a page that holds read/write handles to the record folder. */
    var sp=document.createElement('span'); sp.dir='auto'; sp.textContent=p.label+': '+p.entry; d.appendChild(sp);
    d._pending=p;  /* bind the card to its own pending object so Apply-all never pairs by index */
    var b=document.createElement('button');
    b.className='btn sm'; b.textContent='Apply'; b.onclick=function(){ applyOne(p,d); }; d.appendChild(b); $('pends').appendChild(d); });
  /* lossless, said aloud: delta-looking lines with an unrecognized target never vanish silently */
  orphans.forEach(function(l){ var d=document.createElement('div'); d.className='pend err';
    d.textContent='This line can\'t be read, so it won\'t be added: "'+l+'". Ask the chat for a corrected block.'; $('pends').appendChild(d); });
};
/* @anchor: sync-apply, insert after the updated-line; lossless on failure */
/* the note under the pending list must stay true after partial applies: count the cards
   still carrying a pending object (same filter as Apply-all) and speak to what remains */
function notePending(){
  var left=[].slice.call(document.querySelectorAll('#pends .pend')).filter(function(c){return c._pending;}).length;
  $('syncNote').textContent= left? 'Only what you applied was written. These items are still waiting.' : '';
  $('applyAllBtn').hidden=!left;
}
async function applyOne(p,card){
  try{
    var tx=files[p.file]||await ensure(p.file); var ls=tx.split('\n');
    if(ls.indexOf(p.entry)>-1){ /* deduplicated (P-46): the same pasted block twice never doubles an entry */
      card.remove(); notePending(); toast('Already in the records. Not added twice.'); return; }
    /* the allergy field (P-48): one canonical, always-current line at the top of medications.md ,
       an incoming Allergies line UPDATES it (never stacks a second field); a previously recorded
       value is kept aloud on an Allergies (previous) line, so nothing is ever deleted */
    var incoming=p.file==='medications.md'?allergyLine(p.entry):null;
    if(incoming && !incoming.previous){
      var ai=allergyIndex(ls);
      if(ai>-1){
        /* a value already in the field's history is a stale block riding again, never regress the field */
        var old=allergyLine(ls[ai]);
        if(old.value===incoming.value){ card.remove(); notePending(); toast('Already in the records. Not added twice.'); return; }
        if(ls.some(function(l){var a=allergyLine(l); return a && a.value===incoming.value;})){
          card.classList.add('err'); card._pending=null; notePending();
          card.textContent='The allergy line was not changed. "'+incoming.value+'" is an earlier value, so this may be an old block. If it is right, edit the "Allergies:" line in the file yourself.'; return; }
        ls[ai]='Allergies: '+incoming.value;
        if(old.state!=='not-recorded') ls.splice(ai+1,0,'Allergies (previous): '+old.value);
        var di=ls.findIndex(isUpdated);
        if(di>-1) ls[di]='Last updated: '+today()+' · chat';
        await write(p.file, ls.join('\n'), true);
        card.remove(); notePending(); toast('Allergy line updated'); render(); return;
      }
    }
    var idx=ls.findIndex(isUpdated);
    if(idx<0) idx=Math.min(2,ls.length-1);
    else ls[idx]='Last updated: '+today()+' · chat';
    ls.splice(idx+1,0,'',p.entry);
    await write(p.file, ls.join('\n'), true);
    card.remove(); notePending(); toast('Added to '+p.label); render();
  }catch(e){ card.classList.add('err'); card.firstChild.textContent='That didn\'t save. Still waiting: '+p.entry; }
}
$('applyAllBtn').onclick=async function(){
  /* iterate the cards themselves, each carrying its own bound pending object (_pending), and
     only those still connected and not yet applied, never pair the original pending[] array
     with the current DOM by index (a prior manual apply removes a card, shifting the rest). */
  var cards=[].slice.call(document.querySelectorAll('#pends .pend')).filter(function(c){ return c._pending; });
  for(var i=0;i<cards.length;i++){ if(cards[i].isConnected) await applyOne(cards[i]._pending, cards[i]); }
  notePending(); };

/* @anchor: context-out, the reverse motion */
$('ctxBtn').onclick=function(){
  var about=entryLines(files['profile.md']).map(stripMd), named=about.find(function(l){return /^[-*\s]*situation\s*:/i.test(l)});
  var sit=(named||about[0]||'').replace(/^[-*\s]*(?:situation\s*:\s*)?/i,'').slice(0,80);
  var blk='Context for this chat · '+today()+'\n'+(sit?('Situation: '+sit+'\n'):'')+
    'Open questions: '+$('c-q').textContent+' · Symptom log entries: '+$('c-sy').textContent+' · Timeline entries: '+$('c-tl').textContent+'\n'+
    'Read first: '+(singleFile?'my-record.md':'profile.md, then the files that matter for this chat')+'.';
  copyText(blk,'Copied. Paste it as the first message of your next chat.');
};

/* @anchor: export, P-44 one-click bundle; restore is a chat task */
$('exportBtn').onclick=async function(){
  var out={_note:'Advolog backup · '+today()+' · all the record files. To restore, give this file to the chat and it rebuilds the files. Reports and images are not in it. Copy the folder itself to keep those.', files:{}};
  for(var i=0;i<RECORDS.length;i++){ out.files[RECORDS[i]]=files[RECORDS[i]]||''; }
  if(singleLead) out.other_lines_in_my_record=singleLead;
  var a=document.createElement('a');
  a.href='data:application/json;charset=utf-8,'+encodeURIComponent(JSON.stringify(out,null,1));
  a.download='advolog-backup-'+today()+'.json'; a.click(); toast('Backup downloaded. Keep a copy in a second place.');
};

/* @anchor: scrub, the text scrub (architecture §3.8): highlights the RECORD SUBJECT's identifiers
   for human review. Amendment I: subject names come from profile's about / whose-record lines, so in
   caregiver mode the patient's name is flagged, not (only) the account holder's. Review-first:
   click a mark to un-flag it; the cleaned copy replaces active marks with bracketed placeholders.
   Retained by design: clinician names and institutions. Works unconnected too (names typed by hand). */
var SCRUB_LABELS={ssn:'Social Security number',mbi:'Medicare number',num:'ID number',dob:'date of birth',name:'name',phone:'phone',email:'email',addr:'address'};
var scrubRanges=[], scrubText='';
function scrubWho(){
  var ns=subjectNames(files['profile.md']);
  if(ns.length){ if(!$('scrubNames').value.trim()) $('scrubNames').value=ns.join(', ');
    $('scrubWho').textContent='Names found in your profile: '+ns.join(', ')+'. You can change them above.';
  } else { $('scrubWho').textContent= dir? 'No name found in your profile. Type the names to mark in the field above.'
    : "Without a connected folder, this tool doesn't know the names. Type them in the field above."; }
}
function esc(s){ return s.replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;'); }
function scrubRender(){
  var html='', pos=0, counts={};
  scrubRanges.forEach(function(r,i){
    html+=esc(scrubText.slice(pos,r.s));
    html+='<mark class="mk'+(r.on?'':' off')+'" data-i="'+i+'" title="'+SCRUB_LABELS[r.t]+', click to turn off or on" dir="auto">'+esc(scrubText.slice(r.s,r.e))+'</mark>';
    pos=r.e; if(r.on) counts[r.t]=(counts[r.t]||0)+1; });
  html+=esc(scrubText.slice(pos));
  $('scrubOut').innerHTML=html; $('scrubOut').hidden=false;
  var leg=$('scrubLeg'); leg.innerHTML=''; leg.hidden=false;
  var total=0; Object.keys(SCRUB_LABELS).forEach(function(t){ if(counts[t]){ total+=counts[t];
    var s=document.createElement('span'); s.textContent=SCRUB_LABELS[t]+' · '+counts[t]; leg.appendChild(s); }});
===== END package/dashboard.html (4/5) =====

===== END PART 17 =====
Next part: advolog-part-18.md
