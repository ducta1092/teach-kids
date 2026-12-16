// Shared by the semester and advanced grade 9 pages.
(function gradeNine(){
'use strict'
const {course,tests,archive=[]}=JSON.parse(document.getElementById('exercise-data').textContent)
// Save the pristine page before drawing a quiz. The downloaded HTML includes
// this script, KaTeX and the question bank, but no student's work or history.
const loader=document.currentScript
const offlinePage=loader.src?'<!doctype html>\n'+document.documentElement.outerHTML.replace(
 loader.outerHTML,()=>'<script>('+gradeNine.toString()+')()<\/script>'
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
const studentCommands=new Set(('frac dfrac tfrac sqrt cdot times div pm mp le leq ge geq ne neq approx sim cong simeq backsim equiv in notin subset cup cap emptyset parallel perp angle triangle Delta widehat hat overline vec alpha beta gamma theta pi circ degree infty cot arcsin arccos arctan infty sin cos tan log sum prod dots ldots cdots right left big Big mid vert lvert rvert lbrace rbrace to rightarrow Rightarrow Leftrightarrow implies iff therefore because quad qquad mathrm text displaystyle').split(' '))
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

function figure(spec){
 if(!spec)return ''
 const [kind,u,v,title]=spec
 if(kind==='table')return `<table class="chart"><caption>${title}</caption><thead><tr>${u.map(x=>'<th scope="col">'+x+'</th>').join('')}</tr></thead><tbody><tr>${v.map(x=>'<td>'+x+'</td>').join('')}</tr></tbody></table>`
 const blue='#265572',green='#09836c',pale='#edf8fc',gold='#c87813'
 const path=(d,c=blue,fill='none',dash=false)=>`<path d="${d}" stroke="${c}" fill="${fill}" ${dash?'stroke-dasharray="5 4"':''}/>`
 const circle=(x,y,r,fill=pale)=>`<circle cx="${x}" cy="${y}" r="${r}" stroke="${blue}" fill="${fill}"/>`
 let g=''
 const label=(s,x,y)=>`<text x="${x}" y="${y}" fill="#15394d" stroke="white" stroke-width="3" paint-order="stroke">${s}</text>`
 const names=list=>list.map(a=>label(...a)).join('')
 const point=([x,y])=>`<circle cx="${x}" cy="${y}" r="2.7" fill="${blue}"/>`
 const polar=(x,y,r,d)=>[x+r*Math.cos(d*Math.PI/180),y+r*Math.sin(d*Math.PI/180)]
 const line=(points,c,dash=false)=>path('M'+points.join('L'),c,'none',dash)
 const wedge=(a,b,c,r=9)=>{
  const along=([x,y])=>{let t=r/Math.hypot(x-b[0],y-b[1]);return [(x-b[0])*t,(y-b[1])*t]}
  let [dx,dy]=along(a),[ex,ey]=along(c)
  return line([[b[0]+dx,b[1]+dy],[b[0]+dx+ex,b[1]+dy+ey],[b[0]+ex,b[1]+ey]],green)
 }
 // Construction data for the ten proof diagrams. All coordinates are in the same viewBox.
 if(kind==='olympiad'){
  const dist=(a,b)=>Math.hypot(a[0]-b[0],a[1]-b[1])
  const at=(a,b,t=.5)=>[a[0]+t*(b[0]-a[0]),a[1]+t*(b[1]-a[1])]
  const foot=(p,a,b)=>at(a,b,((p[0]-a[0])*(b[0]-a[0])+(p[1]-a[1])*(b[1]-a[1]))/dist(a,b)**2)
  const O=[170,118],on=a=>polar(...O,90,a),ring=()=>circle(...O,90)
  const mark=(pts,offset)=>Object.entries(pts).map(([c,p])=>{
   const [dx,dy]=offset[c]||[0,-9]
   return point(p)+label(c,p[0]+dx,p[1]+dy)
  }).join('')
  const aux=p=>line(p,gold,true),join=p=>line(p,green)
  if(u===0){
   const A=[155,46],B=[113,144],C=[281,144],H=[155,144],M=[92,144]
   const P=foot(H,A,B),Q=foot(H,A,C),K=at(M,A,81/277)
   g=circle(197,122,Math.hypot(84,22))+line([A,B,M,C,A])+join([A,H,P])+join([H,Q,M,A])+wedge(A,H,C,7)+wedge(A,P,H,6)+wedge(A,Q,H,6)
   g+=mark({A,B,C,H,P,Q,M,K},{A:[3,-10],B:[0,18],C:[12,6],H:[0,18],P:[11,9],Q:[12,-4],M:[-12,9],K:[-9,-5]})
  }else if(u===1){
   const A=on(244),B=on(150),C=on(30),D=on(90)
   const I=at(A,D,1-dist(B,D)/dist(A,D))
   g=ring()+line([A,B,C,A])+join([B,I])+join([A,D])+aux([B,D,C])+mark({A,B,C,D,I},{B:[-12,7],C:[12,7],D:[0,18],I:[12,-1]})
  }else if(u===2){
   const A=on(150),B=on(270),C=on(30),D=on(111)
   const K=at(A,C,dist(C,D)/dist(B,D))
   g=ring()+line([A,B,C,D,A])+join([A,C])+join([B,D])+aux([B,K])
   g+=mark({A,B,C,D,K},{A:[-12,7],C:[12,7],D:[-3,19],K:[-8,-6]})
  }else if(u===3){
   const A=on(248),B=on(151),C=on(14),D=on(68),M=at(B,C),H=at(D,M,2),N=at(A,H),E=foot(A,B,C)
   g=ring()+line([A,B,C,A,D,B])+line([D,C])+join([B,H,C])+join([A,E])+aux([D,H])+aux([O,M,N])+wedge(A,E,C,7)
   g+=mark({A,B,C,D,O,M,H,N,E},{B:[-13,7],C:[12,5],D:[8,15],O:[12,-5],M:[8,16],H:[-11,-4],N:[-11,5],E:[-9,18]})
  }else if(u===4){
   const A=[86,199],B=[254,199],P=[220.4,131.8],U=[86,31],V=[254,157],Z=[170,199]
   g=path('M86 199A84 84 0 0 1 254 199Z',blue,pale)+line([A,U,V,B])+join([U,Z,V])+aux([Z,P])+wedge(U,P,Z,7)
   g+=mark({A,B,P,U,V,O:Z},{A:[-10,17],B:[10,17],U:[-9,-7],V:[13,4],P:[5,-11],O:[0,20]})
  }else if(u===5){
   const A=[111,34],B=[279,34],C=[279,202],D=[111,202],M=[279,90],N=[195,202],P=[55,202]
   g=line([A,B,C,P,A,D])+join([N,A,M,N])+wedge(A,D,P)+mark({A,B,C,D,M,N,P},{B:[8,-7],C:[9,17],D:[0,18],M:[14,6],N:[0,18],P:[-10,16]})
  }else if(u===6){
   const Z=[96,129],I=[226,129],T=[186,129],M=[186,69],A=[96+450/13,129-1080/13],B=[226+200/13,129-480/13]
   g=circle(...Z,90)+circle(...I,40)+line([Z,I,B,A,Z])+join([Z,M,I])+join([M,T])+aux([A,T,B])+wedge(Z,T,M,6)
   g+=mark({O:Z,I,A,B,T,M},{O:[-10,5],I:[10,6],T:[0,19],A:[2,-11],M:[1,-12],B:[10,-4]})
  }else if(u===7){
   const Z=[92,119],P=[204,119],A=polar(...Z,112,-60),B=polar(...Z,112,60),M=polar(...Z,112/Math.sqrt(3),-30),N=polar(...Z,112/Math.sqrt(3),30)
   const X=polar(...Z,175,-30),Y=polar(...Z,175,30)
   g=line([X,Z,Y])+aux([A,B])+aux([Z,P])+join([M,P,N,M])+mark({O:Z,P,A,B,M,N},{O:[-12,5],A:[-10,-5],B:[-10,14],P:[13,5],M:[-12,-3],N:[-12,12]})+names([['x',X[0]+8,X[1]],['y',Y[0]+8,Y[1]+7]])
  }else if(u===8){
   const A=[123,24],B=[46,206],C=[303,206],D=at(B,C,2/5),E=at(C,A,3/7),F=at(A,B,2/3),G=at(A,D,10/13)
   g=line([A,B,C,A])+join([A,D])+join([B,E])+join([C,F])+aux([D,E])+mark({A,B,C,D,E,F,G},{B:[-8,17],C:[7,17],D:[0,17],E:[12,-4],F:[-12,2],G:[-10,-9]})
  }else if(u===10){
   const A=[82,118],B=[258,118],C=[145.36,33.52],H=[145.36,118],E=foot(H,A,C),F=foot(H,B,C)
   g=circle(170,118,88)+line([A,B,C,A])+join([C,H])+join([E,H,F])+aux([E,F])+wedge(A,H,C,6)+wedge(A,C,B,6)
   g+=mark({A,B,C,H,E,F},{A:[-14,6],B:[14,6],C:[-5,-9],H:[0,19],E:[-10,-5],F:[11,-4]})
  }else if(u===11){
   const A=[98,64],B=[242,64],C=[170,28],D=[170,208],M=[170,64]
   g=ring()+line([C,A,B,C,D,A])+line([D,B])+wedge(C,M,A,7)+mark({A,B,C,D,M,O},{A:[-12,3],B:[12,3],D:[0,18],M:[11,16],O:[12,7]})
  }else if(u===12){
   const A=on(225),B=on(315),C=on(45),D=on(135)
   g=ring()+path('M'+[A,B,C,D,A].join('L'),blue,'#fff')+join([A,C])+join([B,D])+wedge(A,O,B,8)+mark({A,B,C,D,O},{A:[-11,-5],B:[11,-5],D:[-11,12],C:[11,12],O:[0,21]})
  }else{
   const A=[54,54],B=[236,25],C=[285,175],D=[88,211]
   g=line([A,B,C,D,A])+join([A,C])+aux([B,D])+mark({A,B,C,D},{A:[-9,-5],C:[11,8],D:[-5,17]})+names([['a',145,32],['b',272,94],['c',191,209],['d',58,143]])
  }
 }else if(kind==='secant'){
  const r=78,m=115,x=160,y=139,A=[x-r,y],B=[x+r,y],O=[x,y],M=[x-r,y-m]
  const C=[x+r*(m*m-r*r)/(m*m+r*r),y-2*m*r*r/(m*m+r*r)],H=[C[0],y],I=[(A[0]+C[0])/2,(y+C[1])/2],N=[H[0],I[1]]
  const t=m*m/(4*r*r+m*m),K=[A[0]+2*r*t,M[1]+m*t]
  g=circle(x,y,r)+line([C,M,A,B,M])+line([M,O,C],green)+line([A,C,H],green)+line([I,N],gold,true)+line([A,K],blue,true)+wedge(M,A,O)+wedge(O,H,C)+wedge(M,C,O)+[A,B,C,I,K,M,N,O,H].map(point).join('')
  g+=names([['M',74,18],['A',66,145],['B',252,146],['O',159,157],['I',I[0]-7,I[1]+16],['C',C[0]+11,C[1]-7],['K',K[0]-2,K[1]-10],['N',N[0]+13,N[1]],['H',H[0],157]])
 }else if(kind==='right'){
  g=path('M55 182V36L283 182Z',blue,pale)+path('M55 168H69V182M242 182Q242 169 249 161',green)+names([['A',44,201],['B',46,28],['C',293,200]])
 }else if(kind==='tangents'){
  const O=[120,116],A=[255,116],B=[168.6,51.2],C=[168.6,180.8]
  g=circle(...O,81)+line([O,B,A,C,O])+line([O,A],green)+line([B,C],green)+wedge(O,B,A)+wedge(O,C,A)+point(O)+names([['O',107,122],['A',269,122],['B',173,41],['C',174,201],['H',182,111]])
 }else if(kind==='diameter'){
  const A=[82,118],B=[258,118],C=[145.36,33.52],H=[145.36,118]
  g=circle(170,118,88)+line([A,B,C,A])+line([C,H],green)+wedge(A,C,B)+wedge(A,H,C)+names([['A',69,124],['B',272,124],['C',142,22],['H',146,137]])
 }else if(kind==='chords'){
  const M=[147,119],A=[M[0]-48,119],B=[291,119],C=[147,47],D=[147,215]
  g=circle(195,131,Math.hypot(96,12))+line([A,B])+line([C,D])+line([A,C],green)+line([B,D],green)+point(M)+names([['A',86,124],['B',304,123],['C',137,39],['D',140,232],['M',135,137]])
 }else if(kind==='cyclic'){
  const angles=[180,360-u,204+2*u,u],p=angles.map(a=>polar(170,118,85,a))
  g=circle(170,118,85)+line([...p,p[0]])+line([p[0],p[2]],green)+line([p[1],p[3]],green,true)+angles.map((a,i)=>{let [x,y]=polar(170,118,101,a);return label('ABCD'[i],x,y+5)}).join('')
 }else if(kind==='arc'){
  const A=polar(160,117,86,-30),B=polar(160,117,86,30)
  g=circle(160,117,86)+path(`M${A}A86 86 0 0 1 ${B}Z`,green,'#ffde93')+line([A,[160,117],B])+point([160,117])+names([['O',145,122],['A',247,66],['B',247,178],['60°',199,123]])
 }else if(kind==='orthic'){
  const A=[146,23],B=[146-160*Math.tan(25*Math.PI/180),183],C=[146+160*Math.tan(35*Math.PI/180),183]
  const foot=(p,q)=>{const dx=q[0]-146,dy=160,t=((p[0]-146)*dx+160*dy)/(dx*dx+dy*dy);return [146+dx*t,23+dy*t]}
  const E=foot(B,C),F=foot(C,B),H=[146,183+(146-B[0])*(E[1]-183)/(E[0]-B[0])]
  g=line([A,B,C,A])+line([B,E],green)+line([C,F],green)+line([F,E],gold,true)+wedge(B,E,C)+wedge(C,F,B)+point(H)+names([['A',146,16],['B',B[0]-7,203],['C',265,203],['E',E[0]+14,E[1]],['F',F[0]-15,F[1]],['H',150,H[1]+20]])
 }else if(kind==='tower'){
  g=path('M36 187H300M36 187L254 28',blue,'none',true)+path('M226 187L241 59H267L282 187Z',blue,'#fbfdff')+path('M237 87H270L273 108H235ZM231 141H276L279 160H229Z','#c3463c','#fe8867')+path('M233 59H275V50H233ZM245 187V170Q254 159 263 170V187',blue,'#487995')+path('M241 50V31H267V50Z',blue,'#ffdf83')+path('M235 31L254 17L273 31Z',blue,'#f56350')+path('M36 187H226M75 187Q75 174 68 164',green)+names([[u+' m',135,212],[v+'°',98,171]])
 }else if(kind==='sector'){
  g=circle(170,118,95,'#fff2d9');const a=polar(170,118,95,-90+360/u)
  g+=path(`M170 118V23A95 95 0 0 1 ${a}Z`,green,'#ffbf46')
  for(let i=0;i<u;i++)g+=line([[170,118],polar(170,118,95,-90+i*360/u)])
 }else if(kind==='solid'){
  const cone=u==='cone'
  g=path(cone?'M77 177L170 28L263 177':'M77 177V55H263V177',blue,pale)+path('M77 177A93 27 0 0 0 263 177')+path('M77 177A93 27 0 0 1 263 177',blue,'none',true)
  if(!cone)g+=path('M77 55A93 27 0 1 0 263 55A93 27 0 1 0 77 55',blue,'#cdece9')
  g+=path('M170 '+(cone?28:55)+'V177H263',green,'none',true)+names([['h',155,113],['r',215,168]])
 }
 return `<figure class="sketch"><svg viewBox="0 0 340 238" aria-hidden="true" text-anchor="middle" stroke-linecap="round" stroke-linejoin="round" stroke-width="2.2">${g}</svg><figcaption>Hình minh họa, không dùng để đo</figcaption></figure>`
}
const display=q=>(q.math?'<div class="formula">'+fmt(q.math,true)+'</div>':'')+figure(q.fig)

const $=s=>document.querySelector(s)
const app=$('#app'), popup=$('#popup'), key=course.key
// Keep completed attempts tied to the paper the student saw.
const legacy=i=>i>=tests.length
const paper=i=>legacy(i)?archive[i-tests.length]:tests[i]
const publicId=i=>legacy(i)?i-tests.length:i
const archivedDrafts=()=>Object.keys(state.drafts).map(Number).filter(legacy)
function archiveLinks(){
 const ids=archivedDrafts()
 if(!ids.length)return ''
 return `<section class="old-practice"><h2>Bài đang làm ở phiên bản trước</h2>
 <div class="tools">${ids.map(i=>btn('start','Tiếp tục '+title(i).toLowerCase(),false,`data-i="${i}"`)).join('')}</div></section>`
}
const focusAreas=['Đại số và cực trị','Hình học','Tổ hợp']
function directory(){
 if(!course.advanced)return ''
 const ids=visible()
 return `<details class="specialties"><summary>Ôn tự luận theo chuyên đề</summary>
 <p>Chọn một câu để làm trước. Em có thể quay lại các phần còn lại của đề bất cứ lúc nào.</p>
 <div class="topic-table">
 <div class="topic-line topic-head"><b>Đề</b>${focusAreas.map((s,j)=>`<b>${j+19} · ${s}</b>`).join('')}</div>
 ${ids.map(i=>`<div class="topic-line"><strong>${num(i)}</strong>${paper(i).items.slice(18).map((q,j)=>`<button data-act="topic" data-i="${i}" data-q="${j+18}" aria-label="${title(i)}, câu ${19+j}, ${q.topic}"><small>${19+j} · ${focusAreas[j]}</small>${escapeText(q.topic)}</button>`).join('')}</div>`).join('')}
 </div></details>`
}
function sources(){
 if(!course.references?.length)return ''
 return `<details class="specialties sources"><summary>Nguồn tham khảo và cách biên soạn</summary>
 <p>${course.advanced?'Các đề được biên soạn để luyện thi học kỳ lớp chuyên Toán. Mức Trung bình khó có nhiều câu dẫn dắt. Mức Khó yêu cầu tự tìm cách chứng minh, xét dấu bằng hoặc dựng ví dụ.':'Đề 01 phỏng theo đề cuối kỳ I của Hà Tĩnh. Những đề khác được biên soạn cho học sinh lớp 9 ôn tập theo học kỳ.'} Các liên kết sau giúp em tìm thêm bài tập cùng dạng.</p>
 <ul>${course.references.map(([name,topic,url])=>`<li><a target="_blank" rel="noopener noreferrer" href="${escapeText(url)}">${escapeText(name)} ↗</a> · ${escapeText(topic)}</li>`).join('')}</ul></details>`
}

const filters=['Tất cả',...course.levels]
const section=i=>i<tests.length/2?1:2
const num=i=>String(i+1).padStart(2,'0')
const title=i=>'Đề '+num(publicId(i))+(legacy(i)?' (bản cũ)':'')
const term=i=>legacy(i)?(course.advanced?'Nâng cao':filters[section(publicId(i))]):filters[section(i)]
const art=i=>{
 const id=publicId(i)+(course.advanced?20:0)
 return `<span class="art" style="background:#${colors[id]}">${picture(id)}</span>`
}
const escapeText=s=>String(s).replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('>','&gt;').replaceAll('"','&quot;')
const btn=(act,label,main=false,more='')=>`<button class="btn${main?' primary':''}" data-act="${act}" ${more}>${label}</button>`
const logo=$('.logo').outerHTML.replaceAll('logoColor','emptyLogoColor')
const ranges=[[0,12],[12,14],[14,18],[18,21]]
const names=['Chọn đáp án','Đúng / Sai','Trả lời ngắn','Tự luận']
const group=j=>j<12?0:j<14?1:j<18?2:3
const pts=n=>String(n).replace('.',',')
const titlePart=j=>['0,25 điểm','1 điểm · 4 ý','0,5 điểm',['1 điểm','1,5 điểm','0,5 điểm'][j-18]][group(j)]
const complete=(d,j)=>group(j)===1?/^[TF]{4}$/.test(d.answers[j]):d.answers[j].trim()!==''||(j>=18&&d.paper[j])
const touched=(d,j)=>complete(d,j)||(group(j)===1&&/[TF]/.test(d.answers[j]))
const answered=d=>d.answers.filter((_,j)=>complete(d,j)).length
function readNumber(raw){
 const s=raw.replace(',', '.')
 if(!/^[+-]?(?:\d+(?:\.\d*)?|\.\d+)(?:\/[+-]?\d+)?$/.test(s))return NaN
 const [num,den='1']=s.split('/')
 return Number(den)===0?NaN:Number(num)/Number(den)
}
function rightShort(q,raw){
 let s=raw.trim().toLowerCase().replace(/[−–]/g,'-').replace(/≤|\\leq?/g,'<=').replace(/≥|\\geq?/g,'>=').replace(/^\$|\$$/g,'')
 if(q.suffix){
  const suffix=q.suffix.replace('²','2').replace('³','3')
  s=s.replace(/m(?:\^2|²)$/,'m2').replace(/m(?:\^3|³)$/,'m3')
  if(s.endsWith(suffix))s=s.slice(0,-suffix.length).trim()
 }
 if(/\d\s+\d/.test(s))return false
 s=s.replace(/\s/g,'').replace(/\\(?:d|t)?frac\{([+-]?\d+)\}\{(\d+)\}/g,'$1/$2')
 if(q.op){
  const reverse={'>':'<','<':'>','<=':'>=','>=':'<='}
  const l=s.match(/^x(>=|<=|<|>)([^=<>]+)$/),r=s.match(/^([^=<>]+)(>=|<=|>|<)x$/)
  if(l&&l[1]===q.op)s=l[2]
  else if(r&&reverse[r[2]]===q.op)s=r[1]
  else return false
 }
 const n=readNumber(s)
 return Number.isFinite(n)&&Math.abs(n-Number(q.value))<1e-9
}
function breakdown(i,answers){
 const sum=[0,0,0]
 for(const [j,q] of paper(i).items.slice(0,18).entries()){
  const a=answers[j]
  if(q.options)sum[0]+=Number(String(q.correct)===a)
  else if(q.tf)q.tf.forEach((row,k)=>{sum[1]+=Number(a[k]===(row.correct?'T':'F'))})
  else sum[2]+=Number(rightShort(q,a))
 }
 return sum
}
function grade(i,answers){
 const [a,b,c]=breakdown(i,answers)
 return (a+b+c*2)/4
}

const blank=()=>({edition:2,drafts:{},history:[],filter:0})
let state=blank(),canStore=true
function valid(i,d){
 const a=d?.answers,p=d?.paper
 return Number.isInteger(i)&&i>=0&&i<tests.length+archive.length&&Array.isArray(a)&&a.length===21&&a.every((x,k)=>typeof x==='string'&&(k<12?/^[0-3]?$/.test(x):k<14?/^(?:[TF-]{4})?$/.test(x):x.length<=(k<18?70:6000)))&&Array.isArray(p)&&p.length===21&&p.every(x=>typeof x==='boolean')
}
function restore(){
try{
 const data=JSON.parse(localStorage.getItem(key))
 if(data){
   state=blank()
   // Semester test 01 is unchanged. Only old attempts on replaced papers move.
   const previous=i=>data.edition!==2&&Number.isInteger(i)&&i>=0&&i<archive.length&&(course.advanced||i!==0)?i+tests.length:i
   for(const [id,d] of Object.entries(data.drafts||{})){
    const i=previous(+id)
    if(valid(+i,d)&&Number.isInteger(d.k)&&d.k>=0&&d.k<21&&Number.isFinite(d.time))state.drafts[+i]=d
   }
   state.history=(Array.isArray(data.history)?data.history:[]).filter(r=>r&&valid(r.i,r))
    .map(r=>({...r,i:previous(r.i)})).filter(r=>valid(r.i,r)&&Number.isFinite(r.time))
   if([0,1,2].includes(data.filter))state.filter=data.filter
 }
}catch{canStore=false}
}
restore()
if(course.advanced&&location.hash==='#chuyen-toan')state.filter=2
function save(){
 if(canStore){
  try{localStorage.setItem(key,JSON.stringify(state))}catch{canStore=false}
 }
 $('#storageNote').textContent=canStore?'Bài làm và kết quả được lưu trên trình duyệt này.':'Bài làm chỉ được giữ khi trang còn mở.'
 if(!canStore)$('#notice').innerHTML='<p class="message">Không thể lưu thêm dữ liệu. Hãy giữ trang mở để tiếp tục.</p>'
}
let viewName='home',current=-1,record=null
const latest=i=>state.history.find(r=>r.i===i)
const results=i=>state.history.filter(r=>r.i===i)
const score=r=>grade(r.i,r.answers)
const stamp=r=>new Date(r.time).toLocaleString('vi-VN',{hour:'2-digit',minute:'2-digit',day:'2-digit',month:'2-digit',year:'numeric'})
const doneCount=()=>new Set(state.history.filter(r=>!legacy(r.i)).map(r=>r.i)).size
const visible=()=>tests.map((_,i)=>i).filter(i=>state.filter===0||section(i)===state.filter)
function suggestion(){
 const ids=visible()
 const paused=ids.filter(i=>state.drafts[i]).sort((a,b)=>state.drafts[b].time-state.drafts[a].time)
 return paused[0]??ids.find(i=>!latest(i))??ids.slice().sort((a,b)=>score(latest(a))-score(latest(b)))[0]
}
function go(view,content,focus=true){
 if(popup.open)popup.close()
 viewName=view
 app.innerHTML=content
 for(const name of ['home','history']){
  const el=$('#nav-'+name),active=(view==='history'||view==='review')===(name==='history')
  el.classList.toggle('active',active)
  if(active)el.setAttribute('aria-current','page')
  else el.removeAttribute('aria-current')
 }
 if(focus){
  window.scrollTo(0,0)
  const h=app.querySelector('h1')
  if(h){h.tabIndex=-1;h.focus({preventScroll:true})}
 }
}
function tile(i){
 const d=state.drafts[i],r=latest(i)
 const status=d?`<small class="draft-text">${answered(d)}/21 câu</small>`:r?`<small class="score-text">${pts(score(r))}/7 điểm</small>`:`<small>${isSample(i)?'Đề tham khảo':term(i)}</small>`
 return `<button class="test" data-act="test" data-i="${i}" aria-label="${title(i)}, ${term(i)}, ${d?'làm tiếp':r?'xem kết quả '+pts(score(r))+' trên 7 điểm':'bắt đầu'}">
  ${art(i)}<span><strong>${title(i)}</strong>${status}</span><span class="go ${d?'resume':r?'completed':''}">${icon(d?'pen':r?'check':'play')}</span></button>`
}
function home(focus=true){
 const i=suggestion(),d=state.drafts[i],r=latest(i)
 const action=d?'Làm tiếp':r?'Làm lại':'Bắt đầu'
 go('home',`<section class="hero">
 ${$('#landscape').innerHTML}
 <div class="intro"><h1>${course.heading}</h1>
 <p><span>${tests.length} đề</span><b></b><span>21 câu mỗi đề</span><b></b><span>4 phần</span></p>
 ${btn('start',icon(d?'pen':r?'reset':'play')+action+' đề '+num(i),true,'data-i="'+i+'"')}</div></section>
 <section aria-labelledby="list-title">
 <div class="toolbar"><div class="row"><h2 id="list-title">Danh sách đề</h2>
 <span class="progress-note">${icon('flag')}${doneCount()}/${tests.length} đề đã làm</span></div>
 <div class="tabs" role="group" aria-label="Lọc theo ${course.advanced?'độ khó':'học kỳ'}">
 ${filters.map((t,j)=>`<button data-act="filter" data-i="${j}" aria-pressed="${state.filter===j}">${t}</button>`).join('')}
 </div></div>${directory()}${archivedDrafts().length?`<p class="note">Em còn bài đang làm ở bản trước. ${btn("history","Xem bài cũ")}</p>`:''}<div class="deck">${visible().map(tile).join('')}</div>${sources()}</section>`,focus)
}
function modal(heading,content,actions){
 popup.innerHTML=`<button class="close" aria-label="Đóng" data-act="close">${icon('close')}</button><h2 id="modal-title">${heading}</h2>${content}<div class="actions">${actions}</div>`
 popup.showModal()
}
function openTest(i){
 if(state.drafts[i]||!latest(i))return start(i)
 const r=latest(i),all=results(i)
 modal(title(i)+' · '+term(i),`<p>Trắc nghiệm gần nhất <b>${pts(score(r))}/7</b></p><p class="note">${all.length} lần làm · Cao nhất ${pts(Math.max(...all.map(score)))}/7</p>`,btn('review','Xem bài','',`data-i="${state.history.indexOf(r)}"`)+btn('start','Làm lại',true,`data-i="${i}"`))
}
function start(i,question=null){
 current=i
 const d=state.drafts[i]??={answers:Array(21).fill(''),paper:Array(21).fill(false),k:0,time:Date.now()}
 drawQuestion(question??d.k)
}
const symbols=['²','³','√','×','÷','−','±','⇒','⇔','≠','≤','≥','Δ','∠','∥','⟂','∽']
const letter=n=>'ABCD'[n]
function written(d,k){
 return `<div class="writing">
 <div class="between"><label for="work">Bài làm của em</label><label class="onpaper"><input id="paper" type="checkbox" ${d.paper[k]?'checked':''}>Đã làm trên giấy</label></div>
 <div class="insert" role="group" aria-label="Chèn ký hiệu toán học">${symbols.map((s,j)=>`<button data-act="symbol" data-i="${j}" aria-label="Chèn ${s}">${s}</button>`).join('')}<button class="open-math" data-act="math-tools" aria-controls="math-tools" aria-expanded="false" title="Chèn công thức LaTeX">LaTeX</button></div>
 ${mathTools()}
 <textarea id="work" maxlength="6000" spellcheck="false" rows="5" placeholder="Trình bày cả hai ý a và b hoặc đánh dấu nếu em làm trên giấy." aria-describedby="explain"></textarea>
 <div id="math-preview" hidden></div>
 <p id="explain">Tự đối chiếu với lời giải sau khi nộp. Phần này không được chấm tự động.</p></div>`
}
function isSample(i){return !course.advanced&&i===0}
function showBody(q,isReview=false){
 const head=isReview?'h3':'h2'
 const prompt=`<${head} ${isReview?'':'tabindex="-1" id="prompt"'}>${fmt(q.p)}</${head}>`
 return prompt+display(q)+(q.parts?`<div class="subparts">${q.parts.map((part,i)=>`<div><strong>${'ab'[i]})</strong><div>${fmt(part.p)}${display(part)}</div></div>`).join('')}</div>`:'')
}
function answerBox(q,d,k){
 if(q.options){
  const full=q.options.some(v=>v.replace(/\\(?:frac|mathrm)|[{}()\\^]/g,'').length>=11||v.includes('\\frac')&&v.length>22)
  return `<div role="group" aria-label="Chọn một đáp án" class="choices long ${full?'full':''}">${q.options.map((v,n)=>`<button class="choice" data-act="answer" data-i="${n}"><span class="letter">${letter(n)}</span><span>${fmt(v,true)}</span></button>`).join('')}</div>`
 }
 if(q.tf)return `<div class="tfblock">${q.tf.map((r,j)=>`<div class="tfrow" role="group" aria-labelledby="state-${j}"><div id="state-${j}"><b>${'abcd'[j]})</b> ${fmt(r.p)}</div><div class="tfbuttons">${['Đúng','Sai'].map((v,s)=>`<button data-act="tf" data-i="${2*j+s}">${v}</button>`).join('')}</div></div>`).join('')}</div>`
 if(q.parts)return written(d,k)
 const keys=q.op?['x','<','>','≤','≥','−']:['−',',','/']
 return `<div class="short-entry">
  <label for="short">${q.op?'Nhập tập nghiệm theo dạng bất phương trình':'Kết quả của em'}</label>
  <div class="short-wrap"><input id="short" type="text" inputmode="${q.op?'text':'decimal'}" aria-describedby="short-info" maxlength="70" autocomplete="off" spellcheck="false" placeholder="${q.op?'Ví dụ x ≥ 2':'Nhập số'}">${q.suffix?'<span>'+q.suffix+'</span>':''}</div>
  <div class="shortpad">${keys.map((v,n)=>`<button data-act="insert" data-i="${n}">${v}</button>`).join('')}</div>
  <p id="short-info">${q.op?'Gõ cả biến x và dấu so sánh. Có thể gõ &gt;= hoặc &lt;=.':'Dùng dấu phẩy hoặc dấu chấm cho số thập phân. Không cần gõ đơn vị.'}</p></div>`
}
function drawQuestion(k){
 const i=current,d=state.drafts[i]
 if(!d||k<0||k>=21)return
 d.k=k;d.time=Date.now();save()
 const q=paper(i).items[k],g=group(k)
 go('quiz',`<div class="narrow">
 <div class="task-top">${art(i)}<div><h1>${title(i)} · ${term(i)}</h1><p>${course.name}${isSample(i)?' · Theo đề tham khảo':''}</p></div>${btn('home','Về bộ đề')}</div>
 <section class="sheet"><div class="between qhead"><span>Câu ${k+1} / 21</span><span id="completed" aria-live="polite"></span></div>
 <nav class="partnav" aria-label="Chọn phần">${ranges.map(([start,end],j)=>`<button data-act="part" data-i="${j}" aria-pressed="${j===g}"><small>${start+1}–${end}</small>${names[j]}</button>`).join('')}</nav>
 <nav class="steps" aria-label="Chọn câu trong phần">${paper(i).items.map((_,j)=>`<button data-act="jump" data-i="${j}" ${group(j)===g?'':'hidden'} ${j===k?'aria-current="step"':''}>${j+1}</button>`).join('')}</nav>
 <div class="question"><div class="kind ${g===3?'free':''}">${q.topic}<span>·</span>${titlePart(k)}</div>
 ${showBody(q)}${answerBox(q,d,k)}</div>
 <div class="actions">${btn('prev','Câu trước',false,k===0?'disabled':'')}
 ${k<20?'<button class="submit" data-act="submit">Nộp bài</button>'+btn('next','Câu tiếp',true):btn('submit','Nộp bài',true)}
 </div></section></div>`,false)
 const input=$('#work')||$('#short')
 if(input)input.value=d.answers[k]
 if(q.parts)previewWork()
 sync()
 window.scrollTo(0,0)
 $('#prompt').focus({preventScroll:true})
}
function sync(){
 const d=state.drafts[current],a=d.answers[d.k]
 $('#completed').textContent='Đã làm '+answered(d)+'/21 câu'
 app.querySelectorAll('.steps button').forEach((b,i)=>{
  const filled=complete(d,i)
  b.classList.toggle('filled',filled)
  b.classList.toggle('partial',!filled&&touched(d,i))
  b.setAttribute('aria-label','Câu '+(i+1)+(filled?', đã làm':touched(d,i)?', đang làm':', chưa làm'))
 })
 app.querySelectorAll('.partnav button').forEach((el,g)=>{
  const [start,end]=ranges[g]
  el.classList.toggle('done',d.answers.slice(start,end).every((_,j)=>complete(d,start+j)))
 })
 app.querySelectorAll('.choice').forEach((b,i)=>b.setAttribute('aria-pressed',String(String(i)===a)))
 app.querySelectorAll('[data-act=tf]').forEach((b,i)=>b.setAttribute('aria-pressed',String(a[Math.floor(i/2)]==='TF'[i%2])))
}
function respond(value){
 const d=state.drafts[current]
 d.answers[d.k]=value
 if(d.k>=18){d.paper[d.k]=$('#paper').checked;previewWork()}
 d.time=Date.now();save();sync()
}
function confirmSubmit(){
 const d=state.drafts[current],missing=21-answered(d)
 if(!d.answers.some((_,j)=>touched(d,j)))return modal('Chưa có câu nào đã làm','<p>Chọn đáp án, nhập kết quả hoặc đánh dấu câu tự luận đã làm trên giấy.</p>',btn('close','Làm bài',true))
 const count=(a,b)=>d.answers.slice(a,b).filter((_,j)=>complete(d,j+a)).length
 const tf=d.answers.slice(12,14).join('').replaceAll('-','').length
 const summary=`<ul class="summary"><li>Chọn đáp án <b>${count(0,12)}/12 câu</b></li><li>Đúng / Sai <b>${tf}/8 ý</b></li><li>Trả lời ngắn <b>${count(14,18)}/4 câu</b></li><li>Tự luận <b>${count(18,21)}/3 câu</b></li></ul><p>Chỉ chấm 7 điểm trắc nghiệm. Từng ý đúng/sai được tính riêng. Tự luận có lời giải để em đối chiếu.</p>`
 if(missing)return modal('Còn '+missing+' câu chưa hoàn thành',summary,btn('finish','Vẫn nộp bài')+btn('gap','Làm tiếp',true))
 modal('Nộp bài?',summary,btn('close','Kiểm tra lại')+btn('finish','Nộp bài',true))
}

function insertSymbol(s){
 const el=$('#work')
 if(el.value.length-el.selectionEnd+el.selectionStart+s.length>el.maxLength)return
 el.setRangeText(s,el.selectionStart,el.selectionEnd,'end')
 el.focus({preventScroll:true});respond(el.value)
}
function finish(){
 const d=state.drafts[current]
 if(!d)return
 const r={i:current,answers:d.answers.slice(),paper:d.paper.slice(),time:Date.now()}
 state.history.unshift(r)
 delete state.drafts[current];save()
 review(r)
}
const shortKey=q=>fmt('\\('+(q.op?'x'+q.op.replace('>=','\\ge ').replace('<=','\\le '):'')+q.value.replace('.','{,}')+'\\)')+(q.suffix?' '+q.suffix:'')
function worked(p,i){
 return `<section class="work-part"><h4>Ý ${'ab'[i]})</h4>
 <div class="idea"><div>Kỹ thuật suy luận</div><h4>${p.method}</h4><p>${fmt(p.idea)}</p></div>
 <h4>Lời giải từng bước</h4><ol>${p.steps.map(s=>`<li>${fmt(s)}</li>`).join('')}</ol>
 <div class="conclusion"><b>Kết luận</b><p>${fmt(p.result)}</p></div>
 <div class="check-tip"><b>Tự kiểm tra</b><p>${fmt(p.check)}</p></div></section>`
}
function reviewCard(q,j,r){
 const a=r.answers[j]
 const header=(label,style='')=>`<div class="between"><b>Câu ${j+1} · ${names[group(j)]}</b><span class="badge ${style}">${label}</span></div>`+showBody(q,true)
 if(q.parts){
  const original=a.trim()?`<div class="own">${studentText(a).html}</div>`:''
  return `<article class="review-card solution">${header('Tự đối chiếu','neutral')}<div class="own-box"><b>Bài làm của em</b>${r.paper[j]?' · Đã làm trên giấy':original?'':' · Chưa làm'}${original}</div>${q.parts.map(worked).join('')}</article>`
 }
 if(q.tf){
  let correct=0
  const lines=q.tf.map((row,k)=>{
   const ok=a[k]===(row.correct?'T':'F')
   if(ok)correct++
   const chosen=a[k]==='T'?'Đúng':a[k]==='F'?'Sai':'Bỏ trống'
   return `<div class="tf-review"><p><b>${'abcd'[k]})</b> ${fmt(row.p)}</p><div class="tf-key ${ok?'':'missed'}">Em chọn <b>${chosen}</b> · Đáp án <b>${row.correct?'Đúng':'Sai'}</b> · ${ok?'0,25':'0'} điểm</div><p class="feedback">${fmt(row.why)}</p></div>`
  }).join('')
  return `<article class="review-card">${header(pts(correct/4)+'/1 điểm',correct===4?'':'wrong')}${lines}</article>`
 }
 const ok=q.options?a===String(q.correct):rightShort(q,a)
 const choice=n=>letter(n)+'. '+fmt(q.options[n],true)
 return `<article class="review-card">${header(ok?(q.options?'Đúng · 0,25 điểm':'Đúng · 0,5 điểm'):a.trim()?'Chưa đúng · 0 điểm':'Bỏ trống · 0 điểm',ok?'':'wrong')}
 <div class="answer"><span>Em trả lời <b>${!a.trim()?'—':q.options?choice(a):escapeText(a)}</b></span>
 <span class="key">Đáp án <b>${q.options?choice(q.correct):shortKey(q)}</b></span></div>
 <p class="feedback">${fmt(q.why)}</p></article>`
}
function review(r,mode=0,keep=false){
 if(!r)return
 record=r
 const i=r.i,n=score(r),counts=breakdown(i,r.answers)
 const items=paper(i).items.map((q,j)=>mode&&group(j)!==mode-1?'':reviewCard(q,j,r)).join('')
 go('review',`<div class="narrow">
 <section class="result-box"><div class="result-label">${title(i)} · ${term(i)} · ${stamp(r)}</div><h1>Kết quả trắc nghiệm</h1>
 <div class="score">${pts(n)}/7</div>
 <div class="subscores">${counts.map((c,j)=>`<div><b>${names[j]}</b><strong>${pts(c*(j===2?.5:.25))}/${j===0?3:2}</strong><small>Đúng ${c}/${[12,8,4][j]} ${j===1?'ý':'câu'}</small></div>`).join('')}</div>
 <p class="self-note">3 điểm tự luận dành cho em tự đối chiếu. Hệ thống không chấm phần này.</p>
 <div class="tools">${btn('home',icon('grid')+'Chọn đề khác')}${btn('start',state.drafts[i]?'Làm tiếp':icon('reset')+'Làm lại đề này',true,`data-i="${i}"`)}</div></section>
 <div class="between" id="review-title"><h2 tabindex="-1" class="panel-title">Lời giải</h2>
 <div class="tabs" role="group" aria-label="Lọc lời giải">${['Tất cả',...names].map((t,j)=>`<button data-act="toggle" data-i="${j}" aria-pressed="${mode===j}">${t}</button>`).join('')}</div></div>
 ${items}<div class="tools">${btn('home','Về bộ đề',true)}</div></div>`,!keep)
 if(keep){$('#review-title').scrollIntoView({block:'start'});$('.tabs [aria-pressed=true]').focus({preventScroll:true})}
}
function help(){
 modal('Cách làm bài lớp 9',`<p>${course.help} Mỗi đề có 21 câu, không giới hạn thời gian.</p><ol>
 <li><b>Câu 1–12</b> chọn một đáp án. Mỗi câu đúng được 0,25 điểm.</li>
 <li><b>Câu 13–14</b> chọn Đúng hoặc Sai cho từng ý. Bộ đề tính 0,25 điểm mỗi ý đúng.</li>
 <li><b>Câu 15–18</b> điền kết quả. Mỗi câu đúng được 0,5 điểm. Chấp nhận dấu phẩy hoặc dấu chấm thập phân.</li>
 <li><b>Câu 19–21</b> gõ cả hai ý a và b hoặc tích <b>Đã làm trên giấy</b>. Dùng <b>LaTeX</b> để chèn công thức.</li></ol>
 <p>Chọn <b>Nộp bài</b> để xem điểm trắc nghiệm trên 7. Tự luận chiếm 3 điểm theo cấu trúc đề, chỉ có lời giải để tự đối chiếu.</p>
 <p class="note">${course.advanced?'Đề nâng cao tự soạn.':'Đề 01 phỏng theo đề tham khảo cuối học kỳ I của Hà Tĩnh. Các đề còn lại tự soạn.'} ${ $('#storageNote').textContent }</p>`,btn('close','Đã hiểu',true))
}
document.addEventListener('input',e=>{
 if(e.target.id==='short')respond(e.target.value)
 else if(e.target.id==='work'||e.target.id==='paper')respond($('#work').value)
})

function showHistory(){
 const items=state.history.map((r,index)=>`<button class="history-line" data-act="review" data-i="${index}">${art(r.i)}<span><strong>${title(r.i)} · ${term(r.i)}</strong><p>${stamp(r)}</p></span><span class="history-score">${pts(score(r))}/7</span><span class="badge">Xem bài</span></button>`).join('')
 go('history',`<div class="narrow"><div class="between"><h1 class="panel-title">Kết quả · ${course.name}</h1>${btn('home','Về bộ đề')}</div>
 <p class="note">${doneCount()}/${tests.length} đề đã làm · ${state.history.length} lần nộp bài · Trắc nghiệm tối đa 7 điểm</p>
 ${archiveLinks()}${items||`<div class="empty">${logo}<h2>Chưa có bài đã nộp</h2><p>Nộp bài để xem kết quả và lời giải ở đây nhé!</p><div class="tools">${btn('home','Chọn đề',true)}</div></div>`}</div>`)
}

document.addEventListener('click',e=>{
 const b=e.target.closest('button[data-act]')
 if(!b||b.disabled)return
 const act=b.dataset.act,i=Number(b.dataset.i),d=state.drafts[current]
 switch(act){
  case 'home':home();break
  case 'help':help();break
  case 'close':popup.close();break
  case 'filter':
   if(course.advanced&&location.hash==='#chuyen-toan'&&i!==2){
    try{history.replaceState(null,'',location.pathname+location.search)}catch{}
   }
   state.filter=i;save();home(false);$('.tabs [aria-pressed=true]').focus({preventScroll:true});break
  case 'history':showHistory();break
  case 'topic':start(i,Number(b.dataset.q));break
  case 'test':openTest(i);break
  case 'start':start(i);break
  case 'part':{
   const [start,end]=ranges[i]
   const gap=d.answers.findIndex((_,j)=>j>=start&&j<end&&!complete(d,j))
   drawQuestion(gap<0?start:gap);break
  }
  case 'tf':{
   const flags=(d.answers[d.k]||'----').split('')
   flags[Math.floor(i/2)]='TF'[i%2]
   respond(flags.join(''));break
  }
  case 'insert':{
   const el=$('#short'),v=b.textContent
   if(el.value.length-el.selectionEnd+el.selectionStart+v.length<=el.maxLength)el.setRangeText(v,el.selectionStart,el.selectionEnd,'end')
   el.focus({preventScroll:true});respond(el.value);break
  }
  case 'jump':drawQuestion(i);break
  case 'prev':drawQuestion(d.k-1);break
  case 'next':drawQuestion(d.k+1);break
  case 'answer':respond(String(i));break
  case 'symbol':insertSymbol(symbols[i]);break
  case 'math-tools':{
   const panel=$('#math-tools')
   panel.hidden=!panel.hidden
   b.setAttribute('aria-expanded',String(!panel.hidden))
   break
  }
  case 'template':insertTemplate(i);break
  case 'submit':confirmSubmit();break
  case 'gap':drawQuestion(d.answers.findIndex((_,j)=>!complete(d,j)));break
  case 'finish':finish();break
  case 'review':review(state.history[i]);break
  case 'toggle':review(record,i,true);break
  case 'download':downloadCourse();break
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
window.addEventListener('pageshow',e=>{
 if(e.persisted&&canStore){
  restore()
  if(viewName==='home')home(false)
  if(viewName==='history')showHistory()
 }
})
save()
home(false)

})();
