// Offline-first grade 9 science practice. Only the student's own browser stores answers.
(function science(){
'use strict'
const {tests,figures}=JSON.parse(document.getElementById('exercise-data').textContent)
const course={key:'vuontoan.khtn9.2026.v1',download:'40-de-HSG-KHTN-lop-9.html'}
// Save the pristine page before drawing a quiz. The downloaded HTML includes
// this script, KaTeX and the question bank, but no student's work or history.
const loader=document.currentScript
const offlinePage=loader.src?'<!doctype html>\n'+document.documentElement.outerHTML.replace(
 loader.outerHTML,()=>'<script>('+science.toString()+')()<\/script>'
):''
// Small garden illustrations. Each test keeps its own picture.
const colors=['ffe9e6','fff1ca','e7f4ff','f1e9ff','e2f7da','ffebf3','dff7f0','fff2d4','ffe9e4','f0f5d7','ffedd7','e6f8f8','eeeaff','e4f0ff','fae8f3','fcebdd','e1f3da','ffedf5','fff2d9','e5f4e3']
const path=(d,fill,extra='')=>`<path d="${d}" fill="${fill}" ${extra}/>`
const dot=(x,y,r,c)=>`<circle cx="${x}" cy="${y}" r="${r}" fill="${c}"/>`
const stem=path('M31 20Q30 10 35 6','none','stroke="#875131" stroke-width="4" stroke-linecap="round"')
const leaf=path('M32 17Q33 4 50 6 47 19 32 17','#43b761')
const leafyCrown=path('M31 20Q12 0 24 2 32 2 33 13 40-2 47 5L41 15Q60 5 49 20L31 24 13 19Q4 8 23 14Z','#4cb653')
const shine=path('M15 31Q16 24 22 23','none','stroke="#fff" opacity=".68" stroke-width="4.6" stroke-linecap="round"')
const round=(c)=>dot(32,36,23,c)+shine+stem+leaf
const cheeks=(x=32,y=37,s=1)=>`<g transform="translate(${x} ${y}) scale(${s})">${dot(-9,0,2.25,'#422f30')+dot(9,0,2.25,'#422f30')+path('M-3 2Q0 7 3 2','none','stroke="#422f30" stroke-width="2" stroke-linecap="round"')}</g>`
const berry=(x,y,r,c)=>dot(x,y,r,c)+dot(x-r*.34,y-r*.38,r*.23,'#ffffff8c')
const cards=[
 path('M32 17C5 4 2 39 18 55Q24 61 32 57 47 64 54 41C63 14 46 10 32 17','#f4514c')+stem+leaf+shine+cheeks(),
 round('#ffab26')+cheeks(),
 path('M33 58Q26 58 11 34C-6 4 66 3 54 33Q41 58 33 58','#ff5267')+leafyCrown+[[17,28],[28,26],[39,26],[48,29],[25,44],[35,49],[42,42]].map(([x,y])=>dot(x,y,1.7,'#ffdd80')).join('')+cheeks(32,34,.86),
 [[33,50],[23,39],[42,39],[13,26],[32,25],[51,26]].map(([x,y],i)=>berry(x,y,10.4,i%2?'#9866d9':'#8251c8')).join('')+stem+leaf+cheeks(32,32,.85),
 path('M31 11Q21 12 20 24C-10 58 46 69 53 48 58 35 42 27 43 21Q41 10 31 11','#97cd3c')+stem+leaf+cheeks(32,40),
 path('M16 44Q32 36 33 10 44 18 48 42','none','stroke="#438c38" stroke-width="3.5"')+leaf+berry(18,43,14,'#e53756')+berry(46,43,14,'#fb5260')+cheeks(18,44,.53)+cheeks(46,44,.53),
 path('M3 22H61Q60 54 32 54T3 22','#2dab70')+path('M7 22H57Q55 49 32 49T7 22','#fff2be')+path('M9 22H55Q53 46 32 46T9 22','#ff5b60')+cheeks(32,32,.9)+[15,24,32,41,49].map(x=>dot(x,26,1.2,'#663431')).join(''),
 leafyCrown+path('M32 17C8 16 6 60 32 60S56 16 32 17','#ffbd2c')+path('M15 35L33 19M16 48L45 24M26 57L48 36M16 32L40 56M24 23L48 47M33 19L48 34','none','stroke="#e8911f" stroke-width="2"')+cheeks(32,36),
 path('M32 59C-8 42 7 3 32 17 56 2 74 44 32 59','#ff8b87')+path('M30 15Q42 22 38 31 38 22 27 18','#ed6259')+shine+leaf+cheeks(),
 path('M6 50C4 46 10 43 10 35Q12 14 42 15 57 5 57 23 51 51 25 51 10 60 6 50','#ffcf28')+leaf+shine+cheeks(32,34),
 leafyCrown+path('M12 24C11 12 52 13 52 24 51 36 35 62 31 61Q23 59 12 24','#ff8824')+path('M16 28h8M38 41h6M24 47h6','none','stroke="#e15b1a" stroke-width="3" stroke-linecap="round"')+cheeks(32,32,.8),
 dot(32,35,24,'#ee4a31')+shine+leafyCrown+cheeks(),
 path('M48 14C24 9 41 27 14 34-7 41 8 70 38 53Q58 42 48 14','#7953be')+path('M41 15L49 3 53 5 48 15 58 25 45 22 36 31 36 21 26 18Z','#42ae5b')+cheeks(30,41,.9),
 berry(22,33,18,'#5774da')+berry(42,39,17,'#4c63bb')+leaf+cheeks(21,34,.65)+cheeks(42,40,.65),
 path('M34 56C37 39 11 30 7 46Q3 64 34 56M31 56C28 37 59 33 57 47Q57 61 31 56','#55b98d')+path('M32 39Q4 23 16 8L25 16 32 5 40 16 49 9Q58 26 32 39','#f679a5')+cheeks(32,23,.75),
 path('M24 25H40L45 50C49 62 14 62 18 50Z','#ffd397')+path('M11 36C-4 36 10 5 32 5S70 36 53 36Z','#ef5b43')+dot(18,25,5,'#fff5df')+dot(34,15,6,'#fff5df')+dot(48,26,4,'#fff5df')+cheeks(32,44,.72),
 path('M32 4C18 4 10 33 10 40 10 66 54 66 54 40Q48 3 32 4','#42975e')+path('M32 9C22 10 15 34 15 40 15 60 49 60 49 40Q43 9 32 9','#d3e568')+dot(32,41,10,'#aa5b30')+cheeks(32,24,.8),
 path('M32 61Q31 55 38 51C67 33 43 6 24 17Q0 29 25 51Z','#f0798e')+path('M18 45Q31 48 46 44L33 61 25 53Z','#fff9ec')+leafyCrown+cheeks(32,32),
 stem+dot(22,35,18,'#f39223')+dot(42,35,18,'#f39223')+path('M32 14C12 11 12 58 32 56 52 58 52 11 32 14','#ffb32d')+leaf+cheeks(),
 path('M32 5C14 5 9 53 32 55S50 5 32 5','#ffcb36')+path('M19 17H44M17 28H47M19 39H45M27 8V45M37 8V45','none','stroke="#eba32a" stroke-width="2"')+path('M32 60Q6 54 9 24L32 50 55 24Q57 56 32 60','#44b45e')+cheeks(32,23,.9)
]
function picture(i, cls='fruit'){return `<svg viewBox="0 0 64 64" class="${cls}" aria-hidden="true">${cards[i]}</svg>`}
const iconSet={
 book:'M12 6C9 4 6 3 2 4v15q6-1 10 2 4-3 10-2V4q-6-1-10 2v15',
 grid:'M3 3h7v7H3zM14 3h7v7h-7zM3 14h7v7H3zM14 14h7v7h-7z',
 award:'M7 14 5 22l7-3 7 3-2-8M19 9a7 7 0 1 1-14 0 7 7 0 0 1 14 0Z',
 help:'M22 12a10 10 0 1 1-20 0 10 10 0 1 1 20 0M9 9a3 3 0 1 1 4.5 2.6q-1.5.8-1.5 2M12 17h.01',
 check:'m4 13 5 5L20 6', close:'M6 6l12 12M6 18 18 6', reset:'M3 4v6h6M3 10a9 9 0 1 1 2 8',
 download:'M12 3v12m-5-5 5 5 5-5M4 16v5h16v-5',
 flag:'M5 22V4C9-2 15 8 20 3v11c-5 5-11-5-15 1',
 clock:'M22 12a10 10 0 1 1-20 0 10 10 0 1 1 20 0M12 6v6l4 2',
 list:'M8 6h12M8 12h12M8 18h12M3 6h.4M3 12h.4M3 18h.4',
 star:'M12 2l3 6.6 7 .9-5 5 1.2 7-6.2-3.4-6.2 3.4 1.2-7-5-5 7-.9Z',
 play:'M7 4.8q0-2 2-1l12 7.2q1.5 1 0 2l-12 7.2q-2 1-2-1Z',
 sheet:'M5 3h14v18H5z M9 9h6M9 14h6',pen:'m4 16-1 5 5-1 13-13-4-4zM14 6l4 4',
}
function icon(name){return `<svg class="icon" viewBox="0 0 24 24" stroke="currentColor" stroke-width="2" fill="${name==='play'?'currentColor':'none'}" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="${iconSet[name]}"/></svg>`}
// Đề bổ sung có biểu tượng riêng.
colors.push('ffebd1','e2f4ff','ffeaf4','ffe9e4','e8ecff','f4eaff','fbf0d5','e2f2f0','e8f7dd','d9f3ff','feead7','eae7ff','fff6ca','ffe9e5','ffe0ef','d9f6eb','f0eaff','daeffe','fce4f3','dff1e8')
const ellipse=(x,y,rx,ry,fill)=>`<ellipse cx="${x}" cy="${y}" rx="${rx}" ry="${ry}" fill="${fill}"/>`
const twins=(x,y,r,color)=>dot(x,y,r,color)+dot(64-x,y,r,color)
const face=(color,ear,other='')=>ear+ellipse(32,36,25,21,color)+other+twins(17,40,3.7,'#f7928b')+cheeks(32,34,1.12)
const wings=(color1,color2)=>[0,1].map(t=>`<g transform="${t?'translate(64) scale(-1 1)':''}">`+path('M34 37C-5 -19 -4 37 22 41Z',color1)+path('M32 33C-1 36 11 70 28 48Z',color2)+dot(15,25,5,'#ffffff98')+'</g>').join('')
const dark='#36445e',white='#fffdfa'
const beak=path('M26 36L32 33 38 36 32 42Z','#ff9f27')
const eyes=twins(22,32,3,'#352d30')+twins(21,31,1,white)
const antenna=path('M22 12Q31 14 32 24Q33 14 42 12','none','stroke="#524043" stroke-width="3.5" stroke-linecap="round"')
const stripes=path('M11 30Q16 34 21 30M43 30Q49 34 53 30M12 38Q15 42 19 38M45 38Q51 42 53 38','none','stroke="#bf5b30" stroke-width="3" stroke-linecap="round"')
const triangleEars=path('M9 33Q7 4 13 7L32 20 51 7Q57 4 55 33','#ffa33c')
cards.push(
 face('#d58a54',twins(14,18,11,'#b76a36')+twins(14,18,6,'#f6bd81'),ellipse(32,41,11,10,'#ffe5b8')),
 antenna+twins(15,25,11,'#fff')+ellipse(32,36,18,20,'#ffbe19')+path('M16 37Q32 44 48 37L46 44Q32 50 18 44M21 50Q32 54 43 50L38 55 32 59 26 55','#664134')+cheeks(32,28,.87),
 face(white,ellipse(20,17,8,16,white)+ellipse(44,17,8,16,white)+ellipse(20,16,4,11,'#ffa6a3')+ellipse(44,16,4,11,'#ffa6a3')),
 antenna+ellipse(32,39,24,21,'#ee5254')+path('M30 35H34V60H30',dark)+twins(17,43,4,dark)+twins(21,53,3,dark)+ellipse(32,24,15,12,dark)+twins(26,24,2.5,white),
 face('#ffa33c',triangleEars,ellipse(32,46,15,10,'#ffdea9')+stripes),
 wings('#a984f3','#f576a7')+antenna+ellipse(32,37,6,16,'#743c99')+dot(32,26,11,'#ffc343')+cheeks(32,26,.6),
 face('#ffcf90','',ellipse(11,28,8,16,'#a8582d')+ellipse(53,28,8,16,'#a8582d')+ellipse(32,42,9,7,white)),
 twins(13,18,11,dark)+ellipse(32,36,25,22,white)+twins(21,33,8,dark)+twins(22,32,3,white)+twins(22,33,1.7,dark)+ellipse(32,41,3.8,2.6,dark),
 path('M11 41L2 31 13 27 6 15 21 16 25 6 36 12 47 3 48 23Z','#13826a')+path('M12 46Q4 11 38 13L47 17Q63 20 58 39L46 44 56 48Q46 62 19 54Z','#69c661')+dot(31,26,3,dark)+dot(48,30,2,dark)+dot(54,30,2,dark)+ellipse(24,36,5,3,'#f08d70'),
 dot(32,33,22,'#4eaeec')+path('M20 18Q6 8 19 9L26 14Q23-1 32 9L35 15','#4eaeec')+ellipse(32,45,15,10,white)+eyes+beak,
 ['#f5655b','#ffac2a','#fbe45c','#6ac685','#7296eb'].map((c,j)=>path(`M${6+4*j} 41a${26-4*j} ${26-4*j} 0 0 1 ${52-8*j} 0`,'none',`stroke="${c}" stroke-width="4.2"`)).join('')+twins(13,43,10,white)+twins(5,46,5,white)+twins(19,47,6,white),
 path('M32 3L41 22 62 25 46 40 50 60 32 50 14 60 18 40 2 25 23 22Z','#ffbf21')+cheeks(32,32),
 Array.from({length:12},(_,i)=>`<path d="M32 4v5" stroke="#ffa42a" stroke-width="4.5" stroke-linecap="round" transform="rotate(${30*i} 32 32)"/>`).join('')+dot(32,32,19,'#ffcc2d')+cheeks(32,30),
 path('M6 27Q-2 4 32 10 64 4 58 27 54 42 32 58 10 42 6 27','#f97669')+twins(19,23,5,'#ffa89b')+cheeks(32,33),
 path('M9 33L6 8 24 16H39L57 8 54 33Q54 57 32 57T9 33','#b17855')+ellipse(32,45,15,10,'#fdce8d')+twins(21,30,12,white)+eyes+beak,
 face('#62c65d',twins(17,22,12,'#62c65d'),ellipse(32,44,21,12,'#d2ee89')),
 face('#aa9ee1',twins(11,21,11,'#a393e1')+twins(11,21,7,'#ffb4bb'),ellipse(32,42,12,9,white)),
 ellipse(32,35,23,26,dark)+path('M14 37Q13 12 32 26 51 12 50 37 50 54 32 54T14 37',white)+eyes+beak+twins(21,58,5,'#ffad46'),
 twins(14,17,10,'#ef7b8b')+ellipse(32,35,25,22,'#ff9db1')+eyes+ellipse(32,43,11,7,'#ed697d')+twins(28,43,2,'#9c3a55'),
 twins(12,23,12,'#7e95a6')+twins(12,23,8,white)+ellipse(32,35,22,21,'#9ab2bf')+eyes+ellipse(32,40,6,8,dark)+twins(17,39,3,'#ffaaa4')
)
// Formulas in the fixed exercise bank are delimited by \( ... \).
// Student text stays plain text except for explicitly delimited formulas.
const mathCache=new Map()
const studentCommands=new Set(('frac dfrac tfrac sqrt cdot times div pm mp rho lambda mu eta omega Omega Phi sigma tau nu epsilon le leq ge geq ne neq approx sim cong simeq backsim equiv in notin subset cup cap emptyset parallel perp angle triangle Delta widehat hat overline vec alpha beta gamma theta pi circ degree infty cot arcsin arccos arctan infty sin cos tan log sum prod dots ldots cdots right left big Big mid vert lvert rvert lbrace rbrace to rightarrow Rightarrow Leftrightarrow implies iff therefore because quad qquad mathrm text displaystyle').split(' '))
function mathHTML(source,user=false){
 const tex=source.trim()
 if(!user && mathCache.has(tex))return mathCache.get(tex)
 if(user){
  if(!tex||tex.length>500)return null
  for(const match of tex.matchAll(/\\([a-zA-Z]+|.)/g)){
   if(!studentCommands.has(match[1])&&!['%','{','}',',',';',':','!',' ','|','$','_','#'].includes(match[1]))return null
  }
 }
 try{
  const math=window.katex.renderToString(tex,{
   displayMode:false,output:'htmlAndMathml',trust:false,throwOnError:true,
   strict:'error',maxExpand:150,maxSize:6
  })
  const shorter=tex.replace(/\\(?:displaystyle|left|right|mathrm|cdot|widehat|frac|triangle|le|ge|ne)|[ {}^]/g,'').length<=18
  const html='<span class="tex'+(shorter?' together':'')+'">'+math+'</span>'
  if(!user){
   if(mathCache.size>=450)mathCache.delete(mathCache.keys().next().value)
   mathCache.set(tex,html)
  }
  return html
 }catch{return null}
}
function fmt(value,large=false){
 let html='',end=0
 for(const part of value.matchAll(/\\\((.+?)\\\)/g)){
  const tex=part[1]
  html+=escapeText(value.slice(end,part.index))
  let rendered=mathHTML(large||tex.includes('\\frac')?'\\displaystyle '+tex:tex)??escapeText(tex)
  end=part.index+part[0].length
  // Keep punctuation on the same line as the preceding short expression.
  if(rendered.startsWith('<span class="tex together">')&&/[.,?!]/.test(value[end]||'')){
   rendered=rendered.slice(0,-7)+value[end++]+'</span>'
  }
  html+=rendered
 }
 return html+escapeText(value.slice(end))
}
function studentText(value){
 const marked=/\\\((.+?)\\\)|\\\[(.+?)\\\]|\$\$(.+?)\$\$|\$([^$\n]+?)\$/g
 let html='',end=0,invalid=false,count=0
 for(const part of value.matchAll(marked)){
  const tex=part[1]||part[2]||part[3]||part[4]
  const result=++count<=60?mathHTML('\\displaystyle '+tex,true):null
  html+=escapeText(value.slice(end,part.index))
  html+=result??('<span class="bad-tex">'+escapeText(part[0])+'</span>')
  if(result===null)invalid=true
  end=part.index+part[0].length
 }
 return {html:html+escapeText(value.slice(end)),hasMath:count>0,invalid}
}
const templates=[
 ['Phân số','\\frac{a}{b}','a'],
 ['Căn bậc hai','\\sqrt{x}','x'],
 ['Lũy thừa','x^{2}','x'],
 ['Góc','\\widehat{ABC}','ABC']
]
function mathTools(){
 return `<div id="math-tools" hidden>
 <p>Chọn mẫu rồi thay các chữ bằng số hoặc biểu thức của em. Em cũng có thể gõ LaTeX giữa hai dấu <code>$</code>.</p>
 <div>${templates.map(([name,tex],i)=>`<button data-act="template" data-i="${i}" aria-label="Chèn mẫu ${name}">${mathHTML('\\displaystyle '+tex)}<span>${name}</span></button>`).join('')}</div></div>`
}
function previewWork(){
 const preview=$('#math-preview'),el=$('#work')
 if(!preview||!el)return
 const output=studentText(el.value)
 preview.hidden=!output.hasMath
 preview.innerHTML=preview.hidden?'':`<b>Xem trước</b><div class="own">${output.html}</div>${output.invalid?'<p>Kiểm tra lại cú pháp ở phần tô màu. Nếu chưa hiển thị được công thức, bài nộp vẫn giữ nguyên nội dung em gõ.</p>':''}`
}
function insertTemplate(i){
 const el=$('#work'),[name,tex,slot]=templates[i],start=el.selectionStart,end=el.selectionEnd
 const selected=el.value.slice(start,end)
 const inside=(el.value.slice(0,start).match(/\$/g)||[]).length%2===1&&el.value.slice(end).includes('$')
 const border=inside?'':'$'
 const pos=tex.lastIndexOf(slot)
 const val=border+tex.slice(0,pos)+(selected||slot)+tex.slice(pos+slot.length)+border
 if(el.value.length-end+start+val.length>el.maxLength)return
 el.setRangeText(val,start,end,'end')
 const cursor=start+pos+border.length
 if(!selected)el.setSelectionRange(cursor,cursor+slot.length)
 el.focus({preventScroll:true})
 respond(el.value)
}


const $=s=>document.querySelector(s),app=$('#app'),popup=$('#popup')
const escapeText=s=>String(s).replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('>','&gt;').replaceAll('"','&quot;')
const btn=(act,label,main=false,more='')=>`<button class="btn${main?' primary':''}" data-act="${act}" ${more}>${label}</button>`

const symbols=['×','÷','≈','²','³','√','°','Δ','ρ','Ω','λ','→','≥','≤']
function written(d,k){
 return `<div class="writing">
 <div class="between"><label for="work">Bài làm của em</label><label class="onpaper"><input id="paper" type="checkbox" ${d.paper[k]?'checked':''}>Đã làm trên giấy</label></div>
 <div class="insert" role="group" aria-label="Chèn ký hiệu toán học">${symbols.map((s,j)=>`<button data-act="symbol" data-i="${j}" aria-label="Chèn ${s}">${s}</button>`).join('')}<button class="open-math" data-act="math-tools" aria-controls="math-tools" aria-expanded="false" title="Chèn công thức LaTeX">LaTeX</button></div>
 ${mathTools()}
 <textarea id="work" maxlength="6000" spellcheck="false" rows="5" placeholder="Trình bày lần lượt các ý hoặc đánh dấu nếu em làm trên giấy." aria-describedby="explain"></textarea>
 <div id="math-preview" hidden></div>
 <p id="explain">Tự đối chiếu với lời giải sau khi nộp. Phần này không được chấm tự động.</p></div>`
}
function insertSymbol(s){
 const el=$('#work')
 if(el.value.length-el.selectionEnd+el.selectionStart+s.length>el.maxLength)return
 el.setRangeText(s,el.selectionStart,el.selectionEnd,'end')
 el.focus({preventScroll:true});respond(el.value)
}

const max=[2.5,4,4,3.5],partMarks=[[.5,1,1],[1,1,1,1],[1,1,1,1],[1,1,1.5]]
const fields=['Kĩ năng','Hóa học','Sinh học','Vật lý'],first=[0,4,14,24,28],letters='ABCD'
const number=i=>String(i+1).padStart(2,'0'),title=i=>'Đề '+number(i)
const group=k=>k<4?0:k<14?1:k<24?2:3
const fmtN=v=>String(v).replace('.',',')
const get=(i,k)=>k<24?tests[i].mc[k]:tests[i].written[k-24]
const art=i=>`<span class="art" style="background:#${colors[i]}">${picture(i)}</span>`
const make=()=>({drafts:{},history:[]})
let state=make(),current=null,start=0,view='',reviewed,tab=0,search='',canStore=true
const valid=(i,d)=>Number.isInteger(i)&&tests[i]&&Array.isArray(d?.answers)&&d.answers.length===28&&d.answers.every((x,k)=>typeof x==='string'&&(k>=24||/^[0-3]?$/.test(x)))&&Array.isArray(d.paper)&&Array.isArray(d.marks)&&d.marks.length===4&&d.marks.every((v,j)=>v===null||Number.isFinite(v)&&v>=0&&v<=max[j])&&Number.isInteger(d.k)&&d.k>=0&&d.k<28&&Number.isFinite(d.time)&&Number.isFinite(d.ms)
function restore(){
 try{
  const s=JSON.parse(localStorage.getItem(course.key))
  if(!s)return
  const drafts=Object.fromEntries(Object.entries(s.drafts||{}).filter(([i,d])=>valid(+i,d)))
  state={drafts,history:(s.history||[]).filter(r=>valid(r.i,r))}
 }catch{canStore=false}
}
function save(){
 try{localStorage.setItem(course.key,JSON.stringify(state));canStore=true}catch{canStore=false}
 $('#storageNote').textContent=canStore?'Bài làm được lưu riêng trên trình duyệt này.':'Trình duyệt không lưu được. Giữ trang mở để tiếp tục làm bài.'
 $('#notice').className=canStore?'':'message'
 $('#notice').textContent=canStore?'':'Chưa lưu được vào thiết bị. Hãy giữ trang này mở.'
}
function tick(){
 if(view!=='quiz'||!start)return
 const d=state.drafts[current]
 if(!d)return
 const now=Date.now();d.ms+=Math.max(0,now-start);start=now
 const left=Math.ceil((9000000-d.ms)/1000)
 if($('#clock'))$('#clock').textContent=left>0?Math.floor(left/60)+':'+String(left%60).padStart(2,'0'):'Hết 150 phút'
}
function pause(){
 if(view==='quiz'&&start){tick();start=0;save()}
}
const done=(d,k)=>!!(d.answers[k].trim()||k>=24&&d.paper[k])
const count=(d,j)=>d.answers.slice(first[j],first[j+1]).filter((_,z)=>done(d,z+first[j])).length
const recent=i=>state.history.find(r=>r.i===i)
const right=(r,k)=>r.answers[k]===String(get(r.i,k).correct)
const score=r=>tests[r.i].mc.filter((_,j)=>right(r,j)).length/4
const total=r=>r.marks.includes(null)?null:score(r)+r.marks.reduce((s,v)=>s+v,0)
const result=r=>total(r)===null?'TN '+fmtN(score(r))+'/6':fmtN(total(r))+'/20'
const stamp=r=>new Date(r.time).toLocaleString('vi-VN',{hour:'2-digit',minute:'2-digit',day:'2-digit',month:'2-digit',year:'numeric'})
function go(page,content,focus=true){
 if(popup.open)popup.close()
 view=page
 app.innerHTML=content
 const h=['history','review'].includes(page)
 for(const name of ['home','history']){
  const a=$('#nav-'+name),active=h===(name==='history')
  a.classList.toggle('active',active)
  if(active)a.setAttribute('aria-current','page')
  else a.removeAttribute('aria-current')
 }
 if(focus){
  window.scrollTo(0,0)
  const head=app.querySelector('h1')
  if(head){head.tabIndex=-1;head.focus({preventScroll:true})}
 }
}
function modal(label,body,actions=btn('close','Đã hiểu',true),wide=false){
 popup.classList.toggle('zoom',wide)
 popup.innerHTML=`<h2 id="modal-title">${label}</h2>${body}<div class="modal-actions">${actions}</div>`
 if(!popup.open)popup.showModal()
 popup.scrollTop=0
}
function help(){
 modal('Cách làm bài',`<p>Đây là đề luyện tự biên soạn theo ba trang mẫu của Nghệ An, năm học 2025–2026, Bảng A, nội dung 1. Hai bài đầu của Đề 01 phỏng theo ảnh bạn đọc cung cấp. Trang 4 không có trong mẫu, nên số bài và thang điểm dưới đây là phương án luyện tập.</p>
 <p><b>150 phút · 20 điểm.</b> Chọn một đáp án cho mỗi câu. Bốn câu kĩ năng, 10 câu Hóa và 10 câu Sinh được chấm tự động, mỗi câu 0,25 điểm.</p>
 <p>Bốn bài Vật lý có 14 điểm. Hãy gõ lời giải hoặc làm trên giấy. Sau khi nộp, đối chiếu từng ý và nhập điểm cho 4 bài nếu muốn tính tổng. Chấp nhận cách giải đúng khác.</p>
 <p>Chạm vào hình để phóng to. Đồng hồ tạm dừng khi về bộ đề hoặc thoát trang. Hết giờ em vẫn có thể hoàn thành bài. Kết quả được lưu riêng trên trình duyệt này.</p>`)
}
function routeHash(v=''){
 try{history.replaceState(null,'',location.pathname+location.search+v)}catch{}
}
const norm=v=>v.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g,'').replaceAll('đ','d').trim()
function deck(){
 const ids=tests.map((_,i)=>i).filter(i=>tab===0||tab===1&&state.drafts[i]||tab===2&&recent(i)).filter(i=>norm([title(i),...tests[i].written.map(x=>x.title)].join(' ')).includes(norm(search)))
 $('.deck').innerHTML=ids.map(i=>{
  const d=state.drafts[i],r=recent(i),w=tests[i].written
  return `<a class="test sci-test" href="#de-${number(i)}" data-act="test" data-i="${i}">
   <div class="sci-row">${art(i)}<strong>${title(i)}</strong><span class="go ${d?'resume':r?'completed':''}">${icon(d?'play':r?'check':'play')}</span></div>
   <div class="sci-themes">${w.map(x=>'<span>'+x.title+'</span>').join('')}</div>
   <small class="${d?'draft-text':r?'score-text':''}">${d?'Làm tiếp · '+d.answers.filter((_,j)=>done(d,j)).length+'/28':r?'Đã làm · '+result(r):'Chưa làm'}</small></a>`
 }).join('')||'<p class="no-deck">Không có đề nào phù hợp. Thử đổi bộ lọc hoặc từ khóa.</p>'
 app.querySelectorAll('[data-act=tab]').forEach((b,j)=>b.setAttribute('aria-pressed',String(tab===j)))
}
function home(focus=true){
 pause();routeHash()
 const paused=Object.keys(state.drafts).map(Number).sort((a,b)=>state.drafts[b].time-state.drafts[a].time)[0]
 const next=tests.findIndex((_,i)=>!recent(i)),i=paused??(next>=0?next:0)
 go('home',`<section class="lab-hero">
 <div><div class="lab-tag">LỚP 9 · HỌC SINH GIỎI CẤP TỈNH</div>
 <h1>Khoa học tự nhiên</h1><p>40 đề luyện thi &nbsp;·&nbsp; 150 phút &nbsp;·&nbsp; 20 điểm</p>
 ${btn('test',icon('play')+(paused!=null?'Làm tiếp ':'Bắt đầu ')+title(i),true,'data-i="'+i+'"')}
 </div>${$('#landscape').innerHTML}</section>
 <div class="lab-note"><span><b>24 câu trắc nghiệm</b> · Kĩ năng, Hóa, Sinh</span> <span><b>4 bài tự luận</b> · Vật lý</span> <button data-act="help">Xem cấu trúc đề</button></div>
 <div class="toolbar"><div><h2>Bộ đề luyện thi</h2><p class="progress-note">Đã làm ${new Set(state.history.map(r=>r.i)).size}/40 đề</p></div>
 <input type="search" id="find" placeholder="Tìm đề, chủ đề Vật lý…" aria-label="Tìm đề theo tên bài Vật lý" value="${escapeText(search)}">
 <div class="tabs">${['Tất cả','Đang làm','Đã nộp'].map((v,j)=>`<button data-act="tab" data-i="${j}">${v}</button>`).join('')}</div></div>
 <div class="deck"></div>
 <details class="specialties sources"><summary>Về bộ đề và tài liệu đối chiếu</summary><p>Đề tự biên soạn, tham khảo mẫu thi học sinh giỏi lớp 9 Nghệ An năm 2025–2026, mã 6006. Thang điểm thực hành và bố cục tự luận do người soạn đề xuất vì mẫu chỉ có 3 trang đầu. Một số dạng bài được luyện lại với dữ kiện khác.</p>
 <p>Kiến thức THCS, trọng tâm Khoa học tự nhiên lớp 9. Đối chiếu chủ đề theo mục lục <a href="https://vietjack.com/khoa-hoc-tu-nhien-9-kn/index.jsp" target="_blank" rel="noopener">Kết nối tri thức</a> và <a href="https://vietjack.com/khoa-hoc-tu-nhien-9-ct/index.jsp" target="_blank" rel="noopener">Chân trời sáng tạo</a>.</p></details>`,focus)
 deck()
}


function figure(id,desc){
 if(id==null)return ''
 const body=figures[id]
 if(body.startsWith('<table'))return `<div class="lab-table">${body}</div>`
 return `<button type="button" class="diagram" data-act="zoom" data-i="${id}" aria-label="Phóng to hình · ${escapeText(desc)}">${body}<span>⊕ Phóng to</span></button>`
}
function questionBody(q,j,answer=false){
 const title=j<24?'Câu '+(j+1):'Bài '+(j-23)+' · '+q.title
 const text=`<h2>${j<24?'':title+' · '+fmtN(max[j-24])+' điểm'}</h2><p class="prompt">${fmt(q.p)}</p>${figure(q.fig,q.title||q.p)}`
 if(j<24){
  const full=q.options.some(x=>x.length>42)
  return text+`<div class="choices long ${full?'full':''}">${q.options.map((v,n)=>`<button class="choice" data-act="answer" data-i="${n}" ${answer?'disabled':''}><span class="letter">${letters[n]}</span><span>${fmt(v)}</span></button>`).join('')}</div>`
 }
 return text+'<div class="subparts">'+q.parts.map((part,jj)=>`<div><b>${'abcd'[jj]})</b><span>${fmt(part.p)} <small>(${fmtN(partMarks[j-24][jj])} đ)</small></span></div>`).join('')+'</div>'
}
const assumption='Lấy g = 10 m/s² nếu không ghi khác. Các hình sơ đồ chỉ mang tính minh họa. Đọc số liệu trên đồ thị, thước và bình chia độ theo vạch ghi.'
function openTest(i){
 if(!tests[i])return
 pause();current=i
 state.drafts[i]??={answers:Array(28).fill(''),paper:Array(28).fill(false),marks:Array(4).fill(null),k:0,time:Date.now(),ms:0}
 state.drafts[i].time=Date.now()
 routeHash('#de-'+number(i));save();show(state.drafts[i].k)
}
function show(k){
 if(k<0||k>=28)return
 tick()
 const i=current,d=state.drafts[i],g=group(k),q=get(i,k)
 d.k=k;d.time=Date.now();save()
 go('quiz',`<div class="narrow"><div class="task-top">${art(i)}<div><h1>${title(i)} · KHTN 9</h1><p>${icon('clock')} <b id="clock">150:00</b> · 20 điểm</p></div>${btn('print','In đề') }${btn('submit','Nộp bài',true)}</div>
 <div class="sheet"><div class="qhead between"><span>${k<24?'I. Trắc nghiệm':'II. Tự luận Vật lý'}</span><span>${k<24?'Câu '+(k+1)+'/24 · 0,25 đ':'Bài '+(k-23)+'/4'}</span></div>
 <div class="partnav">${fields.map((s,j)=>`<button data-act="jump" data-i="${first[j]}" aria-pressed="${g===j}">${s}<small></small></button>`).join('')}</div>
 <div class="steps">${d.answers.map((_,n)=>group(n)!==g?'':`<button data-act="jump" data-i="${n}" ${k===n?'aria-current="step"':''}>${n<24?n+1:n-23}</button>`).join('')}</div>
 <section class="question">${k>=24?'<p class="guide9">'+assumption+'</p>':''}${questionBody(q,k)}${k>=24?written(d,k):''}</section>
 <div class="between move">${btn('jump','← Câu trước',false,'data-i="'+(k-1)+'" '+(!k?'disabled':''))}${k===27?btn('submit','Nộp bài',true):btn('jump',k===23?'Tự luận →':'Câu tiếp →',true,'data-i="'+(k+1)+'"')}</div>
 </div><div class="bottom-actions">${btn('home','Về bộ đề') }${btn('gap','Tìm câu còn trống')}</div></div>`)
 if(k>=24){$('#work').value=d.answers[k];$('#paper').checked=d.paper[k];previewWork()}
 start=Date.now();tick();sync()
}
function sync(){
 const d=state.drafts[current]
 app.querySelectorAll('.steps button').forEach(b=>b.classList.toggle('filled',done(d,+b.dataset.i)))
 app.querySelectorAll('.partnav button').forEach((b,j)=>{
  const n=count(d,j),full=first[j+1]-first[j]
  b.querySelector('small').textContent=n+'/'+full
  b.classList.toggle('done',n===full)
 })
 app.querySelectorAll('.choice').forEach((b,j)=>b.setAttribute('aria-pressed',String(d.answers[d.k]===String(j))))
}
function respond(value){
 const d=state.drafts[current]
 d.answers[d.k]=value
 if(d.k>=24){d.paper[d.k]=$('#paper').checked;previewWork()}
 d.time=Date.now();tick();save();sync()
}
function confirmSubmit(){
 const d=state.drafts[current],missing=d.answers.filter((_,j)=>!done(d,j)).length
 modal(missing?'Còn '+missing+' câu trống':'Nộp bài?',`<p>${title(current)} · Tổng thời gian làm bài ${Math.floor(d.ms/60000)} phút.</p>
 <ul class="summary">${fields.map((v,j)=>`<li>${v} <b>${count(d,j)}/${first[j+1]-first[j]}</b></li>`).join('')}</ul>
 <p>Trắc nghiệm được chấm trên 6 điểm. Em tự đối chiếu 4 bài Vật lý với lời giải để đánh giá 14 điểm còn lại.</p>`,
 btn(missing?'gap':'close',missing?'Làm tiếp':'Kiểm tra lại')+btn('finish',missing?'Vẫn nộp bài':'Nộp bài',true))
}
function finish(){
 pause()
 const r={...state.drafts[current],i:current,time:Date.now()}
 state.history.unshift(r);delete state.drafts[current];save();review(r)
}
function mcCard(r,j){
 const q=get(r.i,j),a=r.answers[j],yes=right(r,j)
 return `<article class="review-card"><span class="badge ${yes?'':'wrong'}">Câu ${j+1} · ${yes?'Đúng':a?'Chưa đúng':'Chưa làm'}</span>
 <h3>${fmt(q.p)}</h3>${figure(q.fig,q.p)}
 <div class="check-list">${q.options.map((v,k)=>`<p class="${k===q.correct?'right':String(k)===a?'miss':''}"><b>${letters[k]}.</b> ${fmt(v)}${String(k)===a?' · Em chọn':''}${k===q.correct?' ✓':''}</p>`).join('')}</div>
 <div class="feedback"><div><b>Đáp án ${letters[q.correct]}.</b> ${fmt(q.why)}</div></div></article>`
}
function writtenCard(r,j){
 const k=j+24,q=get(r.i,k)
 const marks=Array.from({length:4*max[j]+1},(_,i)=>`<option value="${i/4}" ${r.marks[j]===i/4?'selected':''}>${fmtN(i/4)}</option>`).join('')
 return `<article class="review-card written-card" id="bai${j+1}"><div class="task-top"><h2>Bài ${j+1} · ${q.title}</h2><b>${fmtN(max[j])} điểm</b></div>
 <p>${fmt(q.p)}</p>${figure(q.fig,q.title)}
 <details class="my-response" ${r.answers[k]?'open':''}><summary>Bài của em${r.paper[k]?' · Đã làm trên giấy':!r.answers[k]?' · Bỏ trống':''}</summary><div class="own">${studentText(r.answers[k]).html||(r.paper[k]?'Đối chiếu bài trên giấy.':'Chưa có nội dung.')}</div></details>
 ${q.solutionFig!=null?'<h3>Hình dựng lời giải</h3>'+figure(q.solutionFig,q.title):''}
 ${q.parts.map((p,n)=>`<div class="solution"><h4>${'abcd'[n]}) ${fmt(p.p)} <small>(${fmtN(partMarks[j][n])} đ)</small></h4>
 <p class="sci-idea"><b>Hướng suy luận</b> · ${fmt(p.idea)}</p>
 <ol>${p.steps.map(t=>'<li>'+fmt(t)+'</li>').join('')}</ol><div class="final-step">${fmt(p.result)}</div></div>`).join('')}
 ${q.tip?'<p class="sci-idea"><b>Lưu ý</b> · '+fmt(q.tip)+'</p>':''}
 <label class="self">Tự chấm bài ${j+1} <select data-mark="${j}" aria-label="Điểm bài ${j+1}"><option value="">Chưa chấm</option>${marks}</select> / ${fmtN(max[j])}</label></article>`
}
function updateTotal(){
 const r=reviewed,ungraded=r.marks.filter(v=>v===null).length
 $('#summary-score').textContent=ungraded?'Đã tự chấm '+(4-ungraded)+'/4 bài Vật lý':'Tự luận '+fmtN(total(r)-score(r))+'/14 · Tổng '+fmtN(total(r))+'/20'
 $('#self-total').textContent=ungraded?'Còn '+ungraded+' bài tự luận chưa tự chấm.':'Tổng điểm sau tự chấm · '+fmtN(total(r))+'/20'
}
function review(r){
 pause();routeHash();reviewed=r
 go('review',`<div class="narrow"><div class="task-top">${art(r.i)}<div><h1>${title(r.i)} · Kết quả</h1><p>${stamp(r)}</p></div>${btn('retry',state.drafts[r.i]?'Làm tiếp':'Làm lại')}</div>
 <div class="result-box"><b>Trắc nghiệm · ${score(r)*4}/24 câu đúng</b><h2>${fmtN(score(r))} / 6 điểm</h2><p id="summary-score" aria-live="polite"></p>
 <div class="breakdown">${fields.slice(0,3).map((x,j)=>`<span>${x} <b>${tests[r.i].mc.slice(first[j],first[j+1]).filter((_,k)=>right(r,k+first[j])).length}/${first[j+1]-first[j]}</b></span>`).join('')}</div></div>
 <div class="review-links">${btn('focus-write','Lời giải Vật lý',true)}${btn('mistakes','Chỉ xem câu sai và bỏ trống') }${btn('print-review','In lời giải')}</div>
 <h2>I. Trắc nghiệm</h2><div id="mc-cards">${tests[r.i].mc.map((_,j)=>mcCard(r,j)).join('')}</div>
 <h2 id="write-sol">II. Tự luận Vật lý · 14 điểm</h2><p class="sci-idea">${assumption} Tự đối chiếu từng ý rồi chọn điểm ở cuối mỗi bài. Chấp nhận cách giải khác nếu đúng.</p>
 ${max.map((_,j)=>writtenCard(r,j)).join('')}<div id="self-total" aria-live="polite"></div>
 <div class="bottom-actions">${btn('to-top','Về đầu trang') }${btn('home','Về bộ đề',true)}</div></div>`)
 updateTotal()
}


function historyView(){
 pause();routeHash()
 go('history',`<section class="narrow"><h1>Kết quả của em</h1><p>TN là điểm trắc nghiệm trên 6. Điểm trên 20 gồm cả phần Vật lý tự chấm.</p>
 ${state.history.map((r,j)=>`<button class="history-line" data-act="review" data-i="${j}">${art(r.i)}<div><strong>${title(r.i)}</strong><p>${stamp(r)}</p></div><span class="history-score">${result(r)}</span></button>`).join('')||'<div class="empty"><p>Chưa có bài đã nộp.</p>'+btn('home','Chọn đề',true)+'</div>'}</section>`)
}
function printPaper(){
 const test=tests[current],paper=document.createElement('section')
 paper.id='print-quiz'
 paper.innerHTML=`<h1>Khoa học tự nhiên 9 · ${title(current)}</h1>
 <p>Đề luyện thi học sinh giỏi cấp tỉnh · 150 phút · 20 điểm</p><p>Họ tên ....................................................... Lớp ..................</p>
 <h2>I. Trắc nghiệm · 6 điểm</h2><p>Mỗi câu chọn một phương án đúng.</p>
 ${test.mc.map((q,j)=>`<article><strong>Câu ${j+1}.</strong> ${fmt(q.p)}${figure(q.fig,q.p)}<div class="print-opts">${q.options.map((o,k)=>`<div>${letters[k]}. ${fmt(o)}</div>`).join('')}</div></article>`).join('')}
 <h2 class="brk">II. Tự luận Vật lý · 14 điểm</h2><p>${assumption}</p>
 ${test.written.map((q,j)=>`<article>${questionBody(q,24+j)}</article>`).join('')}`
 document.body.append(paper)
 document.body.classList.add('printing-quiz')
 try{window.print()}finally{paper.remove();document.body.classList.remove('printing-quiz')}
}
app.addEventListener('input',ev=>{
 if(ev.target.id==='work')respond(ev.target.value)
 if(ev.target.id==='find'){search=ev.target.value;deck()}
})
app.addEventListener('change',ev=>{
 const t=ev.target
 if(t.id==='paper')respond($('#work').value)
 if(t.hasAttribute('data-mark')){
  reviewed.marks[+t.dataset.mark]=t.value===''?null:+t.value
  save();updateTotal()
 }
})
document.addEventListener('click',ev=>{
 const b=ev.target.closest('[data-act]')
 if(!b||ev.ctrlKey||ev.metaKey||ev.shiftKey||ev.altKey)return
 ev.preventDefault()
 const i=Number(b.dataset.i)
 switch(b.dataset.act){
  case 'home':home();break
  case 'history':historyView();break
  case 'help':help();break
  case 'review':review(state.history[i]);break
  case 'retry':openTest(reviewed.i);break
  case 'close':popup.close();break
  case 'test':openTest(i);break
  case 'tab':tab=i;deck();break
  case 'jump':show(i);break
  case 'answer':respond(String(i));break
  case 'symbol':insertSymbol(symbols[i]);break
  case 'template':insertTemplate(i);break
  case 'math-tools':{
   const m=$('#math-tools');m.hidden=!m.hidden;b.setAttribute('aria-expanded',String(!m.hidden));break
  }
  case 'gap':{
   const d=state.drafts[current],k=d.answers.findIndex((_,j)=>!done(d,j))
   if(k===-1)confirmSubmit()
   else show(k)
   break
  }
  case 'zoom':modal('Hình minh họa','<div class="viewfig">'+figures[i]+'</div>',btn('close','Đóng',true),true);break
  case 'submit':confirmSubmit();break
  case 'finish':finish();break
  case 'focus-write':$('#write-sol').scrollIntoView();break
  case 'to-top':window.scrollTo(0,0);break
  case 'mistakes':{
   const filtered=b.getAttribute('aria-pressed')!=='true'
   b.setAttribute('aria-pressed',String(filtered))
   b.textContent=filtered?'Hiện tất cả câu trắc nghiệm':'Chỉ xem câu sai và bỏ trống'
   $('#mc-cards').innerHTML=tests[reviewed.i].mc.map((_,j)=>filtered&&right(reviewed,j)?'':mcCard(reviewed,j)).join('')||'<div class="review-card">Em đã trả lời đúng cả 24 câu.</div>'
   break
  }
  case 'download':downloadCourse();break
  case 'print':printPaper();break
  case 'print-review':window.print();break
 }
})
function downloadCourse(){
 if(!offlinePage)return
 const url=URL.createObjectURL(new Blob([offlinePage],{type:'text/html;charset=utf-8'}))
 const a=document.createElement('a')
 a.href=url
 a.download=course.download
 document.body.append(a)
 a.click()
 a.remove()
 setTimeout(()=>URL.revokeObjectURL(url),60000)
}
$('#nav-home').insertAdjacentHTML('afterbegin',icon('grid'))
$('#nav-history').insertAdjacentHTML('afterbegin',icon('award'))
$('.help').innerHTML=icon('help')
$('footer button').insertAdjacentHTML('afterbegin',icon('download'))
if(!offlinePage){
 $('footer button').remove()
 if(location.protocol==='file:'){
  document.querySelectorAll('.to-index').forEach(a=>a.href='https://ducta1092.github.io/teach-kids/')
 }
}

function init(){
 const m=location.hash.match(/^#de-(\d{1,2})$/)
 if(m&&tests[Number(m[1])-1])openTest(Number(m[1])-1)
 else home(false)
}
restore()
init()
window.addEventListener('hashchange',init)
window.addEventListener('pagehide',pause)
window.addEventListener('pageshow',e=>{if(e.persisted&&view==='quiz')start=Date.now()})
setInterval(tick,1000)
setInterval(()=>{if(view==='quiz')save()},30000)
save()
})()
