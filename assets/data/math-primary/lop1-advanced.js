(() => {
'use strict'
const course={"grade": 1, "advanced": true, "key": "vuontoan.grade1.advanced.2026.v1", "levels": ["Trung bình khó", "Khó"], "heading": "Toán nâng cao <span>lớp 1</span>", "name": "Toán nâng cao lớp 1", "help": "Chọn mức <b>Trung bình khó</b> hoặc <b>Khó</b>. Mỗi mức có 10 đề. Em có thể dùng giấy nháp để tìm quy luật và thử đáp án.", "download": "vuon-toan-nang-cao-lop-1.html"}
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
// Tiện ích dùng cho hai bộ đề nâng cao.
const Q=(prompt,display,answer,why,options=null,unit='')=>({prompt,display,answer:String(answer),why,options:options&&options.map(String),unit})
const fmt=x=>String(x).replace(/\B(?=(\d{3})+(?!\d))/g,' ')
const eq=s=>'<div class="equation">'+s.replace(/\d+/g,fmt).replaceAll('?', '<span class="blank" aria-label="ô trống">?</span>')+'</div>'
const written=(prompt,answer,unit,why,display='')=>Q(prompt,display,answer,why,null,unit)
function pick(prompt,answer,others,why,display=''){
 const opts=[answer,...others].map(fmt)
 let h=79
 for(const ch of prompt+display+opts.join(' '))h=(Math.imul(h,31)+ch.charCodeAt(0))>>>0
 for(let i=opts.length-1;i>0;i--){
  h=(Math.imul(h,1664525)+1013904223)>>>0
  const j=(h>>>13)%(i+1)
  ;[opts[i],opts[j]]=[opts[j],opts[i]]
 }
 return Q(prompt,display,fmt(answer),why,opts)
}
const tiles=(arr,cls='')=>`<div class="number-series ${cls}">${arr.map(n=>n==='?'?'<span class="blank">?</span>':'<span>'+fmt(n)+'</span>').join('')}</div>`
function stepsPuzzle(start,x,y,missing=6){
 const a=[start]
 for(let i=1;i<=6;i++)a.push(a.at(-1)+(i%2?x:y))
 const step=k=>k<0?'bớt '+(-k):'thêm '+k
 return Q('Tìm số còn thiếu theo quy luật.',tiles(a.map((v,i)=>i===missing?'?':v),'alternating'),a[missing],`Lần lượt ${step(x)} rồi ${step(y)} và lặp lại. Dãy số là ${a.map(fmt).join(', ')}.`)
}
function pyramid(a,b,c,gap){
 const values=[a,b,c,a+b,b+c,a+b+b+c]
 const shown=values.slice()
 shown[gap]='?'
 if(gap===0)shown[3]=''
 if(gap===2)shown[4]=''
 const wall=[shown.slice(5),shown.slice(3,5),shown.slice(0,3)].map(arr=>tiles(arr,'brick')).join('')
 const left=a+b,right=b+c,cap=left+right
 const why=gap===5?`Hàng giữa có ${a} + ${b} = ${left} và ${b} + ${c} = ${right}. Ô trên cùng là ${left} + ${right} = ${cap}.`:
 gap===0?`Ô bên trái hàng giữa là ${cap} − ${right} = ${left}. Số cần tìm là ${left} − ${b} = ${a}.`:
 `Ô bên phải hàng giữa là ${cap} − ${left} = ${right}. Số cần tìm là ${right} − ${b} = ${c}.`
 const answer=values[gap]
 return pick('Mỗi ô trên bằng tổng hai ô ngay dưới. Số nào thay cho dấu hỏi?',answer,[answer-1,answer+1],why,`<div class="pyramid">${wall}</div>`)
}
function rotateSet(list,rotation){
 // Xen kẽ các dạng bài, giữ bài toán tổng hợp ở cuối mỗi đề.
 return list.slice(rotation,9).concat(list.slice(0,rotation),list[9])
}
function digitDuo(t,u,subtract){
 const ans=t*10+u
 const sum=+t+u
 const prompt=subtract?`Chữ số hàng chục là ${t}. Tổng hai chữ số là ${sum}. Đó là số nào?`:
   `Chữ số hàng đơn vị là ${u}. Chữ số hàng chục ${t>u?'lớn hơn':'bé hơn'} chữ số hàng đơn vị ${Math.abs(t-u)}. Tìm số đó.`
 const why=subtract?`Chữ số hàng đơn vị là ${sum} − ${t} = ${u}.`:`Chữ số hàng chục là ${u} ${t>u?'+':'−'} ${Math.abs(t-u)} = ${t}.`
 return pick(prompt,ans,[u*10+t,t*10+(u<9?u+1:u-1)],why+` Số có ${t} chục và ${u} đơn vị là ${ans}.`)
}
function digitCards(a,b,c,hard){
 const low=Math.min(a,b,c),high=Math.max(a,b,c),mid=a+b+c-low-high
 const target=high*10+mid,small=low*10+mid
 const ans=hard?target-small:target
 const why=`Số lớn nhất là ${target} vì chọn ${high} làm hàng chục và ${mid} làm hàng đơn vị.`+(hard?` Số bé nhất là ${small}. Hiệu là ${target} − ${small} = ${ans}.`:'')
 return written('Chọn hai thẻ khác nhau để ghép số có hai chữ số. '+(hard?'Số lớn nhất và số bé nhất ghép được hơn kém nhau bao nhiêu?':'Số lớn nhất ghép được là số nào?'),ans,'',why,tiles([a,b,c],'digitcards'))
}
function rank1(left,right,variant){
 if(variant===0)return written(`Mai đang xếp hàng. Có ${left} bạn đứng trước Mai và ${right} bạn đứng sau Mai. Hàng có tất cả mấy bạn?`,left+right+1,'bạn',`Tính cả Mai nữa, có ${left} + 1 + ${right} = ${left+right+1} (bạn).`)
 if(variant===1)return pick(`An đứng thứ ${left} tính từ đầu hàng và thứ ${right} tính từ cuối hàng. Hàng có mấy bạn?`,left+right-1,[left+right,left+right-2],`Có ${left-1} bạn trước An và ${right-1} bạn sau An. Tính cả An là ${left-1} + 1 + ${right-1} = ${left+right-1} (bạn).`)
 return written(`Trong hàng, Tú đứng thứ ${left}, Hòa đứng thứ ${right} tính từ đầu. Có bao nhiêu bạn đứng giữa Tú và Hòa?`,right-left-1,'bạn',`Không đếm Tú và Hòa. Từ vị trí ${left+1} đến vị trí ${right-1} có ${right} − ${left} − 1 = ${right-left-1} (bạn).`)
}
function fruitCode(x,y,i,hard){
 const f=picture(i,'object'),g=picture((i+3)%20,'object')
 const row=(a,b,c)=>`<div class="fruitline">${a}<b>+</b>${b}<b>=</b>${c}</div>`
 const form=row(f,f,2*x)+row(f,g,x+y)+(hard?row(g,g,'?'):row(g,1,'?'))
 const why=`Hình thứ nhất là ${x} vì ${x} + ${x} = ${2*x}. Hình thứ hai là ${x+y} − ${x} = ${y}. Vậy ${y} + ${hard?y:1} = ${hard?2*y:y+1}.`
 return Q('Hai hình giống nhau có cùng giá trị. Số nào cần điền ở hàng cuối?',`<div class="fruitmath">${form}</div>`,hard?2*y:y+1,why)
}
function exactGap(a,op,b,delta){
 const n=op==='+'?a+b:a-b
 const ans=n+delta
 return written(`Số ${delta===1?'bé nhất lớn hơn':'lớn nhất bé hơn'} kết quả phép tính dưới đây là số nào?`,ans,'',`${a} ${op} ${b} = ${n}. Số liền ${delta===1?'sau':'trước'} ${n} là ${ans}.`,eq(`${a} ${op} ${b}`))
}
function balance1(a,b,c,minus){
 const total=a+b,answer=minus?total+c:total-c
 const op=minus?'−':'+'
 return pick('Chọn số để hai bên bằng nhau.',answer,[answer-1,answer+1],`Bên trái là ${a} + ${b} = ${total}. Vậy số cần điền là ${total} ${minus?'+':'−'} ${c} = ${answer}.`,eq(`${a} + ${b} = ? ${op} ${c}`))
}
function secret1(x,add,sub){
 const n=x+add-sub
 return Q(`Bé nghĩ một số. Cộng số đó với ${add} rồi trừ đi ${sub} thì được ${n}. Bé nghĩ số nào?`,'',x,`Làm ngược lại: ${n} + ${sub} = ${x+add}, rồi ${x+add} − ${add} = ${x}.`)
}
function weekday1(k,delta){
 const labels=['Thứ hai','Thứ ba','Thứ tư','Thứ năm','Thứ sáu','Thứ bảy','Chủ nhật']
 const x=(k+delta+7)%7
 const walk=Array.from({length:Math.abs(delta)},(_,j)=>labels[(k+Math.sign(delta)*(j+1)+7)%7].toLowerCase())
 return pick(`Hôm nay là ${labels[k].toLowerCase()}. ${delta>0?'Sau '+delta+' ngày nữa':-delta+' ngày trước'} là thứ mấy?`,labels[x],[labels[(x+6)%7],labels[(x+1)%7]],`Từ ${labels[k].toLowerCase()}, đếm ${delta>0?'tiến':'lùi'} ${Math.abs(delta)} ngày: ${walk.join(', ')}.`)
}
function time1(start,advance,delay){
 const end=start+advance+delay
 return written(`Sáng nay, Huy bắt đầu đọc sách lúc ${start} giờ. Bạn đọc ${advance} giờ rồi chơi cờ ${delay} giờ. Huy chơi cờ xong lúc mấy giờ?`,end,'giờ',`Huy đọc xong lúc ${start} + ${advance} = ${start+advance} (giờ). Huy chơi cờ xong lúc ${start+advance} + ${delay} = ${end} (giờ).`)
}
function jump1(start,a,b){
 const x=start+a-b
 const route=`<div class="trail"><span>${start}</span><b>+ ${a}</b><span>?</span><b>− ${b}</b><span class="end">★</span></div>`
 return pick('Đi từ trái sang phải. Ngôi sao ứng với số nào?',x,[x-1,x+1],`Đến ô giữa: ${start} + ${a} = ${start+a}. Đến ngôi sao: ${start+a} − ${b} = ${x}.`,route)
}
function cross1(n,step,a){
 const final=n-step+a
 return pick(`Một hộp có ${n} viên bi. Hà lấy ra ${step} viên, sau đó bỏ vào ${a} viên. Số bi trong hộp thay đổi thế nào?`,a>step?'Tăng '+(a-step)+' viên':'Giảm '+(step-a)+' viên',[a>step?'Giảm '+(a-step)+' viên':'Tăng '+(step-a)+' viên','Không đổi'],`Còn ${n} − ${step} + ${a} = ${final} (viên). So với lúc đầu, số bi ${a>step?'tăng':'giảm'} ${Math.abs(a-step)} viên.`)
}
function fillPair(n,share){
 const low=n-share,high=n+share
 return written(`Đĩa đỏ có ${high} quả nho. Đĩa xanh có ${low} quả nho. Chuyển mấy quả từ đĩa đỏ sang đĩa xanh thì hai đĩa bằng nhau?`,share,'quả',`Mỗi lần chuyển 1 quả, chênh lệch giảm 2 quả. Chuyển ${share} quả thì đĩa đỏ còn ${high} − ${share} = ${n}, đĩa xanh có ${low} + ${share} = ${n} (quả).`)
}
function countDigits(lo,hi,d){
 const hits=[]
 for(let i=lo;i<=hi;i++)for(const ch of String(i))if(ch===String(d))hits.push(i)
 const numbers=[...new Set(hits)]
 const double=hits.find((n,i)=>hits[i-1]===n)
 const hint=double?' Riêng số '+double+' có hai chữ số '+d+'.':''
 return written(`Viết lần lượt các số từ ${lo} đến ${hi}. Em viết chữ số ${d} mấy lần?`,hits.length,'lần',`Các số có chữ số ${d} là ${numbers.join(', ')}.${hint} Có tất cả ${hits.length} lần.`)
}
function hiddenShapes(a,b){
 const answer=a+b
 const iconA='<span class="circle-symbol"></span>',iconB='<span class="square-symbol"></span>'
 const method=`Hình tròn là ${a} vì ${a+2} − 2 = ${a}. Hình vuông là ${b} vì ${b-1} + 1 = ${b}. Tổng là ${a} + ${b} = ${answer}.`
 return pick('Mỗi hình thay cho một số. Tìm tổng hai số đó.',answer,[answer+2,answer-1],method,`<div class="fruitmath"><div class="fruitline">${iconA} + 2 = ${a+2}</div><div class="fruitline">${iconB} − 1 = ${b-1}</div><div class="fruitline">${iconA} + ${iconB} = ?</div></div>`)
}
const challenges1=[
 written('Trên cành có 8 con chim. Một số con bay đi, rồi 2 con bay tới. Bây giờ có 7 con. Hỏi lúc đầu mấy con đã bay đi?',3,'con chim','Trước khi 2 con bay tới có 7 − 2 = 5 (con). Số chim bay đi là 8 − 5 = 3 (con).'),
 written('Một cây bút dài hơn cục tẩy 11 cm. Cục tẩy dài 4 cm. Chiếc thước dài hơn cây bút 3 cm. Thước dài bao nhiêu?',18,'cm','Bút dài 4 + 11 = 15 (cm). Thước dài 15 + 3 = 18 (cm).'),
 written('Xe có 26 khách. Đến bến, 5 khách xuống xe và 7 khách lên xe. Bây giờ trên xe có bao nhiêu khách?',28,'khách','Sau khi 5 khách xuống còn 26 − 5 = 21 (khách). Có thêm 7 khách là 21 + 7 = 28 (khách).'),
 written('Trong hộp có 19 bút gồm 6 bút đỏ, 3 bút xanh và một số bút đen. Có mấy bút đen?',10,'bút đen','Bút đỏ và xanh có 6 + 3 = 9 (bút). Có 19 − 9 = 10 (bút đen).'),
 written('Tuấn có 12 thẻ. Lan có nhiều hơn Tuấn 3 thẻ. Cả hai bạn có mấy thẻ?',27,'thẻ','Lan có 12 + 3 = 15 (thẻ). Hai bạn có 12 + 15 = 27 (thẻ).'),
 written('Mẹ cho Na thêm 5 quả táo. Na ăn 2 quả thì còn 16 quả. Trước khi mẹ cho, Na có mấy quả táo?',13,'quả táo','Trước khi ăn có 16 + 2 = 18 (quả). Trước khi mẹ cho có 18 − 5 = 13 (quả).'),
 written('Có 27 quyển vở. An lấy 10 quyển, Bình lấy ít hơn An 2 quyển. Hai bạn lấy tất cả mấy quyển vở?',18,'quyển vở','Bình lấy 10 − 2 = 8 (quyển). Hai bạn lấy 10 + 8 = 18 (quyển).'),
 written('Một đoạn dây dài 38 cm. Bố cắt đi hai đoạn dài 12 cm và 6 cm. Đoạn dây còn lại dài mấy xăng-ti-mét?',20,'cm','Đã cắt 12 + 6 = 18 (cm). Còn lại 38 − 18 = 20 (cm).'),
 written('Có 6 viên bi đỏ, 2 viên bi xanh. Cần thêm mấy viên bi xanh để số bi xanh bằng số bi đỏ?',4,'viên bi','Để có 6 viên bi xanh, cần thêm 6 − 2 = 4 (viên).'),
 written('An đọc từ trang 11 đến hết trang 18. An đọc mấy trang sách?',8,'trang','Tính cả trang 11 và trang 18. Các trang là 11, 12, 13, 14, 15, 16, 17, 18. Có 8 trang.'),
 written('Hộp có 4 bóng đỏ và 5 bóng vàng. Không nhìn vào hộp, cần lấy ít nhất mấy bóng để chắc chắn có bóng đỏ?',6,'quả bóng','Có thể 5 bóng lấy đầu tiên đều là bóng vàng. Bóng thứ 6 chắc chắn là bóng đỏ.'),
 written('Có 9 bạn đứng thành một hàng. Linh đứng chính giữa. Có mấy bạn đứng trước Linh?',4,'bạn','Bỏ Linh ra còn 8 bạn. Có 4 bạn trước và 4 bạn sau vì 4 + 4 = 8.'),
 written('Bé có hai túi kẹo. Túi thứ nhất có 14 chiếc, túi thứ hai ít hơn 3 chiếc. Bé ăn 4 chiếc. Cả hai túi còn mấy chiếc kẹo?',21,'chiếc kẹo','Túi thứ hai có 14 − 3 = 11 (chiếc). Sau khi ăn còn 14 + 11 − 4 = 21 (chiếc).'),
 written('Một hàng có 8 cây. Giữa hai cây liền nhau có 1 chậu hoa. Hỏi có bao nhiêu chậu hoa?',7,'chậu hoa','Từ cây thứ hai, mỗi cây tạo thêm một khoảng. Có 8 − 1 = 7 khoảng, vậy có 7 chậu.'),
 written('Sáng nay cửa hàng bán 23 cái bánh. Chiều bán ít hơn sáng 11 cái. Sau hai buổi, cửa hàng còn 4 cái. Lúc đầu có mấy cái bánh?',39,'cái bánh','Buổi chiều bán 23 − 11 = 12 (cái). Lúc đầu có 23 + 12 + 4 = 39 (cái).'),
 written('Có hai số liền nhau. Cộng hai số được 9. Số bé là số nào?',4,'','Thử các cặp liền nhau. Ta có 3 + 4 = 7, 4 + 5 = 9. Cặp cần tìm là 4 và 5.'),
 written('Trong 17 bạn có 9 bạn đội mũ, 7 bạn đeo kính, 3 bạn vừa đội mũ vừa đeo kính. Có mấy bạn vừa không đội mũ vừa không đeo kính?',4,'bạn','Chỉ đeo kính có 7 − 3 = 4 (bạn). Có mũ hoặc kính là 9 + 4 = 13 (bạn). Số bạn không đội mũ và không đeo kính là 17 − 13 = 4 (bạn).'),
 written('Bình có 8 ngôi sao. Bình cho Hà 3 ngôi sao thì hai bạn có số sao bằng nhau. Lúc đầu Hà có mấy ngôi sao?',2,'ngôi sao','Sau khi cho, Bình còn 8 − 3 = 5 (sao). Hà cũng có 5 sao sau khi nhận, nên lúc đầu có 5 − 3 = 2 (sao).'),
 written('Một con ốc ở chân cột cao 7 cm. Mỗi ngày ốc bò lên 3 cm, mỗi đêm tụt 1 cm. Đến ngày thứ mấy ốc chạm đỉnh?',3,'','Sau đêm đầu ở 2 cm, sau đêm thứ hai ở 4 cm. Ngày thứ ba ốc lên 4 + 3 = 7 (cm) và chạm đỉnh.'),
 written('Trên bàn có 10 chiếc thẻ ghi các số từ 1 đến 10, mỗi số một thẻ. Lấy đi các thẻ ghi số bé hơn 4 và các thẻ ghi số lớn hơn 8. Còn lại mấy thẻ?',5,'thẻ','Các thẻ còn lại ghi số 4, 5, 6, 7, 8. Đếm được 5 thẻ.')
]
// Đề 01–10 • Trung bình khó
const tests=[
 [stepsPuzzle(1,2,1),digitDuo(4,3,false),pyramid(2,1,4,5),rank1(3,5,0),fruitCode(2,3,0,false),exactGap(23,'+',14,1),balance1(12,6,5,false),weekday1(0,2),jump1(31,6,3)],
 [digitCards(4,1,8,false),stepsPuzzle(10,1,2),hiddenShapes(5,3),secret1(12,5,3),rank1(4,5,1),cross1(15,4,7),pyramid(1,2,3,5),weekday1(5,3),balance1(25,3,6,false)],
 [pyramid(4,2,1,5),stepsPuzzle(20,10,1),digitDuo(6,2,true),rank1(2,9,2),fruitCode(4,5,1,false),time1(7,1,2),jump1(23,14,16),exactGap(47,'−',22,-1),fillPair(6,2)],
 [digitCards(7,5,3,false),secret1(21,7,4),stepsPuzzle(10,-2,1),pyramid(3,2,3,5),balance1(31,8,4,false),hiddenShapes(2,6),rank1(6,3,0),weekday1(2,-2),cross1(28,6,3)],
 [fruitCode(3,1,2,false),rank1(5,3,1),stepsPuzzle(13,2,-1),exactGap(64,'−',31,1),digitDuo(3,6,false),pyramid(3,1,2,5),jump1(42,16,25),weekday1(3,4),secret1(32,5,12)],
 [hiddenShapes(4,5),stepsPuzzle(2,1,2),digitCards(9,4,2,false),pyramid(2,3,1,5),rank1(3,8,2),balance1(21,16,4,false),weekday1(1,3),exactGap(52,'+',16,-1),fillPair(7,3)],
 [digitDuo(5,4,true),rank1(5,2,0),pyramid(1,3,2,5),cross1(17,5,4),stepsPuzzle(3,10,2),secret1(41,14,23),fruitCode(1,4,6,false),weekday1(4,-3),balance1(52,7,6,false)],
 [stepsPuzzle(19,-3,1),pyramid(4,1,3,5),digitCards(2,8,6,false),exactGap(36,'+',12,1),rank1(5,5,1),hiddenShapes(6,2),jump1(63,15,24),time1(6,2,1),countDigits(9,14,1)],
 [cross1(46,4,6),weekday1(6,2),rank1(1,8,2),secret1(53,6,25),digitDuo(7,1,true),pyramid(2,2,4,5),stepsPuzzle(12,3,1),balance1(43,24,5,false),fruitCode(3,6,7,false)],
 [stepsPuzzle(4,2,3),digitCards(6,1,5,false),pyramid(5,1,1,5),countDigits(2,25,2),balance1(32,15,12,false),weekday1(0,-2),hiddenShapes(2,7),jump1(55,13,27),fillPair(5,4)],
 // Đề 11–20 • Khó
 [pyramid(3,2,1,0),stepsPuzzle(11,3,-1,4),digitCards(5,2,7,true),rank1(6,4,1),fruitCode(3,2,4,true),balance1(21,5,3,true),countDigits(13,33,3),weekday1(5,-4),fillPair(15,3)],
 [digitDuo(2,7,false),secret1(51,16,34),pyramid(4,1,2,2),cross1(58,14,11),hiddenShapes(12,5),stepsPuzzle(34,-2,3,3),balance1(42,4,12,true),time1(6,3,2),countDigits(1,30,2)],
 [stepsPuzzle(63,5,-3,5),digitCards(3,8,1,true),rank1(12,19,2),pyramid(5,2,1,0),fruitCode(4,3,8,true),secret1(24,32,15),balance1(30,27,12,true),countDigits(1,25,1),fillPair(24,4)],
 [digitDuo(8,2,false),pyramid(2,3,2,2),cross1(67,25,14),weekday1(1,5),stepsPuzzle(45,2,-3,2),exactGap(42,'+',35,-1),hiddenShapes(13,6),rank1(12,5,1),secret1(63,15,32)],
 [countDigits(20,44,4),fruitCode(1,5,9,true),digitCards(4,7,9,true),pyramid(3,1,4,0),stepsPuzzle(76,-5,3,4),balance1(41,14,23,true),weekday1(4,6),jump1(42,35,16),fillPair(16,2)],
 [rank1(11,18,2),hiddenShapes(22,7),stepsPuzzle(28,10,-2,3),pyramid(2,1,5,2),digitDuo(4,5,true),secret1(55,13,26),cross1(57,22,14),countDigits(28,40,3),weekday1(2,-5)],
 [digitCards(8,6,3,true),stepsPuzzle(32,4,-2,5),fruitCode(2,4,10,true),pyramid(1,4,1,0),rank1(14,4,1),balance1(12,23,44,true),weekday1(6,4),fillPair(25,5),secret1(36,42,24)],
 [exactGap(97,'−',41,1),pyramid(1,2,5,2),stepsPuzzle(58,-4,2,4),countDigits(7,37,7),digitDuo(5,9,false),hiddenShapes(31,6),balance1(33,22,14,true),time1(7,2,2),cross1(78,34,21)],
 [stepsPuzzle(12,5,-2,2),rank1(21,28,2),digitCards(2,4,6,true),pyramid(4,2,2,0),secret1(42,37,25),fruitCode(5,3,11,true),fillPair(35,4),weekday1(3,-6),balance1(42,16,21,true)],
 [countDigits(11,41,1),weekday1(0,5),stepsPuzzle(67,-3,1,3),pyramid(2,2,3,2),digitDuo(6,3,true),hiddenShapes(42,7),balance1(24,32,13,true),rank1(13,6,1),secret1(21,46,34)]
].map((set,i)=>[...set,challenges1[i]])
const $=s=>document.querySelector(s)
const app=$('#app'), popup=$('#popup'), key=course.key
const filters=['Tất cả',...course.levels]
const maxDigits=course.grade===3?6:3
const section=i=>course.advanced?(i<10?1:2):course.grade===1?(i%20<10?1:2):(i<20?1:2)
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
const answered=a=>a.filter(x=>x!=='').length
const grade=(i,a)=>tests[i].reduce((sum,q,k)=>sum+Number(q.answer===a[k]),0)
const blank=()=>({drafts:{},history:[],filter:0})
let state=blank(),canStore=true
function valid(i,a){
 return Number.isInteger(i)&&i>=0&&i<tests.length&&Array.isArray(a)&&a.length===10&&a.every((x,k)=>typeof x==='string'&&(x===''||(tests[i][k].options?.includes(x)??(x.length<=maxDigits&&/^\d+$/.test(x)))))
}
function restore(){
try{
 const data=JSON.parse(localStorage.getItem(key))
 if(data){
   state=blank()
   for(const [i,d] of Object.entries(data.drafts||{})){
    if(valid(+i,d.answers)&&Number.isInteger(d.k)&&d.k>=0&&d.k<10&&Number.isFinite(d.time))state.drafts[+i]=d
   }
   state.history=(data.history||[]).filter(r=>valid(r.i,r.answers)&&Number.isFinite(r.time))
   if([0,1,2].includes(data.filter))state.filter=data.filter
 }
}catch{canStore=false}
}
restore()
function save(){
 if(canStore){
  try{localStorage.setItem(key,JSON.stringify(state))}catch{canStore=false}
 }
 $('#storageNote').textContent=canStore?'Bài làm và điểm được lưu trên trình duyệt này.':'Bài làm chỉ được giữ khi trang còn mở.'
 if(!canStore)$('#notice').innerHTML='<p class="message">Trình duyệt đang chặn lưu bài. Hãy giữ trang mở để tiếp tục.</p>'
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
 const status=d?`<small class="draft-text">${answered(d.answers)}/10 câu</small>`:r?`<small class="score-text">${score(r)}/10 điểm</small>`:`<small>${term(i)}</small>`
 return `<button class="test" data-act="test" data-i="${i}" aria-label="${title(i)}, ${term(i)}, ${d?'làm tiếp':r?'xem kết quả '+score(r)+' điểm':'bắt đầu'}">
  ${art(i)}<span><strong>${title(i)}</strong>${status}</span><span class="go ${d?'resume':r?'completed':''}">${icon(d?'pen':r?'check':'play')}</span></button>`
}
function home(focus=true){
 const i=suggestion(),d=state.drafts[i],r=latest(i)
 const action=d?'Làm tiếp':r?'Làm lại':'Bắt đầu'
 go('home',`<section class="hero">
 ${$('#landscape').innerHTML}
 <div class="intro"><h1>${course.heading}</h1>
 <p><span>${tests.length} đề kiểm tra</span><b></b><span>10 câu mỗi đề</span><b></b><span>Thang điểm 10</span></p>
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
 modal(title(i)+' · '+term(i),`<p>Điểm lần gần nhất <b>${score(r)}/10</b></p><p class="note">${all.length} lần làm · Điểm cao nhất ${Math.max(...all.map(score))}/10</p>`,btn('review','Xem bài','',`data-i="${state.history.indexOf(r)}"`)+btn('start','Làm lại',true,`data-i="${i}"`))
}
function start(i){
 current=i
 const d=state.drafts[i]??={answers:Array(10).fill(''),k:0,time:Date.now()}
 drawQuestion(d.k)
}
function drawQuestion(k){
 const i=current,d=state.drafts[i]
 if(!d||k<0||k>9)return
 d.k=k;d.time=Date.now();save()
 const q=tests[i][k]
 const choices=q.options?`<div role="group" aria-label="Chọn một đáp án" class="choices ${q.options.length===4?'long':q.options.some(x=>x.length>6)?'wide':''}">
  ${q.options.map((v,n)=>`<button class="choice" data-act="answer" data-i="${n}">${escapeText(v)}</button>`).join('')}</div>`:
 `<div class="num-entry"><input id="digits" type="text" inputmode="none" pattern="[0-9]*" maxlength="${maxDigits}" autocomplete="off" aria-label="Điền đáp án bằng số" placeholder="?" value="${d.answers[k]}">${q.unit?'<span>'+q.unit+'</span>':''}</div>
 <div class="keypad" role="group" aria-label="Bàn phím số">
 ${[1,2,3,4,5,6,7,8,9,0].map(n=>`<button data-act="digit" data-i="${n}">${n}</button>`).join('')}
 <button class="erase" aria-label="Xóa một chữ số" data-act="erase"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M9 4h13v16H9L2 12ZM12 9l6 6m0-6-6 6"/></svg>Xóa</button></div>`
 go('quiz',`<div class="narrow">
 <div class="task-top">${art(i)}<div><h1>${title(i)} · ${term(i)}</h1><p>Lớp ${course.grade} · 1 điểm/câu</p></div>${btn('home','Về bộ đề')}</div>
 <section class="sheet"><div class="between qhead"><span>Câu ${k+1} / 10</span><span id="completed" aria-live="polite"></span></div>
 <nav class="steps" aria-label="Chọn câu">${tests[i].map((_,j)=>`<button data-act="jump" data-i="${j}" ${j===k?'aria-current="step"':''}>${j+1}</button>`).join('')}</nav>
 <div class="question"><h2 tabindex="-1" id="prompt">${q.prompt}</h2>${q.display}${choices}</div>
 <div class="actions">${btn('prev','Câu trước',false,k===0?'disabled':'')}
 ${k<9?'<button class="submit" data-act="submit">Nộp bài</button>'+btn('next','Câu tiếp',true):btn('submit','Nộp bài',true)}
 </div></section></div>`,false)
 sync()
 window.scrollTo(0,0)
 $('#prompt').focus({preventScroll:true})
}
function sync(){
 const d=state.drafts[current],q=tests[current][d.k]
 $('#completed').textContent='Đã làm '+answered(d.answers)+'/10 câu'
 app.querySelectorAll('.steps button').forEach((b,i)=>{
  const filled=d.answers[i]!==''
  b.classList.toggle('filled',filled)
  b.setAttribute('aria-label','Câu '+(i+1)+(filled?', đã trả lời':', chưa trả lời'))
 })
 app.querySelectorAll('.choice').forEach((b,i)=>b.setAttribute('aria-pressed',String(q.options[i]===d.answers[d.k])))
}
function respond(value){
 const d=state.drafts[current]
 if($('#digits')){
  value=value.replace(/[^0-9]/g,'').slice(0,maxDigits)
  if(value.length)value=String(Number(value))
  $('#digits').value=value
 }
 d.answers[d.k]=value
 d.time=Date.now();save();sync()
}
function confirmSubmit(){
 const d=state.drafts[current],missing=10-answered(d.answers)
 if(missing===10)return modal('Em chưa trả lời câu nào','<p>Hãy chọn một đáp án hoặc điền số rồi nộp bài nhé.</p>',btn('close','Làm bài',true))
 if(missing)return modal('Còn '+missing+' câu chưa làm','<p>Câu bỏ trống được tính 0 điểm. Em có thể quay lại làm nốt trước khi nộp.</p>',btn('finish','Vẫn nộp bài')+btn('gap','Làm tiếp',true))
 modal('Nộp bài nhé?','<p>Em đã trả lời đủ 10 câu. Sau khi nộp, em sẽ thấy điểm và lời giải của từng câu.</p>',btn('close','Kiểm tra lại')+btn('finish','Nộp bài',true))
}
function finish(){
 const d=state.drafts[current]
 if(!d)return
 const r={i:current,answers:d.answers.slice(),time:Date.now()}
 state.history.unshift(r)
 delete state.drafts[current];save()
 review(r)
}
function review(r,errorsOnly=false,keep=false){
 if(!r)return
 record=r
 const i=r.i,n=score(r),m=10-answered(r.answers)
 const feedback=n===10?'Tuyệt vời! Em đã đúng cả 10 câu.':n>=8?'Giỏi lắm! Mình cùng xem lại nhé.':n>=5?'Em đang tiến bộ từng ngày!':'Mình cùng xem lời giải rồi thử lại nhé!'
 const items=tests[i].map((q,j)=>{
   const a=r.answers[j],ok=a===q.answer
   if(ok&&errorsOnly)return ''
   const fmt=x=>escapeText(x)+(q.unit?' '+q.unit:'')
   return `<article class="review-card"><div class="between"><b>Câu ${j+1}</b><span class="badge ${ok?'':'wrong'}">${icon(ok?'check':a?'close':'pen')}${ok?'Đúng · 1 điểm':a?'Chưa đúng · 0 điểm':'Bỏ trống · 0 điểm'}</span></div>
   <h3>${q.prompt}</h3>${q.display}
   <div class="answer"><span>Em trả lời: <b>${a!==''?fmt(a):'Chưa trả lời'}</b></span>
   ${ok?'':`<span class="badge">Đáp án: ${fmt(q.answer)}</span>`}</div>
   <p class="feedback">${escapeText(q.why)}</p></article>`
 }).join('')
 go('review',`<div class="narrow">
 <section class="result-box"><div class="result-label">${title(i)} · ${term(i)} · ${stamp(r)}</div><h1>${feedback}</h1>
 <div class="score" aria-label="${n} trên 10 điểm">${n}/10</div>
 <p class="score-summary">${n} câu đúng · ${10-n-m} câu sai · ${m} câu bỏ trống</p>
 <div class="tools">${btn('home',icon('grid')+'Chọn đề khác')}${btn('start',state.drafts[i]?'Làm tiếp':icon('reset')+'Làm lại đề này',true,`data-i="${i}"`)}</div></section>
 <div class="between" id="review-title"><h2 class="panel-title">Lời giải</h2>${n!==10?btn('toggle',errorsOnly?'Xem cả 10 câu':'Câu cần xem lại ('+(10-n)+')',false,'data-i="'+Number(!errorsOnly)+'"'):''}</div>
 ${items}<div class="tools">${btn('home','Về bộ đề',true)}</div></div>`,!keep)
 if(keep)$('#review-title').scrollIntoView({block:'start'})
}
function showHistory(){
 const items=state.history.map((r,index)=>`<button class="history-line" data-act="review" data-i="${index}">${art(r.i)}<span><strong>${title(r.i)} · ${term(r.i)}</strong><p>${stamp(r)}</p></span><span class="history-score">${score(r)}/10</span><span class="badge">Xem bài</span></button>`).join('')
 go('history',`<div class="narrow"><div class="between"><h1 class="panel-title">Kết quả · ${course.name}</h1>${btn('home','Về bộ đề')}</div>
 <p class="note">${doneCount()}/${tests.length} đề đã làm · ${state.history.length} lần nộp bài</p>
 ${items||`<div class="empty">${logo}<h2>Chưa có bài đã chấm</h2><p>Nộp bài để xem điểm và lời giải ở đây nhé!</p><div class="tools">${btn('home','Chọn đề',true)}</div></div>`}</div>`)
}
function help(){
 modal('Cùng làm Toán nhé!',`<ol><li>${course.help}</li>
 <li>Chọn đáp án hoặc bấm số trên bàn phím. Chạm vào số câu để xem lại và sửa bài.</li>
 <li>Chọn <b>Nộp bài</b> để xem điểm và lời giải. Mỗi câu đúng được 1 điểm, câu sai hoặc bỏ trống được 0 điểm.</li>
 <li>Chọn <b>Kết quả</b> để xem lại các lần làm bài.</li></ol>
 <p class="note">Không giới hạn thời gian. ${$('#storageNote').textContent} Điểm không đồng bộ giữa các thiết bị.</p>`,btn('close','Đã hiểu',true))
}
document.addEventListener('input',e=>{if(e.target.id==='digits')respond(e.target.value)})
document.addEventListener('keydown',e=>{
 if(viewName!=='quiz'||popup.open||e.ctrlKey||e.metaKey||e.altKey||e.isComposing)return
 const d=state.drafts[current],field=$('#digits')
 if(field&&e.target!==field&&(/^\d$/.test(e.key)||e.key==='Backspace')){
  e.preventDefault();respond(e.key==='Backspace'?field.value.slice(0,-1):field.value+e.key)
 }
 if(e.key==='Enter'&&e.target===field){
  e.preventDefault();d.k<9?drawQuestion(d.k+1):confirmSubmit()
 }
})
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
  case 'answer':respond(tests[current][d.k].options[i]);break
  case 'digit':respond($('#digits').value+i);break
  case 'erase':respond($('#digits').value.slice(0,-1));break
  case 'submit':confirmSubmit();break
  case 'gap':drawQuestion(d.answers.indexOf(''));break
  case 'finish':finish();break
  case 'review':review(state.history[i]);break
  case 'toggle':review(record,!!i,true);break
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
