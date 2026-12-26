(() => {
'use strict'
const {course,tests}=window.LOP8_DATA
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
const studentCommands=new Set(('frac dfrac tfrac sqrt cdot times div pm mp le leq ge geq ne neq approx sim cong simeq backsim equiv in notin subset cup cap emptyset parallel perp angle triangle Delta widehat hat overline vec alpha beta gamma theta pi circ degree infty sin cos tan log sum prod dots ldots cdots right left big Big mid vert lvert rvert lbrace rbrace to rightarrow Rightarrow Leftrightarrow implies iff therefore because quad qquad mathrm text displaystyle').split(' '))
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
 const [type,u,v,z]=spec
 if(type==='table')return `<table class="chart"><caption>${z}</caption><thead><tr>${u.map(x=>'<th scope="col">'+x+'</th>').join('')}</tr></thead><tbody><tr>${v.map(x=>'<td>'+x+'</td>').join('')}</tr></tbody></table>`
 if(type==='bars')return `<figure class="bars"><figcaption>${z}</figcaption>${u.map((x,j)=>`<div><span>${x}</span><span><i style="width:${v[j]*100/Math.max(...v)}%"></i></span><b>${v[j]}</b></div>`).join('')}</figure>`
 const ln=(d,color='#2a5b74',dash=false,fill='none')=>`<path d="${d}" fill="${fill}" stroke="${color}" ${dash?'stroke-dasharray="5 5"':''}/>`
 const hi=d=>ln(d,'#089278'), point=(s,x,y)=>`<text x="${x}" y="${y}" stroke="none" fill="#193e59">${s}</text>`
 const labels=positions=>positions.map(a=>point(...a)).join('')
 const light=d=>ln(d,'#2a5b74',false,'#eff9fd')
 let drawing=''
 switch(type){
 case 'parallel':case 'bisect':{
  let xA=135
  if(type==='bisect'){
   // The side lengths are proportional to u and v.
   const s=176/(u+v),left=s*u,right=s*v,base=88
   xA=150+(left*left-right*right)/(2*base)
   const h=Math.sqrt(left*left-(xA-106)**2),m=130/h
   const xB=150-44*m,xC=150+44*m
   xA=150+(xA-150)*m
   const xD=xB+(xC-xB)*u/(u+v)
   drawing=light(`M${xA} 26L${xB} 156H${xC}Z`)+hi(`M${xA} 26L${xD} 156`)+labels([['A',xA,17],['B',xB-8,177],['C',xC+8,177],['D',xD,177]])
   break
  }
  const r=z??(u==='M'?.5:1/3),y=28+r*126,x=135-r*98,x2=135+r*128
  drawing=light('M135 28L37 154H263Z')+hi(`M${x} ${y} H${x2}`)+labels([['A',135,19],['B',31,175],['C',271,175],[u,x-15,y],[v,x2+15,y]])
  break
 }
 case 'extend':
  drawing=light('M115 28L23 152H203Z')+hi('M69 90H249L203 152M115 28L249 90')+labels([['A',115,19],['B',20,174],['C',206,174],['M',54,90],['N',168,80],['P',264,93]])
  break
 case 'right':
  drawing=light('M74 151V31L234 151Z')+hi('M74 137H88V151')+labels([['A',63,170],['B',65,24],['C',243,167]])
  break
 case 'altitude':case 'median':{
  const r=u??(type==='median'?25/169:9/25),x=40+220*r,y=149-220*Math.sqrt(r*(1-r)),h=type==='median'?150:x
  const dx=(40-x)*.055,dy=(149-y)*.055,ex=(260-x)*.055
  drawing=light(`M40 149H260L${x} ${y}Z`)+hi(`M${x} ${y}L${h} 149 M${x+dx} ${y+dy}l${ex} ${dy}l${-dx} ${-dy}`)+(type==='median'?'':hi(`M${x} 138h11v11`))+labels([['A',x,y-10],['B',33,170],['C',267,170],[type==='median'?'M':'H',h,171]])
  break
 }
 case 'pyramid':
  drawing=light('M145 20L32 139H192L258 100Z')+ln('M32 139L98 100H258M98 100L145 20V120L112 139','#698aa0',true)+hi('M145 20L112 139')+ln('M145 20L192 139')+labels([['A',23,155],['B',198,157],['C',273,105],['D',87,94],['S',145,16],['M',108,160],['O',155,130]])
  break
 case 'parallelogram':
  drawing=light('M69 36H269L231 148H31Z')+hi('M169 36L231 148M69 36L131 148L169 36')+labels([['A',64,26],['B',274,26],['C',235,168],['D',26,168],['M',169,26],['N',131,168]])
  break
 case 'rect':
  drawing=light('M48 36H252V144H48Z')+ln('M48 36L252 144M48 144L252 36')+hi('M150 36V90')+labels([['A',43,26],['B',257,26],['C',257,165],['D',43,165],['M',150,26],['O',150,113]])
  break
 case 'midquad':
  drawing=light('M28 92L172 28L252 92L172 156Z')+ln('M28 92H252M172 28V156','#698aa0',true)+hi('M100 60H212V124H100Z')+labels([['A',15,97],['B',172,18],['C',266,97],['D',172,177],['M',91,51],['N',222,51],['P',221,144],['Q',91,144]])
  break
 case 'trap':
  drawing=light('M78 37H222L258 148H42Z')+hi('M78 37L258 148M222 37L42 148')+labels([['A',72,27],['B',229,27],['C',265,168],['D',35,168],['O',150,72]])
  break
 case 'rhombus':{
  const h=64,w=h/Math.tan(u*Math.PI/180)
  drawing=light(`M${150-w} 92L150 28L${150+w} 92L150 156Z`)+hi(`M${150-w} 92H${150+w}M150 28V156`)+labels([['A',135-w,97],['B',150,19],['C',165+w,97],['D',150,177],['O',163,86]])
  break
 }
 case 'frame':
  drawing=ln('M79 25H221V167H79Z','#bc7e2c',false,'#ffe8ba')+ln('M103 49H197V143H103Z','#158467',false,'#d7f5e0')+ln('M197 96H221m-24 -5v10m24 -10v10')+labels([[u,150,18],[v,250,101]])
  break
 }
 return `<figure class="sketch"><svg viewBox="0 0 300 185" aria-hidden="true" text-anchor="middle" stroke-linecap="round" stroke-linejoin="round" stroke-width="2.4">${drawing}</svg><figcaption>Hình minh họa, không dùng để đo</figcaption></figure>`
}
const display=q=>(q.math?'<div class="formula">'+fmt(q.math,true)+'</div>':'')+figure(q.fig)
const $=s=>document.querySelector(s)
const app=$('#app'), popup=$('#popup'), key=course.key
const filters=['Tất cả',...course.levels]
const section=i=>i<tests.length/2?1:2
const num=i=>String(i+1).padStart(2,'0')
const title=i=>'Đề '+num(i)
const term=i=>filters[section(i)]
const art=i=>{
 const id=course.advanced?i+20:i
 return `<span class="art" style="background:#${colors[id]}">${picture(id)}</span>`
}
const escapeText=s=>String(s).replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('>','&gt;').replaceAll('"','&quot;')
const btn=(act,label,main=false,more='')=>`<button class="btn${main?' primary':''}" data-act="${act}" ${more}>${label}</button>`
const logo=$('.logo').outerHTML.replaceAll('logoColor','emptyLogoColor')
const complete=(d,j)=>d.answers[j].trim()!==''||(j>=6&&d.paper[j])
const answered=d=>d.answers.filter((_,j)=>complete(d,j)).length
const grade=(i,a)=>tests[i].items.slice(0,6).reduce((sum,q,k)=>sum+Number(String(q.correct)===a[k]),0)
const blank=()=>({drafts:{},history:[],filter:0})
let state=blank(),canStore=true
function valid(i,d){
 const a=d?.answers,p=d?.paper
 return Number.isInteger(i)&&i>=0&&i<tests.length&&Array.isArray(a)&&a.length===10&&a.every((x,k)=>typeof x==='string'&&(k<6?/^[0-3]?$/.test(x):x.length<=6000))&&Array.isArray(p)&&p.length===10&&p.every(x=>typeof x==='boolean')
}
function restore(){
try{
 const data=JSON.parse(localStorage.getItem(key))
 if(data){
   state=blank()
   for(const [i,d] of Object.entries(data.drafts||{})){
    if(valid(+i,d)&&Number.isInteger(d.k)&&d.k>=0&&d.k<10&&Number.isFinite(d.time))state.drafts[+i]=d
   }
   state.history=(data.history||[]).filter(r=>valid(r.i,r)&&Number.isFinite(r.time))
   if([0,1,2].includes(data.filter))state.filter=data.filter
 }
}catch{canStore=false}
}
restore()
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
const doneCount=()=>new Set(state.history.map(r=>r.i)).size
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
 const status=d?`<small class="draft-text">${answered(d)}/10 câu</small>`:r?`<small class="score-text">Đúng ${score(r)}/6</small>`:`<small>${term(i)}</small>`
 return `<button class="test" data-act="test" data-i="${i}" aria-label="${title(i)}, ${term(i)}, ${d?'làm tiếp':r?'xem kết quả '+score(r)+' trên 6 câu trắc nghiệm':'bắt đầu'}">
  ${art(i)}<span><strong>${title(i)}</strong>${status}</span><span class="go ${d?'resume':r?'completed':''}">${icon(d?'pen':r?'check':'play')}</span></button>`
}
function home(focus=true){
 const i=suggestion(),d=state.drafts[i],r=latest(i)
 const action=d?'Làm tiếp':r?'Làm lại':'Bắt đầu'
 go('home',`<section class="hero">
 ${$('#landscape').innerHTML}
 <div class="intro"><h1>${course.heading}</h1>
 <p><span>${tests.length} đề</span><b></b><span>6 trắc nghiệm</span><b></b><span>4 tự luận</span></p>
 ${btn('start',icon(d?'pen':r?'reset':'play')+action+' đề '+num(i),true,'data-i="'+i+'"')}</div></section>
 <section aria-labelledby="list-title">
 <div class="toolbar"><div class="row"><h2 id="list-title">Danh sách đề</h2>
 <span class="progress-note">${icon('flag')}${doneCount()}/${tests.length} đề đã làm</span></div>
 <div class="tabs" role="group" aria-label="Lọc theo ${course.advanced?'độ khó':'học kỳ'}">
 ${filters.map((t,j)=>`<button data-act="filter" data-i="${j}" aria-pressed="${state.filter===j}">${t}</button>`).join('')}
 </div></div><div class="deck">${visible().map(tile).join('')}</div></section>`,focus)
}
function modal(heading,content,actions){
 popup.innerHTML=`<button class="close" aria-label="Đóng" data-act="close">${icon('close')}</button><h2 id="modal-title">${heading}</h2>${content}<div class="actions">${actions}</div>`
 popup.showModal()
}
function openTest(i){
 if(state.drafts[i]||!latest(i))return start(i)
 const r=latest(i),all=results(i)
 modal(title(i)+' · '+term(i),`<p>Trắc nghiệm gần nhất <b>${score(r)}/6</b></p><p class="note">${all.length} lần làm · Đúng nhiều nhất ${Math.max(...all.map(score))}/6</p>`,btn('review','Xem bài','',`data-i="${state.history.indexOf(r)}"`)+btn('start','Làm lại',true,`data-i="${i}"`))
}
function start(i){
 current=i
 const d=state.drafts[i]??={answers:Array(10).fill(''),paper:Array(10).fill(false),k:0,time:Date.now()}
 drawQuestion(d.k)
}
const symbols=['²','³','√','×','÷','−','±','⇒','⇔','≠','≤','≥','Δ','∠','∥','⟂','∽']
const letter=n=>'ABCD'[n]
function written(d,k){
 return `<div class="writing">
 <div class="between"><label for="work">Bài làm của em</label><label class="onpaper"><input id="paper" type="checkbox" ${d.paper[k]?'checked':''}>Đã làm trên giấy</label></div>
 <div class="insert" role="group" aria-label="Chèn ký hiệu toán học">${symbols.map((s,j)=>`<button data-act="symbol" data-i="${j}" aria-label="Chèn ${s}">${s}</button>`).join('')}<button class="open-math" data-act="math-tools" aria-controls="math-tools" aria-expanded="false" title="Chèn công thức LaTeX">LaTeX</button></div>
 ${mathTools()}
 <textarea id="work" maxlength="6000" spellcheck="false" rows="5" placeholder="Viết lời giải từng bước hoặc đánh dấu nếu em làm trên giấy." aria-describedby="explain"></textarea>
 <div id="math-preview" hidden></div>
 <p id="explain">Tự đối chiếu với lời giải sau khi nộp. Phần này không tính điểm.</p></div>`
}
function drawQuestion(k){
 const i=current,d=state.drafts[i]
 if(!d||k<0||k>9)return
 d.k=k;d.time=Date.now();save()
 const q=tests[i].items[k]
 const choices=q.options?`<div role="group" aria-label="Chọn một đáp án" class="choices long ${q.options.some(v=>v.replace(/\\(?:frac|mathrm)|[{}()\\^]/g,'').length>=10||v.includes('\\frac{')&&v.length>23)?'full':''}">
  ${q.options.map((v,n)=>`<button class="choice" data-act="answer" data-i="${n}"><span class="letter">${letter(n)}</span><span>${fmt(v,true)}</span></button>`).join('')}</div>`:written(d,k)
 go('quiz',`<div class="narrow">
 <div class="task-top">${art(i)}<div><h1>${title(i)} · ${term(i)}</h1><p>${course.name}</p></div>${btn('home','Về bộ đề')}</div>
 <section class="sheet"><div class="between qhead"><span>Câu ${k+1} / 10</span><span id="completed" aria-live="polite"></span></div>
 <nav class="steps" aria-label="Chọn câu">${tests[i].items.map((_,j)=>`<button data-act="jump" data-i="${j}" ${j===k?'aria-current="step"':''}>${j+1}</button>`).join('')}</nav>
 <div class="question"><div class="kind ${q.options?'':'free'}">${q.options?'Trắc nghiệm':'Tự luận'}<span>·</span>${q.topic}</div>
 <h2 tabindex="-1" id="prompt">${fmt(q.p)}</h2>${display(q)}${choices}</div>
 <div class="actions">${btn('prev','Câu trước',false,k===0?'disabled':'')}
 ${k<9?'<button class="submit" data-act="submit">Nộp bài</button>'+btn('next','Câu tiếp',true):btn('submit','Nộp bài',true)}
 </div></section></div>`,false)
 if(!q.options){$('#work').value=d.answers[k];previewWork()}
 sync()
 window.scrollTo(0,0)
 $('#prompt').focus({preventScroll:true})
}
function sync(){
 const d=state.drafts[current]
 $('#completed').textContent='Đã làm '+answered(d)+'/10 câu'
 app.querySelectorAll('.steps button').forEach((b,i)=>{
  const filled=complete(d,i)
  b.classList.toggle('filled',filled)
  b.setAttribute('aria-label','Câu '+(i+1)+(i<6?', trắc nghiệm':', tự luận')+(filled?', đã làm':', chưa làm'))
 })
 app.querySelectorAll('.choice').forEach((b,i)=>b.setAttribute('aria-pressed',String(String(i)===d.answers[d.k])))
}
function respond(value){
 const d=state.drafts[current]
 d.answers[d.k]=value
 if(d.k>=6){d.paper[d.k]=$('#paper').checked;previewWork()}
 d.time=Date.now();save();sync()
}
function insertSymbol(s){
 const el=$('#work')
 if(el.value.length-el.selectionEnd+el.selectionStart+s.length>el.maxLength)return
 el.setRangeText(s,el.selectionStart,el.selectionEnd,'end')
 el.focus({preventScroll:true});respond(el.value)
}
function confirmSubmit(){
 const d=state.drafts[current],missing=10-answered(d)
 const count=d.answers.slice(0,6).filter(x=>x!=='').length
 const freeCount=answered(d)-count
 if(missing===10)return modal('Chưa có câu nào đã làm','<p>Hãy chọn một đáp án, viết lời giải hoặc đánh dấu câu đã làm trên giấy.</p>',btn('close','Làm bài',true))
 const summary=`<p>Đã làm <b>${count}/6 câu trắc nghiệm</b> và <b>${freeCount}/4 câu tự luận</b>.</p><p>Chỉ chấm 6 câu trắc nghiệm. Sau khi nộp, em có thể xem lời giải của cả 10 câu.</p>`
 if(missing)return modal('Còn '+missing+' câu chưa làm',summary,btn('finish','Vẫn nộp bài')+btn('gap','Làm tiếp',true))
 modal('Nộp bài?',summary,btn('close','Kiểm tra lại')+btn('finish','Nộp bài',true))
}
function finish(){
 const d=state.drafts[current]
 if(!d)return
 const r={i:current,answers:d.answers.slice(),paper:d.paper.slice(),time:Date.now()}
 state.history.unshift(r)
 delete state.drafts[current];save()
 review(r)
}
function reviewCard(q,j,r){
 const a=r.answers[j],auto=!!q.options,ok=auto&&a===String(q.correct)
 const heading=`<div class="between"><b>Câu ${j+1} · ${auto?'Trắc nghiệm':'Tự luận'}</b>${auto?`<span class="badge ${ok?'':'wrong'}">${icon(ok?'check':a?'close':'pen')}${ok?'Đúng':a?'Chưa đúng':'Bỏ trống'}</span>`:'<span class="badge neutral">Tự đối chiếu</span>'}</div>
 <h3>${fmt(q.p)}</h3>${display(q)}`
 const choice=n=>letter(n)+'. '+fmt(q.options[n],true)
 if(auto)return `<article class="review-card">${heading}
 <div class="answer"><span>Em chọn <b>${a!==''?choice(a):'—'}</b></span>
 <span class="key">Đáp án đúng <b>${choice(q.correct)}</b></span></div>
 <p class="feedback">${fmt(q.why)}</p></article>`
 const original=a.trim()?`<div class="own">${studentText(a).html}</div>`:''
 return `<article class="review-card solution">${heading}
 <div class="own-box"><b>Bài làm của em</b>${r.paper[j]?' · Đã làm trên giấy':original?'':' · Chưa làm'}${original}</div>
 <div class="idea"><div>Kỹ thuật suy luận</div><h4>${q.method}</h4><p>${fmt(q.idea)}</p></div>
 <h4>Lời giải từng bước</h4><ol>${q.steps.map(s=>`<li>${fmt(s)}</li>`).join('')}</ol>
 <div class="conclusion"><b>Kết luận</b><p>${fmt(q.result)}</p></div>
 <div class="check-tip"><b>Tự kiểm tra</b><p>${fmt(q.check)}</p></div></article>`
}
function review(r,mode=0,keep=false){
 if(!r)return
 record=r
 const i=r.i,n=score(r),m=r.answers.slice(0,6).filter(x=>x==='').length
 const items=tests[i].items.map((q,j)=>(mode===1&&j>=6||mode===2&&j<6)?'':reviewCard(q,j,r)).join('')
 go('review',`<div class="narrow">
 <section class="result-box"><div class="result-label">${title(i)} · ${term(i)} · ${stamp(r)}</div><h1>Kết quả trắc nghiệm</h1>
 <div class="score" aria-label="Đúng ${n} trên 6 câu trắc nghiệm">${n}/6</div>
 <p class="score-summary">${n} câu đúng · ${6-n-m} câu sai · ${m} câu bỏ trống</p>
 <p class="self-note">4 câu tự luận không tính điểm. Em hãy đối chiếu từng bước với lời giải.</p>
 <div class="tools">${btn('home',icon('grid')+'Chọn đề khác')}${btn('start',state.drafts[i]?'Làm tiếp':icon('reset')+'Làm lại đề này',true,`data-i="${i}"`)}</div></section>
 <div class="between" id="review-title"><h2 tabindex="-1" class="panel-title">Lời giải</h2>
 <div class="tabs" role="group" aria-label="Lọc lời giải">${['Tất cả','Trắc nghiệm','Tự luận'].map((t,j)=>`<button data-act="toggle" data-i="${j}" aria-pressed="${mode===j}">${t}</button>`).join('')}</div></div>
 ${items}<div class="tools">${btn('home','Về bộ đề',true)}</div></div>`,!keep)
 if(keep){$('#review-title').scrollIntoView({block:'start'});$('.tabs [aria-pressed=true]').focus({preventScroll:true})}
}
function help(){
 modal('Cách làm bài lớp 8',`<ol><li>${course.help} Mỗi đề có 10 câu, không giới hạn thời gian.</li>
 <li><b>Câu 1–6</b> chọn một đáp án A, B, C hoặc D. Em có thể sửa trước khi nộp.</li>
 <li><b>Câu 7–10</b> gõ lời giải hoặc tích <b>Đã làm trên giấy</b>. Chọn <b>LaTeX</b> để chèn mẫu công thức và xem trước. Em vẫn có thể gõ phân số theo dạng a/b.</li>
 <li><b>Nộp bài</b> để biết số câu trắc nghiệm đúng trên 6. Tự luận không tính điểm. Chọn <b>Tự luận</b> trong phần lời giải để xem hướng suy luận và tự kiểm tra.</li>
 <li>Vào <b>Kết quả</b> để xem lại bài đã nộp.</li></ol>
 <p class="note">Đề luyện tập tự soạn. ${ $('#storageNote').textContent } Không đồng bộ giữa các thiết bị.</p>`,btn('close','Đã hiểu',true))
}
document.addEventListener('input',e=>{if(e.target.id==='work'||e.target.id==='paper')respond($('#work').value)})
function showHistory(){
 const items=state.history.map((r,index)=>`<button class="history-line" data-act="review" data-i="${index}">${art(r.i)}<span><strong>${title(r.i)} · ${term(r.i)}</strong><p>${stamp(r)}</p></span><span class="history-score">${score(r)}/6</span><span class="badge">Xem bài</span></button>`).join('')
 go('history',`<div class="narrow"><div class="between"><h1 class="panel-title">Kết quả · ${course.name}</h1>${btn('home','Về bộ đề')}</div>
 <p class="note">${doneCount()}/${tests.length} đề đã làm · ${state.history.length} lần nộp bài · Chỉ chấm 6 câu trắc nghiệm</p>
 ${items||`<div class="empty">${logo}<h2>Chưa có bài đã nộp</h2><p>Nộp bài để xem kết quả và lời giải ở đây nhé!</p><div class="tools">${btn('home','Chọn đề',true)}</div></div>`}</div>`)
}

document.addEventListener('click',e=>{
 const b=e.target.closest('button[data-act]')
 if(!b||b.disabled)return
 const act=b.dataset.act,i=Number(b.dataset.i),d=state.drafts[current]
 switch(act){
  case 'home':home();break
  case 'help':help();break
  case 'close':popup.close();break
  case 'filter':state.filter=i;save();home(false);$('.tabs [aria-pressed=true]').focus({preventScroll:true});break
  case 'history':showHistory();break
  case 'test':openTest(i);break
  case 'start':start(i);break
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
  case 'download':downloadCourse(b);break
 }
})
async function downloadCourse(button){
 if(window.vuontoanExportHTML)return window.vuontoanExportHTML(course.download,button)
}
$('#nav-home').insertAdjacentHTML('afterbegin',icon('grid'))
$('#nav-history').insertAdjacentHTML('afterbegin',icon('award'))
$('.help').innerHTML=icon('help')
$('footer button').insertAdjacentHTML('afterbegin',icon('download'))
if(!window.vuontoanCanExport)$('footer button').remove()
if(location.protocol==='file:'){
 if(location.pathname.split('/').pop().startsWith('vuon-toan-')){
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
