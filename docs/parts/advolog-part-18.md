Part 18 of 25. Open this part when using the dashboard. This part continues part 17. Read from part 14 through this part as one file.
Files in this part: package/dashboard.html (5/5)

===== FILE package/dashboard.html (5/5) =====
  if(!total){ var s=document.createElement('span'); s.textContent='No identifiers found. It can miss some, so read the text yourself.'; leg.appendChild(s); }
  $('scrubOut').querySelectorAll('mark').forEach(function(mk){ mk.onclick=function(){
    var r=scrubRanges[+mk.dataset.i]; r.on=!r.on; scrubRender(); };});
  $('scrubCopyBtn').hidden=false; $('scrubNote').hidden=false;
}
$('scrubBtn').onclick=function(){
  scrubText=$('scrubIn').value; if(!scrubText.trim()){ toast('Paste some text first.'); return; }
  scrubRanges=scrubDetect(scrubText,$('scrubNames').value); scrubRender();
};
$('scrubCopyBtn').onclick=function(){
  var out='', pos=0;
  scrubRanges.forEach(function(r){ out+=scrubText.slice(pos,r.s);
    out+= r.on? '['+SCRUB_LABELS[r.t]+']' : scrubText.slice(r.s,r.e); pos=r.e; });
  out+=scrubText.slice(pos);
  copyText(out,"Clean version copied. The original text didn't change.");
};

/* @anchor: redact, client-side visual redaction + rename; independent of folder access */
var cv=$('cv'), cx=cv.getContext('2d'), img=null, rects=[], drag=null, base=null;
$('cfile').onchange=function(){ var f=this.files[0]; if(!f) return;
  var u=URL.createObjectURL(f); img=new Image();
  img.onload=function(){ /* full resolution preserved in the canvas (and the exported PNG);
    the on-screen size is constrained by CSS (#cv{max-width:100%}) and pos() maps clicks back
    through the display ratio, so redactions stay pixel-accurate on documents of any size. */
    cv.width=img.width; cv.height=img.height;
    cx.drawImage(img,0,0,cv.width,cv.height); base=cx.getImageData(0,0,cv.width,cv.height);
    rects=[]; $('carea').hidden=false;
    $('rename').value='redacted-document-'+today()+'.png';
    URL.revokeObjectURL(u); };
  img.src=u; };
function pos(ev){ var r=cv.getBoundingClientRect(), p=ev.touches?ev.touches[0]:ev;
  return {x:(p.clientX-r.left)*cv.width/r.width, y:(p.clientY-r.top)*cv.height/r.height}; }
function redraw(){ if(!base) return; cx.putImageData(base,0,0); cx.fillStyle='#000';
  rects.forEach(function(r){ cx.fillRect(r.x,r.y,r.w,r.h); });
  if(drag){ cx.fillStyle='rgba(0,0,0,.55)'; cx.fillRect(drag.x,drag.y,drag.w,drag.h); } }
function down(ev){ if(!base) return; ev.preventDefault(); var p=pos(ev); drag={x:p.x,y:p.y,w:0,h:0}; }
function move(ev){ if(!drag) return; ev.preventDefault(); var p=pos(ev);
  drag.w=p.x-drag.x; drag.h=p.y-drag.y; redraw(); }
function up(){ if(!drag) return;
  var r={x:Math.min(drag.x,drag.x+drag.w), y:Math.min(drag.y,drag.y+drag.h), w:Math.abs(drag.w), h:Math.abs(drag.h)};
  if(r.w>4 && r.h>4) rects.push(r); drag=null; redraw(); }
cv.addEventListener('mousedown',down); cv.addEventListener('mousemove',move); window.addEventListener('mouseup',up);
cv.addEventListener('touchstart',down,{passive:false}); cv.addEventListener('touchmove',move,{passive:false}); cv.addEventListener('touchend',up);
$('undoBtn').onclick=function(){ rects.pop(); redraw(); };
$('dlBtn').onclick=function(){ if(!base) return;
  redraw(); /* burn: current canvas already has solid rects */
  var name=($('rename').value||'redacted.png').replace(/[\\/:*?"<>|]/g,'-');
  if(!/\.png$/i.test(name)) name+='.png';
  var a=document.createElement('a'); a.href=cv.toDataURL('image/png'); a.download=name; a.click();
  toast("Clean copy downloaded. The original didn't change. Upload the copy, not the original.");
};
</script>
</body>
</html>
===== END package/dashboard.html (5/5) =====

===== END PART 18 =====
Next part: advolog-part-19.md
