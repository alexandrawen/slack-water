/* Slack Water: turns the plain-text story into pages. Shared by the site and the epub builder. */
(function(root){
function parse(text){
 const N={};let n=null;
 for(let ln of text.split('\n')){ln=ln.trim();if(!ln)continue;let m;
  if(m=ln.match(/^#(\w+)\s*(.*)$/)){n={id:m[1],title:m[2],set:[],items:[]};N[n.id]=n;continue}
  if(!n)continue;
  if(ln[0]==='@'){const[,k,v]=ln.match(/^@(\w+)\s+(.*)$/);if(k==='set')n.set.push(v);else n[k]=k==='who'||k==='art'||k==='at'?v:+v;continue}
  if(ln[0]==='*'&&/^\*(\[|\s)/.test(ln)){let s=ln.slice(1),c=null,fx='';if(m=s.match(/^\[([^\]]+)\]\s*(.*)$/)){c=m[1];s=m[2]}s=s.trim();
   if((m=s.lastIndexOf(' || '))>0){fx=s.slice(m+4);s=s.slice(0,m)}
   let o={t:'choice',c,fx};
   if((m=s.indexOf(' >> '))>0){o.txt=s.slice(0,m);o.reply=s.slice(m+4);const r=o.reply.match(/^->\s*(\w+)$/);if(r){o.to=r[1];delete o.reply}}
   else{m=s.match(/^(.*?)\s*->\s*(\w+)\s*(?:\?\s*(.*))?$/);o.txt=m[1];o.to=m[2];if(m[3])o.c=(c?c+' & ':'')+m[3]}
   o.txt=o.txt.replace(/>>\s*$/,'').trim();n.items.push(o);continue}
  if(ln[0]==='~'){m=ln.match(/^~\s*(\S+)\s+(.*?)\s*->\s*(\w+)\s*\/\s*(\w+)\s*\/\s*(\w+)$/);n.items.push({t:'dice',by:m[1].split('+'),txt:m[2],to:[m[3],m[4],m[5]]});continue}
  if(ln[0]==='?'){m=ln.match(/^\?\s*(\w+)\s*\|\s*(.*)$/);n.items.push({t:'write',k:m[1],txt:m[2]});continue}
  if(ln[0]==='%'){m=ln.slice(1).split(/\s*\|\s*/);const a=m[0].split(/\s+/);n.items.push({t:a[0],k:a[1]||'',txt:m[1]||'',ph:(m[2]||'').replace(/^e\.g\.\s*/,''),opts:a[0]==='colour'?[]:undefined});continue}
  if(ln[0]==='='&&/^=\s/.test(ln)){const l=n.items[n.items.length-1];if(l&&l.t==='colour'){let t=ln.slice(1).trim(),fx='',i=t.lastIndexOf(' || ');if(i>0){fx=t.slice(i+4);t=t.slice(0,i)}i=t.indexOf(' >> ');l.opts.push({txt:t.slice(0,i),reply:t.slice(i+4),fx})}continue}
  if(ln.startsWith('->')){m=ln.match(/^->\s*([\w:]+)\s*(?::\s+(.*))?$/);n.items.push({t:'go',to:m[1],txt:m[2]||''});continue}
  if(ln==='REEFTEST'){n.items.push({t:'reeftest'});continue}
  let c=null;if(m=ln.match(/^\[([^\]]+)\]\s*(.*)$/)){c=m[1];ln=m[2]}
  n.items.push({t:'p',c,txt:ln})}
 return N}
/* find {...} groups with balanced braces and hand them to fn */
function braces(s,fn){let o='',i=0;while(i<s.length){if(s[i]!=='{'){o+=s[i++];continue}let d=1,j=i+1;while(j<s.length&&d){if(s[j]==='{')d++;if(s[j]==='}')d--;j++}o+=fn(s.slice(i+1,j-1));i=j}return o}
function splitTop(s,ch){let d=0;for(let i=0;i<s.length;i++){if(s[i]==='{')d++;else if(s[i]==='}')d--;else if(s[i]===ch&&!d)return[s.slice(0,i),s.slice(i+1)]}return[s,'']}
const md=s=>s.replace(/\*\*\*(.+?)\*\*\*/g,'<strong><em>$1</em></strong>').replace(/\*\*(.+?)\*\*/g,'<strong>$1</strong>').replace(/\*(.+?)\*/g,'<em>$1</em>');
const smart=s=>s.replace(/(^|[\s(\[{>\u2018])(\*{0,3})"/g,'$1$2\u201c').replace(/"/g,'\u201d').replace(/(^|[\s(\[{>\u201c])(\*{0,3})'/g,'$1$2\u2018').replace(/'/g,'\u2019').replace(/\.\.\./g,'\u2026');
root.SW={parse,braces,splitTop,md,smart};
})(typeof window!=='undefined'?window:globalThis);
