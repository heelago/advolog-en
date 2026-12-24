Part 16 of 25. Open this part when using the dashboard. This part continues part 15. Read from part 14 through this part as one file.
Files in this part: package/dashboard.html (3/5)

===== FILE package/dashboard.html (3/5) =====
  var seenTitle=false, seenUpdated=false;
  out.lead=out.lead.filter(function(l){ var p=l.trim();
    if(!seenTitle && (/^#\s+my record$/i.test(p) || p==='# '+OLD_TITLE)){ seenTitle=true; return false; }
    if(!seenUpdated && isUpdated(p)){ seenUpdated=true; return false; }
    return true; }).join('\n').trim();
  return out;
}
function buildSingle(files,lead,date){
  var parts=['# My record','Last updated: '+date+' · file',''];
  if(lead) parts.push(lead,'');
  RECORDS.forEach(function(name){ if(files[name]==null) return;
    parts.push('## '+FILE_TO_SECTION[name], String(files[name]).replace(/\s+$/,''), ''); });
  return parts.join('\n');
}

/* Each record opens with a title, a line or two about the file, then the Last updated
   line. Entries are what comes after it. */
function entryLines(text){ var lines=String(text||'').split('\n'), u=lines.findIndex(isUpdated);
  return (u>=0?lines.slice(u+1):lines).filter(function(l){ l=l.trim();
    if(!l||l[0]==='#') return false;                  /* blank lines and headings */
    return !/^[-\u2013\u2014\s]*$/.test(l); }); }     /* dash placeholders already in people's files */

/* The allergy line. Showing "not recorded" over a listed allergy is the worst thing this
   page could do, so anything it can't read as "not recorded" or "none" shows as listed. */
var ALLERGY_RE=new RegExp('^[\\s>*\\-\\u2022]*(?:(?:known |drug |medication )?allerg(?:y|ies)|'+OLD_ALLERGY+')\\s*\\**\\s*(\\(\\s*(?:previous|'+OLD_PREVIOUS+')\\s*\\))?\\s*\\**\\s*[:\\uFF1A]\\s*\\**\\s*(.*)$','i');
var TAIL='\\s*(?:\\([^)]*\\))?\\s*[.\\-\\u2013\\u2014]*\\s*$';
var NOT_RECORDED_RE=new RegExp('^(?:|(?:not|none) recorded(?: yet)?|not (?:asked|known|provided)(?: yet)?|not yet|unknown|n/?a|\\?|'+OLD_NOT_RECORDED+')'+TAIL,'i');
var NONE_RE=new RegExp('^(?:none(?: known| reported)?|no(?: known)?(?: drug| medication| medicine| food)? allergies|nkd?a|'+OLD_NONE+')'+TAIL,'i');
function allergyLine(l){ var m=String(l).match(ALLERGY_RE); if(!m) return null;
  var v=m[2].trim().replace(/\*+$/,'').trim();
  return {previous:!!m[1], value:v, state: NOT_RECORDED_RE.test(v)?'not-recorded':NONE_RE.test(v)?'none-known':'listed'}; }
/* The line that counts: a listed allergy before "none known", and that before "not recorded". */
function allergyIndex(lines){ var rank={'listed':3,'none-known':2,'not-recorded':1}, best=-1, top=0;
  lines.forEach(function(l,i){ var a=allergyLine(l); if(a && !a.previous && rank[a.state]>top){ top=rank[a.state]; best=i; } });
  return best; }
/* listed, none-known, not-recorded, or check: no readable allergy line, but the file speaks of one */
function allergyState(text){ var lines=String(text||'').split('\n'), i=allergyIndex(lines);
  var a=i>-1?allergyLine(lines[i]):null;
  if(a && a.state!=='not-recorded') return {state:a.state, value:a.value};
  var other=lines.some(function(l,n){ var p=stripMd(l).trim();
    if(n===i || /^allergies on top/i.test(p) || p.indexOf(OLD_ON_TOP)===0) return false;
    var b=allergyLine(l); if(b && b.state==='not-recorded') return false;
    return /allerg|anaphyla/i.test(p) || p.indexOf(OLD_ALLERGY)>-1; });
  return {state: other?'check':'not-recorded', value:''}; }

/* The update block: <target> + · <entry>. A line that starts with a target, or has the
   plus sign, and still can't be read goes to orphans and is shown. It never vanishes. */
function parseSync(text){ var out={items:[], orphans:[]};
  String(text||'').split(/\r?\n/).forEach(function(l){
    var m=l.match(/^\s*(\S[^+]*?)\s*\+\s*·\s*(.+?)\s*$/), f=m&&fileFor(m[1]);
    if(f) out.items.push({file:f, label:FILE_TO_SECTION[f], entry:m[2].replace(/`$/,'')});
    else if(m) out.orphans.push(l.trim());
    else { var s=l.match(/^([^+·:]+)[+·:]/); if(s && fileFor(s[1])) out.orphans.push(l.trim()); }
  });
  return out; }

/* Who the record is about, from labeled lines in the profile */
var PERSON_RE=new RegExp('^\\s*[-*]?\\s*(?:(?:full |display |first |last |preferred )?name|about|patient|(?:this )?record (?:is )?(?:of|for|about)|whose record(?: this is)?|who this is for|for|maintained[- ]?by|'+OLD_PERSON+')\\s*[:\\uFF1A]\\s*(.+)$','i');
function looksLikeName(n){ var w=n.split(/\s+/);
  return n.length>1 && w.length<=4 && w.every(function(x){ return /^[\p{Lu}\p{Lo}]/u.test(x); }) &&
    !/^(?:not|self|me|myself|none|unknown|mom|dad|mother|father)\b/i.test(n) && !(new RegExp('^(?:'+OLD_NOT_RECORDED+')')).test(n); }
function subjectNames(profile){ var out=[];
  String(profile||'').split('\n').forEach(function(l){ var m=stripMd(l).match(PERSON_RE); if(!m) return;
    m[1].replace(/\([^)]*\)/g,' ').split(/[,;·]|\s\u2014\s|\s\u2013\s|\.\s|\sand\s/).forEach(function(n){
      n=n.trim().replace(/["\u201C\u201D\u00AB\u00BB]/g,'').replace(/\.$/,'');
      if(looksLikeName(n) && out.indexOf(n)<0) out.push(n); }); });
  return out; }

/* Identifiers for a person to review. Ranges {s,e,t,on} over the raw text. There is no
   checksum to lean on in the US, so this marks shapes and labels, and it can miss. */
var DASH='[-\\u2010-\\u2015\\u2212]';
var STATES='A[LKZR]|C[AOT]|D[CE]|FL|GA|GU|HI|I[ADLN]|K[SY]|LA|M[ADEINOST]|N[CDEHJMVY]|O[HKR]|P[AR]|RI|S[CD]|T[NX]|UT|V[AIT]|W[AIVY]|'+
  'Alabama|Alaska|Arizona|Arkansas|California|Colorado|Connecticut|Delaware|Florida|Georgia|Hawaii|Idaho|Illinois|Indiana|Iowa|Kansas|Kentucky|Louisiana|Maine|Maryland|Massachusetts|Michigan|Minnesota|Mississippi|Missouri|Montana|Nebraska|Nevada|New (?:Hampshire|Jersey|Mexico|York)|(?:North|South) (?:Carolina|Dakota)|Ohio|Oklahoma|Oregon|Pennsylvania|Rhode Island|Tennessee|Texas|Utah|Vermont|Virginia|Washington|West Virginia|Wisconsin|Wyoming|Puerto Rico';
var ZIP='(?:'+STATES+'),?\\s+\\d{5}(?:-\\d{4})?(?!\\d)';
/* Names that are also everyday words are matched only with a capital letter. */
var WORD_NAMES=/^(?:april|art|august|bill|chase|dawn|drew|faith|frank|gene|grace|hope|jack|joy|june|mark|may|pat|penny|ray|rich|rob|rose|sue|summer|will)$/i;
function scrubDetect(tx,names){
  var R=[];
  function push(s,e,t){ if(e>s) R.push({s:s,e:e,t:t,on:true}); }
  /* marks the first group when there is one (the value after a label), else the whole match */
  function scan(re,t,ok){ var m; re.lastIndex=0; while((m=re.exec(tx))!==null){
    var v=m[1]===undefined?m[0]:m[1], e=m.index+m[0].length;
    if(!ok||ok(v)) push(e-v.length,e,t); if(m.index===re.lastIndex) re.lastIndex++; } }
  var SEP='[ \\t]*(?:is\\b|[:#=\\uFF1A])?[ \\t]*\\n?[ \\t]*#?[ \\t]*';
  var VALUE='([A-Za-z0-9*][A-Za-z0-9*/-]*(?: (?=[A-Za-z/-]*\\d)[A-Za-z0-9/-]+)*)';
  function hasDigit(v){ return v.length>2 && /\d/.test(v); }
  /* Social Security number: the shape, a masked one, or anything numeric after the label */
  scan(new RegExp('(?<![\\w-])[\\dXx*\\u2022]{3}(?:'+DASH+'|[ .])[\\dXx*\\u2022]{2}(?:'+DASH+'|[ .])\\d{4}(?![\\w])','g'),'ssn');
  scan(/\b(?:SSN|SS ?#|social security(?: (?:number|no\.?|#))?)(?: ending in|,? last (?:four|4)(?: digits)?)?[ \t]*(?:is\b|[:#=])?[ \t]*\n?[ \t]*(\d[\d \-]{2,}\d)/gi,'ssn');
  /* Medicare number: the 11-character format published at cms.gov (read 2026-12-24), dashes optional */
  scan(/(?<![A-Za-z0-9])[1-9][AC-HJKMNP-RT-Y][AC-HJKMNP-RT-Y0-9]\d[- ]?[AC-HJKMNP-RT-Y][AC-HJKMNP-RT-Y0-9]\d[- ]?[AC-HJKMNP-RT-Y]{2}\d{2}(?![A-Za-z0-9])/gi,'mbi');
  scan(new RegExp('\\b(?:medicare (?:id|number|no\\.?|#|beneficiary identifier)|MBI|HICN)(?![A-Za-z])'+SEP+VALUE,'gi'),'mbi',hasDigit);
  /* labeled member, group, account, claim, record and similar numbers: the value is marked, the label stays */
  scan(new RegExp('\\b(?:member|subscriber|enrollee|insured|beneficiary|policy(?:holder)?|group|grp|plan|insurance|medicaid|account|acct\\.?|claim|invoice|bill|statement|(?:medical |health )?record|chart|patient|case|encounter|visit|admission|accession|order|reference|ref\\.?|confirmation|(?:prior )?auth(?:orization)?|referral|appeal|rx|prescription|driver\'?s? license|license|passport|device|serial)[ \\t]*(?:/[ \\t]*[a-z]+[ \\t]*)?(?:id(?:entification)?(?: (?:number|no\\.?|#))?|number|num\\.?|no\\.?|nbr\\.?|#)(?![A-Za-z])'+SEP+VALUE,'gi'),'num',hasDigit);
  scan(new RegExp('\\b(?:MRN|Rx ?BIN|Rx ?PCN|Rx ?GRP|Rx ?Group)\\b'+SEP+VALUE,'gi'),'num',hasDigit);
  scan(/\b(?:member|subscriber|policy|group|account|acct\.?|claim|medical record|chart|case|reference|authorization|ID)[ \t]*[:#]?[ \t]*([A-Za-z]{0,4}-?\d[\dA-Za-z-]{4,})/gi,'num',function(v){ return !/^\d{4}-\d{2}-\d{2}$/.test(v); });
  /* date of birth, only with its label: other dates are the record itself */
  var MONTH='(?:jan|feb|mar|apr|may|jun|jul|aug|sep|oct|nov|dec)[a-z]*\\.?';
  scan(new RegExp('\\b(?:date of birth|birth ?date|birth ?day|d\\.?o\\.?b\\.?|born(?: on| in)?)[ \\t]*(?:\\([^)\\n]*\\))?[ \\t]*(?:is\\b|[:=\\uFF1A])?[ \\t]*\\n?[ \\t]*('+
    '\\d{1,4}[ ]?[/.\\-][ ]?\\d{1,2}[ ]?[/.\\-][ ]?\\d{1,4}|'+MONTH+' \\d{1,2}(?:st|nd|rd|th)?,? \\d{4}|\\d{1,2}(?:st|nd|rd|th)? '+MONTH+',? \\d{4}|'+MONTH+' \\d{4}|\\d{4}|\\d{8})(?!\\d)','gi'),'dob');
  /* phones: ten digits in the US shapes, and seven only after a label */
  scan(/(?<![\w-])(?:\+?1[-. ]?)?(?:\(\d{3}\)[ -]?|[2-9]\d{2}[-.\u2010-\u2015 ]?)[2-9]\d{2}[-.\u2010-\u2015 ]?\d{4}(?:,? ?(?:x|ext\.?|extension) ?\d{1,6})?(?!\d)/gi,'phone');
  scan(/(?<![\w+])\+\d{1,3}[ -]?\(?\d[\d() -]{6,}\d/g,'phone');
  scan(/\b(?:phone|tel|telephone|cell|mobile|home|work|fax|call(?: me)?(?: at)?)\.?[ \t]*[:#]?[ \t]*(\d{3}[-. ]\d{4})(?!\d)/gi,'phone');
  scan(/[A-Za-z0-9._%+'-]+@[A-Za-z0-9.-]+\.[A-Za-z]{2,}/g,'email');
  /* street, PO box, and city with state and ZIP */
  var UNIT='(?:,?[ ]+(?:Apt|Apartment|Unit|Suite|Ste|Floor|Fl|Rm|Room|#)\\.?[ ]*#?[A-Za-z0-9-]+)?';
  var CITY='(?:,?\\s+[A-Z][A-Za-z.\'-]+(?: [A-Z][A-Za-z.\'-]+){0,3},?\\s+'+ZIP+')?';
  var KIND='(?:Street|St|Avenue|Ave|Av|Road|Rd|Boulevard|Blvd|Lane|Ln|Drive|Dr(?!\\.?\\s+[A-Z][a-z]+\\b(?!,?\\s+(?:'+STATES+')\\b))|Court|Ct|Circle|Cir|Place|Pl|Terrace|Ter|Way|Parkway|Pkwy|Highway|Hwy|Trail|Trl|Square|Sq|Loop|Alley|Plaza|Pike|Turnpike|Crescent|Cove|Run|Ridge|STREET|ST|AVENUE|AVE|ROAD|RD|BLVD|LANE|LN|DRIVE|DR|COURT|CT|WAY)\\b\\.?';
  scan(new RegExp('(?<![\\w/.\\-])\\d{1,6}(?:-?[A-Z]|-\\d{1,4})? (?:(?:[NSEW]|[NS][EW]|North|South|East|West)\\.? )?(?:(?:[A-Z][A-Za-z.\'-]*|\\d{1,3}(?:st|nd|rd|th|ST|ND|RD|TH)) ){1,4}'+KIND+'(?: (?:[NSEW]|[NS][EW])\\b)?'+UNIT+CITY,'g'),'addr');
  scan(/(?<![\w\/.\-])\d{1,6} [a-z]{3,}(?: [a-z]{3,})? (?:street|avenue|road|boulevard|lane|court)\b/g,'addr');
  scan(new RegExp('\\b(?:Broadway|Route|Rte|Highway|Hwy|County Road|RR) \\d{1,5}\\b'+UNIT+CITY,'g'),'addr');
  scan(new RegExp('\\bP\\.? ?O\\.? ?Box \\d+'+CITY,'gi'),'addr');
  scan(new RegExp('(?:[A-Z][A-Za-z.\'-]+(?: [A-Z][A-Za-z.\'-]+){0,2},[ ]*)?\\b'+ZIP,'g'),'addr');
  scan(/\bzip(?: code)?[ \t]*(?:is\b|[:=])?[ \t]*(\d{5}(?:-\d{4})?)(?!\d)/gi,'addr');
  scan(/(?<![\w-])\d{5}-\d{4}(?![\w-])/g,'addr');
  /* a long run of digits with no label is rarely anything else */
  scan(/(?<![\w.-])\d{9,}(?![\w-])/g,'num');
  /* names: whole words, with or without 's, full name first */
  var words=[];
  String(names||'').split(/[,;·\n]/).forEach(function(n){ n=n.trim(); if(!n) return;
    var parts=n.split(/\s+/); if(parts.length>1) words.push(parts);
    parts.forEach(function(w){ w=w.replace(/^[^\p{L}]+|[^\p{L}]+$/gu,''); if(w.length>1) words.push([w]); }); });
  function rx(w){ return w.replace(/[.*+?^${}()|[\]\\]/g,'\\$&').replace(/['\u2019]/g,"['\\u2019]"); }
  words.forEach(function(parts){
    var one=parts.length===1&&WORD_NAMES.test(parts[0]);
    scan(new RegExp('(?<![\\p{L}\\p{M}\\p{N}_])'+parts.map(rx).join('\\s+(?:\\p{Lu}\\.?\\s+)?')+'(?![\\p{L}\\p{M}\\p{N}_])','giu'),'name',
      function(v){ return !one || /^\p{Lu}/u.test(v); }); });
  /* overlaps join into one mark, named after the longer one, so no tail is left showing */
  R.sort(function(a,b){ return a.s-b.s || (b.e-b.s)-(a.e-a.s); });
  var out=[];
  R.forEach(function(r){ var p=out[out.length-1];
    if(p && r.s<p.e){ if(r.e-r.s>p.e-p.s) p.t=r.t; if(r.e>p.e) p.e=r.e; }
    else out.push(r); });
  return out;
}
/* PURE-END */

function $(id){return document.getElementById(id)}
var t; function toast(m){var e=$('toast'); e.textContent=m; e.style.opacity=1; clearTimeout(t); t=setTimeout(function(){e.style.opacity=0},4000);}
var COPY_TOAST="Copied. Paste it into your project's main chat.";
function copyText(tx,done){ navigator.clipboard.writeText(tx).then(function(){toast(done)},function(){prompt('Copy this text yourself:',tx)}); }

/* @anchor: theme */
$('themeBtn').onclick=function(){var r=document.documentElement, d=r.getAttribute('data-theme')==='dark';
  r.setAttribute('data-theme', d?'light':'dark'); this.textContent=d?'Dark mode':'Light mode';};

/* @anchor: tabs */
document.querySelectorAll('.tab').forEach(function(b){ b.onclick=function(){
  document.querySelectorAll('.tab').forEach(function(x){x.setAttribute('aria-selected', x===b)});
  document.querySelectorAll('.view').forEach(function(v){v.classList.remove('on')});
  $('v-'+b.dataset.v).classList.add('on');
  if(b.dataset.v==='board' && !dir){ $('gate').hidden=false; $('v-board').classList.remove('on'); } /* unconnected: gate only, empty panels would mislead */
  else $('gate').hidden=true;
  if(b.dataset.v==='scrub') scrubWho();
};});

/* @anchor: panel-help, the ? buttons (P-47: help lives where the confusion happens) */
document.querySelectorAll('.ph').forEach(function(b){ b.setAttribute('aria-expanded','false');
  b.onclick=function(){ var t=$(b.dataset.for); var on=!t.classList.contains('on');
    t.classList.toggle('on',on); b.setAttribute('aria-expanded',on); };});

/* @anchor: checkups, copy a plain request to paste into chat; the dashboard has no network, the chat runs it, output lands in the inbox */
document.querySelectorAll('[data-msg]').forEach(function(b){
  b.onclick=function(){
    var box=$('msgOut');
    var typed=(box.value||'').replace(/\s+$/,'');
    var phrase=b.getAttribute('data-msg');
    if(!typed) box.value=phrase;
    else if(typed.slice(-phrase.length)!==phrase) box.value=typed+'\n\n'+phrase;
    box.focus();
    if(box.setSelectionRange) box.setSelectionRange(box.value.length, box.value.length);
  };
});
$('msgCopy').onclick=function(){
  var text=($('msgOut').value||'').trim();
  if(!text){ toast('Write something first, or insert one of the three.'); return; }
  copyText(text,COPY_TOAST);
};
document.querySelectorAll('[data-chk]').forEach(function(b){
  b.onclick=function(){ copyText(b.getAttribute('data-chk'),COPY_TOAST); };
});

/* @anchor: connect, the guided first step */
if(!window.showDirectoryPicker){
  $('connectBtn').disabled=true;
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
===== END package/dashboard.html (3/5) =====

===== END PART 16 =====
Next part: advolog-part-17.md
