(() => {
'use strict'
const course={"grade": 1, "advanced": false, "key": "vuontoan.grade1.2026.v1", "levels": ["Học kỳ I", "Học kỳ II"], "heading": "Ôn thi <span>Toán lớp 1</span>", "name": "Toán lớp 1", "help": "Chọn học kỳ rồi chọn một đề. Học kỳ I luyện các số đến 10. Học kỳ II luyện các số đến 100.", "download": "vuon-toan-lop-1.html"}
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
// A question has one unambiguous answer. A null choice list means numeric entry.
const Q=(prompt,display,answer,why,options=null,unit='')=>({prompt,display,answer:String(answer),why,options:options&&options.map(String),unit})
const eq=s=>'<div class="equation">'+s.replaceAll('?', '<span class="blank" aria-label="ô trống">?</span>')+'</div>'
const mix=(a,i)=>a.slice(i%a.length).concat(a.slice(0,i%a.length))
const calc=(a,b,s)=>s==='+'?a+b:a-b
function arithmetic(a,b,s,pick=false){
 const n=calc(a,b,s),plus=s==='+',exp=a+' '+s+' '+b
 let why=plus?`Bắt đầu từ ${a}, đếm thêm ${b} được ${n}.`:`Từ ${a}, bớt đi ${b} còn ${n}.`
 if(a>=10){
  const u=a%10,v=b%10,t=Math.floor(a/10),w=Math.floor(b/10)
  why=`Đơn vị: ${u} ${s} ${v} = ${calc(u,v,s)}. Chục: ${t} ${s} ${w} = ${calc(t,w,s)}.`
 }
 return Q('Tính kết quả.', eq(exp+' = ?'),n,why+' '+exp+' = '+n+'.',pick?mix([n,n===0?2:n-1,n+(n===10?-2:1)],a):null)
}
function missing(a,b,s,first=false){
 const n=calc(a,b,s),x=first?a:b
 const inverse=first?`${n} ${s==='+'?'−':'+'} ${b}`:s==='+'?`${n} − ${a}`:`${a} − ${n}`
 return Q('Số nào còn thiếu?',eq(`${first?'?':a} ${s} ${first?b:'?'} = ${n}`),x,`${inverse} = ${x}. Thử lại: ${a} ${s} ${b} = ${n}.`,mix([x,x===10?8:x+1,x-1],b+n))
}
function chain(a,s,b,t,c){
 const v=calc(a,b,s),n=calc(v,c,t)
 return Q('Tính từ trái sang phải.',eq(`${a} ${s} ${b} ${t} ${c} = ?`),n,`Tính ${a} ${s} ${b} = ${v} trước. Sau đó tính ${v} ${t} ${c} = ${n}.`)
}
function compare(a,b,c=0,s='+'){
 const n=calc(a,c,s),sign=n===b?'=':n>b?'>':'<'
 const l=c?`${a} ${s} ${c}`:a
 return Q('Chọn dấu thích hợp.',eq(l+' ? '+b),sign,(c?`${l} = ${n}. `:'')+`${n} ${n===b?'bằng':n>b?'lớn hơn':'bé hơn'} ${b} nên điền dấu ${sign}.`,['<','=','>'])
}
function sequence(start,step,gap){
 const series=Array.from({length:5},(_,k)=>start+k*step)
 return Q('Điền số còn thiếu trong dãy.',eq(series.map((n,k)=>k===gap?'?':n).join(' · ')),series[gap],`Mỗi lần ${step>0?'thêm':'bớt'} ${Math.abs(step)}, ta có dãy ${series.join(', ')}.`)
}
function extreme(list,big){
 const ordered=[...list].sort((a,b)=>a-b),dir=big?'lớn':'bé'
 return Q(`Số nào ${dir} nhất?`,'',big?ordered.at(-1):ordered[0],`Xếp từ bé đến lớn: ${ordered.join(', ')}. Số ${dir} nhất đứng ${big?'cuối':'đầu'}.`,list)
}
function neighbor(n,next){
 const x=n+(next?1:-1),dir=next?'sau':'trước'
 return Q(`Số liền ${dir} của ${n} là số nào?`,'',x,`Đếm theo thứ tự: ${n-1}, ${n}, ${n+1}. Số ${x} đứng ngay ${dir} số ${n}.`,mix([x,n,2*n-x],n))
}
function count(i,n,name,plus=0){
 const group=m=>'<div class="objects">'+picture(i,'object').repeat(m)+'</div>'
 const v=group(n)+(plus?'<span class="plus">+</span>'+group(plus):'')
 const why=plus?`Gộp ${n} và ${plus} được ${n+plus}. ${n} + ${plus} = ${n+plus}.`:`Đếm từng hình từ trái sang phải: ${Array.from({length:n},(_,k)=>k+1).join(', ')}. Có ${n} ${name}.`
 const total=n+plus
 return Q(`Có tất cả bao nhiêu ${name}?`,'<div class="groups">'+v+'</div>',total,why,mix([total,total-1,total===10?8:total+1],i+1))
}
const shapeNames=['hình tròn','hình tam giác','hình vuông','hình chữ nhật']
const forms=[dot(32,32,25,'#f26c62'),path('M32 5L61 56H3Z','#f9b112'),path('M7 7H57V57H7Z','#5499e1'),path('M2 13H62V51H2Z','#34b786')]
const shape=id=>`<svg viewBox="0 0 64 64" class="object" aria-label="${shapeNames[id]}" role="img">${forms[id]}</svg>`
function shapes(ids,which){
 const total=ids.filter(i=>i===which).length
 const marks=ids.flatMap((x,i)=>x===which?[i+1]:[])
 return Q(`Có bao nhiêu ${shapeNames[which]}?`,'<div class="objects shapes">'+ids.map(shape).join('')+'</div>',total,`Đếm từ trái sang phải, các hình ở vị trí ${marks.join(', ')} là ${shapeNames[which]}. Có ${total} hình.`,mix([total-1,total,total+1],ids.length+which))
}
function identify(id){
 const desc=['Đường bao cong tròn, không có góc.','Hình này có 3 cạnh.','Hình này có 4 cạnh bằng nhau và 4 góc vuông.','Hình này có 4 góc vuông, hai cạnh dài và hai cạnh ngắn.']
 return Q('Đây là hình gì?','<div class="solo">'+shape(id)+'</div>',shapeNames[id],desc[id]+' Đây là '+shapeNames[id]+'.',shapeNames)
}
function story(prompt,a,s,b,unit,hint){
 const n=calc(a,b,s)
 return Q(prompt,'',n,`${hint} ${a} ${s} ${b} = ${n} (${unit}).`,null,unit)
}
function place(n,kind){
 const t=Math.floor(n/10),u=n%10
 const prompt=[`Số gồm ${t} chục và ${u} đơn vị là số nào?`,`Số ${n} gồm mấy chục?`,`Chữ số hàng đơn vị của ${n} là số nào?`][kind]
 return Q(prompt,'',[n,t,u][kind],`${n} = ${10*t} + ${u}. Số ${n} gồm ${t} chục và ${u} đơn vị.`,mix(kind?[t,u,kind===1?t-1:(u+1===t?u-1:u+1)]:[n,u*10+t,n+1],t+u))
}
function words(n,name){
 return Q(`Số “${name}” viết thế nào?`,'',n,`${name[0].toUpperCase()+name.slice(1)} là ${Math.floor(n/10)} chục và ${n%10} đơn vị. Ta viết ${n}.`,mix([n,n%10*10+Math.floor(n/10),n-10],n))
}
function clock(h){
 let dial=dot(75,75,70,'#12836e')+dot(75,75,64,'white')
 for(let k=1;k<=12;k++){
   const a=k*Math.PI/6
   dial+=`<text x="${75+52*Math.sin(a)}" y="${80-52*Math.cos(a)}" font-size="15" font-weight="850" text-anchor="middle" fill="#214455">${k}</text>`
 }
 dial+='<path d="M75 75V35" stroke="#2d7ecc" stroke-width="4.5" stroke-linecap="round"/><path d="M75 75V48" stroke="#eb6151" stroke-linecap="round" stroke-width="7" transform="rotate('+h*30+' 75 75)"/>'+dot(75,75,4.5,'#284256')
 return Q('Đồng hồ chỉ mấy giờ?',`<svg viewBox="0 0 150 150" class="dial" role="img" aria-label="Kim dài chỉ 12, kim ngắn chỉ ${h}">${dial}</svg>`,h+' giờ',`Kim dài chỉ số 12, kim ngắn chỉ số ${h}. Đồng hồ chỉ ${h} giờ.`,mix([h+' giờ',(h===1?12:h-1)+' giờ',(h+1)+' giờ'],h))
}
function day(k,next){
 const days=['Thứ hai','Thứ ba','Thứ tư','Thứ năm','Thứ sáu','Thứ bảy','Chủ nhật']
 const a=days[(k+6)%7],b=days[k],c=days[(k+1)%7]
 return Q(`Hôm nay là ${b.toLowerCase()}. ${next?'Ngày mai':'Hôm qua'} là thứ mấy?`,'',next?c:a,`Theo thứ tự: ${a.toLowerCase()}, ${b.toLowerCase()}, ${c.toLowerCase()}. ${next?'Ngày mai':'Hôm qua'} là ${(next?c:a).toLowerCase()}.`,mix([a,b,c],k))
}
function ruler(n){
 let r='<rect x="8" y="48" width="344" height="45" rx="6" fill="#ffdf81"/>'
 for(let i=0;i<51;i++) r+=`<path d="M${20+i*6.4} 48v${i%5===0?18:7}" stroke="#705522" stroke-width="1.6"/>`
 for(let i=0;i<=10;i++) r+=`<text x="${20+i*32}" y="84" font-size="15" text-anchor="middle" fill="#4b391e" font-weight="850">${i}</text>`
 return Q('Thanh màu xanh dài bao nhiêu xăng-ti-mét?',`<svg class="rule" viewBox="0 0 360 103" role="img" aria-label="Thanh đặt từ vạch 0 đến vạch ${n}"><rect x="20" y="10" width="${n*32}" height="30" rx="4" fill="#3399df"/>${r}</svg>`,n,`Thanh bắt đầu ở vạch 0 và kết thúc ở vạch ${n} nên dài ${n} cm.`,null,'cm')
}
const tests=[
 [
  count(0,5,'quả táo'), sequence(1,1,3), extreme([3,7,5],true),
  arithmetic(3,2,'+'),arithmetic(6,2,'−',true),compare(4,6),identify(1),
  missing(2,4,'+'),chain(4,'+',3,'−',2),
  story('Lan có 3 bông hoa. Mẹ cho Lan thêm 4 bông hoa. Lan có tất cả bao nhiêu bông hoa?',3,'+',4,'bông hoa','Được cho thêm nên ta cộng.')
 ],[
  count(1,6,'quả cam'),neighbor(5,false),arithmetic(4,4,'+',true),compare(7,5),
  sequence(8,-1,2),arithmetic(8,3,'−'),shapes([0,1,0,2,0],0),missing(7,2,'−'),chain(5,'−',3,'+',4),
  story('Có 8 con chim trên cành. 2 con bay đi. Trên cành còn lại mấy con chim?',8,'−',2,'con chim','Bớt số chim đã bay đi.')
 ],[
  count(2,3,'quả dâu tây',4),extreme([6,2,4],false),sequence(4,1,1),arithmetic(7,3,'+'),compare(5,5),
  identify(2),arithmetic(9,5,'−',true),missing(4,3,'+',true),chain(2,'+',3,'+',1),
  story('Hộp có 4 viên bi xanh và 5 viên bi đỏ. Hộp có tất cả bao nhiêu viên bi?',4,'+',5,'viên bi','Gộp cả hai màu bi lại.')
 ],[
  count(3,8,'chùm nho'),neighbor(8,true),sequence(10,-1,3),compare(3,7,4),arithmetic(5,3,'+',true),
  shapes([2,1,3,2,0,1],1),arithmetic(10,6,'−'),missing(9,4,'−',true),chain(7,'−',2,'−',3),
  story('Mai có 9 chiếc kẹo. Mai cho em 3 chiếc. Mai còn mấy chiếc kẹo?',9,'−',3,'chiếc kẹo','Lấy số kẹo ban đầu trừ số kẹo đã cho.')
 ],[
  count(4,5,'quả lê',4),extreme([8,10,9],true),arithmetic(2,6,'+'),sequence(0,1,1),compare(8,4,3,'−'),
  arithmetic(7,7,'−',true),identify(0),missing(5,5,'+'),chain(6,'−',2,'+',5),
  story('Dưới ao có 6 con vịt. Thêm 2 con nhảy xuống ao. Lúc này dưới ao có mấy con vịt?',6,'+',2,'con vịt','Thêm vịt xuống ao nên ta cộng.')
 ],[
  count(5,4,'cặp anh đào'),sequence(2,2,2),arithmetic(10,3,'−'),compare(4,9,3),neighbor(7,false),
  shapes([2,3,0,2,1,2],2),missing(8,6,'−'),arithmetic(6,3,'+',true),chain(3,'+',4,'−',5),
  story('Nam có 10 bút chì. Nam tặng bạn 4 bút chì. Nam còn mấy bút chì?',10,'−',4,'bút chì','Bớt số bút chì đã tặng.')
 ],[
  count(6,5,'miếng dưa hấu',5),sequence(1,2,3),extreme([9,6,7],false),arithmetic(8,2,'+',true),
  compare(9,5,4,'−'),identify(3),arithmetic(8,7,'−'),missing(3,6,'+',true),chain(10,'−',5,'+',3),
  story('An đọc 5 trang sách buổi sáng và 2 trang tiếp theo buổi chiều. An đã đọc mấy trang sách?',5,'+',2,'trang','Cộng số trang An đọc trong hai buổi.')
 ],[
  count(7,7,'quả dứa'),neighbor(9,true),compare(10,6,5,'−'),sequence(6,-1,2),arithmetic(5,4,'+'),
  shapes([1,3,1,0,3,1],3),arithmetic(9,6,'−',true),missing(10,7,'−',true),chain(1,'+',4,'+',5),
  story('Trong giỏ có 7 quả trứng. Bố lấy ra 5 quả. Trong giỏ còn mấy quả trứng?',7,'−',5,'quả trứng','Trừ đi số trứng bố đã lấy ra.')
 ],[
  count(8,2,'quả đào',4),extreme([0,3,1],false),sequence(10,-2,1),compare(2,7,6),arithmetic(10,8,'−'),
  shapes([0,1,2,1,1,3,1],1),arithmetic(9,0,'+',true),missing(2,7,'+'),chain(9,'−',4,'−',2),
  story('Có 4 bạn đang chơi. Thêm 6 bạn đến chơi cùng. Bây giờ có tất cả mấy bạn?',4,'+',6,'bạn','Cộng số bạn đang chơi với số bạn mới đến.')
 ],[
  count(9,9,'quả chanh'),sequence(6,1,2),neighbor(3,true),arithmetic(6,4,'+'),compare(10,7,3,'−'),
  shapes([3,0,2,2,0,1,2,2],2),arithmetic(10,5,'−',true),missing(8,3,'−',true),chain(8,'−',6,'+',7),
  story('Có 10 quả bóng bay. 7 quả bay mất. Còn lại mấy quả bóng bay?',10,'−',7,'quả bóng','Bớt đi số bóng đã bay mất.')
 ],
 [
  place(34,0),sequence(21,1,2),compare(45,54),arithmetic(23,14,'+'),arithmetic(58,26,'−',true),
  extreme([42,24,40],true),clock(7),ruler(6),missing(30,5,'+'),
  story('Lớp 1A có 15 bạn nữ và 14 bạn nam. Lớp 1A có tất cả bao nhiêu bạn?',15,'+',14,'bạn','Gộp số bạn nữ và số bạn nam.')
 ],[
  words(52,'năm mươi hai'),neighbor(40,false),place(76,2),compare(25,35,10),arithmetic(40,30,'+',true),
  arithmetic(67,24,'−'),day(2,true),shapes([1,0,3,1,0,3,1],3),chain(50,'+',20,'−',10),
  story('Hộp có 38 que tính. Minh lấy ra 6 que. Hộp còn lại mấy que tính?',38,'−',6,'que tính','Bớt 6 que tính đã lấy ra.')
 ],[
  place(61,1),sequence(30,10,3),compare(73,71),arithmetic(32,47,'+'),arithmetic(86,50,'−',true),
  missing(42,6,'+',true),clock(3),extreme([65,56,66],false),ruler(8),
  story('Dải ruy băng đỏ dài 24 cm. Dải ruy băng vàng dài 15 cm. Cả hai dải dài bao nhiêu xăng-ti-mét?',24,'+',15,'cm','Cộng độ dài của hai dải.')
 ],[
  words(45,'bốn mươi lăm'),place(80,2),sequence(62,-1,2),arithmetic(27,12,'+',true),compare(79,60,20,'−'),
  arithmetic(95,32,'−'),day(0,false),shapes([2,0,1,0,2,0,1,0],0),chain(26,'+',13,'−',15),
  story('Quyển truyện có 68 trang. Hà đã đọc 25 trang. Hà còn phải đọc bao nhiêu trang nữa để hết truyện?',68,'−',25,'trang','Lấy tổng số trang trừ số trang đã đọc.')
 ],[
  place(57,0),neighbor(99,true),compare(42,57,15),arithmetic(63,6,'+'),arithmetic(78,35,'−',true),
  missing(56,24,'−'),clock(9),ruler(4),extreme([70,17,71],true),
  story('Bà trồng 35 cây cà chua và 23 cây cà tím. Bà trồng tất cả bao nhiêu cây?',35,'+',23,'cây','Gộp số cây cà chua và số cây cà tím.')
 ],[
  words(71,'bảy mươi mốt'),place(49,1),sequence(90,-10,1),compare(89,48,40,'−'),arithmetic(34,25,'+',true),
  arithmetic(99,54,'−'),day(5,true),shapes([3,0,1,3,1,0,3,1],3),chain(72,'−',30,'+',16),
  story('Một sợi dây dài 85 cm. Bố cắt đi 32 cm. Phần dây còn lại dài bao nhiêu xăng-ti-mét?',85,'−',32,'cm','Lấy độ dài ban đầu trừ phần đã cắt.')
 ],[
  place(83,0),sequence(46,1,3),compare(64,46),arithmetic(51,28,'+'),arithmetic(76,6,'−',true),
  missing(20,48,'+'),clock(5),ruler(9),neighbor(70,false),
  story('Sáng nay cửa hàng bán 42 quyển vở. Buổi chiều bán thêm 27 quyển. Cả hai buổi cửa hàng bán bao nhiêu quyển vở?',42,'+',27,'quyển vở','Cộng số vở bán trong hai buổi.')
 ],[
  words(64,'sáu mươi tư'),place(92,2),sequence(96,1,4),arithmetic(60,37,'+',true),compare(56,49,12,'−'),
  arithmetic(84,43,'−'),day(4,false),extreme([90,99,89],false),chain(47,'−',21,'+',32),
  story('Xe buýt chở 36 hành khách. Đến trạm có 15 hành khách xuống xe. Trên xe còn mấy hành khách?',36,'−',15,'hành khách','Trừ đi số hành khách xuống xe.')
 ],[
  place(26,1),neighbor(89,true),sequence(12,2,2),arithmetic(24,53,'+'),compare(47,88,41),
  arithmetic(98,62,'−',true),clock(10),ruler(7),missing(87,35,'−',true),
  story('Hải có 43 nhãn vở. Chị cho Hải thêm 16 nhãn vở. Hải có tất cả bao nhiêu nhãn vở?',43,'+',16,'nhãn vở','Cộng số nhãn vở Hải có với số được cho thêm.')
 ],[
  words(85,'tám mươi lăm'),place(68,0),sequence(100,-1,3),compare(93,65,32,'−'),arithmetic(46,33,'+',true),
  arithmetic(87,25,'−'),day(6,true),shapes([1,3,2,1,3,2,1,1],2),chain(62,'+',17,'−',36),
  story('Thư viện có 79 quyển truyện. Các bạn mượn 34 quyển. Thư viện còn lại bao nhiêu quyển truyện?',79,'−',34,'quyển truyện','Lấy số truyện ban đầu trừ số truyện đã cho mượn.')
 ]
]

// Đề 21–30 bổ sung cho học kỳ I. Đề 31–40 bổ sung cho học kỳ II.
// Các đề 01–20 giữ nguyên chỉ số để đọc được những lần làm bài trước.
function tenFrame(n,empty){
 const cells=Array.from({length:10},(_,k)=>'<span>'+(k<n?'<i></i>':'')+'</span>').join('')
 const diagram=`<div class="ten" role="img" aria-label="Hai hàng, mỗi hàng có 5 ô. Có ${n} ô chứa chấm tròn.">${cells}</div>`
 const why=empty?`Có 10 ô, trong đó ${n} ô đã có chấm. Còn trống 10 − ${n} = ${10-n} ô.`:
 `Hàng trên có ${Math.min(5,n)} chấm, hàng dưới có ${Math.max(0,n-5)} chấm. Cả hai hàng có ${n} chấm tròn.`
 return Q(empty?'Có bao nhiêu ô trống?':'Có bao nhiêu chấm tròn?',diagram,empty?10-n:n,why)
}
function pattern(seq,count){
 const items=Array.from({length:count},(_,k)=>shape(seq[k%seq.length])).join('')
 const n=seq[count%seq.length]
 return Q('Hình nào sẽ đứng tiếp theo?',`<div class="objects shapes">${items}<span class="blank">?</span></div>`,shapeNames[n],
  'Nhóm hình lặp lại là '+seq.map(i=>shapeNames[i]).join(', ')+'. Tiếp theo là '+shapeNames[n]+'.',shapeNames)
}
function groupCount(a,b,kind){
 const markup=`<div class="groups"><div class="objects">${picture(0,'object').repeat(a)}</div><span class="relation">?</span><div class="objects">${picture(4,'object').repeat(b)}</div></div>`
 const sign=a>b?'>':a<b?'<':'='
 const why=`Có ${a} quả táo và ${b} quả lê. ${a} ${sign} ${b}.`
 return kind?Q('So với số quả lê, số quả táo thế nào?',markup,sign==='>'?'Nhiều hơn':sign==='<'?'Ít hơn':'Bằng nhau',why,['Nhiều hơn','Ít hơn','Bằng nhau']):
 Q('Chọn dấu để so sánh số táo với số lê.',markup,sign,why,['<','=','>'])
}
function between(a,b){
 return Q(`Số nào nằm giữa ${a} và ${b} khi đếm từng số một?`,'',a+1,`Ta đếm: ${a}, ${a+1}, ${b}. Số ở giữa là ${a+1}.`,mix([a+1,a,b],a))
}
function pair10(n){
 return Q(`Em có ${n} que tính. Em cần thêm mấy que tính để có đủ 10 que?`,'',10-n,`Để đủ 10 que, em cần thêm 10 − ${n} = ${10-n} (que tính).`,null,'que tính')
}
function chooseOp(a,b,op){
 const result=calc(a,b,op)
 return Q('Chọn phép tính đúng để điền vào ô trống.',eq(`${a} ? ${b} = ${result}`),op,`Vì ${a} ${op} ${b} = ${result} nên điền dấu ${op}.`,['+','−'])
}
function tensPic(t,u){
 const ten='<span class="rod">'+('<i></i>'.repeat(10))+'</span>'
 const ones=u?'<span class="ones">'+('<i></i>'.repeat(u))+'</span>':''
 const pic=`<div class="blocks" role="img" aria-label="${t} thanh chục và ${u} ô rời">${ten.repeat(t)}${ones}</div>`
 return Q('Mỗi thanh có 10 ô. Có tất cả bao nhiêu ô?',pic,10*t+u,`${t} thanh là ${10*t} ô. Thêm ${u} ô rời, ta được ${10*t} + ${u} = ${10*t+u} (ô).`)
}
function order(nums,up){
 const right=[...nums].sort((a,b)=>up?a-b:b-a)
 const list=[right,[right[1],right[0],right[2]],right.slice().reverse()].map(a=>a.join(', '))
 return Q('Dãy nào được xếp từ '+(up?'bé đến lớn':'lớn đến bé')+'?','',list[0],right.join(up?' < ':' > ')+'. Chọn dãy '+list[0]+'.',mix(list,nums[0]))
}
function duration(h,k){
 return Q(`Em bắt đầu vẽ lúc ${h} giờ và vẽ xong lúc ${k} giờ cùng buổi sáng. Em vẽ trong mấy giờ?`,'',k-h,`Từ ${h} giờ đến ${k} giờ là ${k} − ${h} = ${k-h} (giờ).`,null,'giờ')
}
tests.push(
 [
  tenFrame(7,false),neighbor(6,true),arithmetic(1,7,'+',true),sequence(0,2,3),compare(6,8),
  shapes([1,0,0,2,3,0,0],0),arithmetic(7,4,'−'),missing(3,5,'+'),chain(2,'+',6,'−',3),
  story('Sân có 5 bạn nhảy dây và 3 bạn đá cầu. Có tất cả mấy bạn đang chơi?',5,'+',3,'bạn','Cộng số bạn của hai nhóm.')
 ],[
  count(10,4,'củ cà rốt',2),between(3,5),arithmetic(6,1,'+'),groupCount(4,3,true),chooseOp(8,2,'−'),
  pattern([0,1],5),arithmetic(9,2,'−',true),sequence(9,-1,1),pair10(4),
  story('Nam gấp được 7 con hạc giấy. Nam tặng em 3 con. Nam còn mấy con hạc giấy?',7,'−',3,'con hạc','Bớt đi số hạc đã tặng.')
 ],[
  tenFrame(6,true),extreme([4,8,5],true),sequence(2,1,2),arithmetic(4,2,'+',true),compare(10,3,6,'−'),
  shapes([1,3,3,0,1,3],3),arithmetic(7,5,'−'),missing(3,7,'+'),chain(8,'−',4,'+',6),
  story('Hà hái 2 quả ổi. Anh hái 7 quả ổi. Hai anh em hái được mấy quả ổi?',2,'+',7,'quả ổi','Gộp số ổi của Hà và của anh.')
 ],[
  count(11,3,'quả cà chua',5),neighbor(2,false),groupCount(2,5,false),arithmetic(2,5,'+'),sequence(5,1,4),
  pattern([2,0,1],6),arithmetic(6,6,'−',true),missing(6,4,'−'),chain(3,'+',5,'−',4),
  story('Bể có 9 con cá. Bố chuyển 4 con sang bể khác. Bể ban đầu còn lại mấy con cá?',9,'−',4,'con cá','Bớt 4 con cá đã chuyển đi.')
 ],[
  tenFrame(9,false),order([2,8,5],true),arithmetic(3,3,'+'),compare(6,2,4,'−'),between(7,9),
  shapes([2,0,0,2,1,1,2],2),arithmetic(5,2,'−',true),missing(4,6,'+',true),chain(6,'+',3,'−',6),
  story('Có 3 con ốc trên lá. Thêm 5 con bò lên. Bây giờ trên lá có mấy con ốc?',3,'+',5,'con ốc','Cộng thêm số ốc vừa bò lên.')
 ],[
  count(14,5,'bông hoa',2),sequence(9,-2,2),chooseOp(7,2,'+'),groupCount(4,4,true),arithmetic(10,9,'−'),
  pattern([1,2,2],5),arithmetic(0,8,'+',true),missing(7,6,'−',true),pair10(7),
  story('Cô giáo có 10 nhãn dán. Cô tặng lớp 6 nhãn dán. Cô còn mấy nhãn dán?',10,'−',6,'nhãn dán','Bớt số nhãn dán cô đã tặng.')
 ],[
  tenFrame(8,true),neighbor(1,false),sequence(3,1,3),arithmetic(4,5,'+'),compare(7,8,2),
  shapes([1,1,3,0,1,3,2],1),arithmetic(6,3,'−',true),missing(1,8,'+'),chain(10,'−',3,'−',3),
  story('Mẹ trồng 6 cây hoa hồng và 4 cây hoa cúc. Mẹ trồng tất cả mấy cây hoa?',6,'+',4,'cây hoa','Gộp số cây hoa hồng và hoa cúc.')
 ],[
  count(15,3,'cây nấm',6),extreme([2,9,5],false),arithmetic(8,1,'+',true),groupCount(5,4,false),sequence(7,-1,4),
  pattern([3,0],6),arithmetic(9,7,'−'),missing(5,4,'−'),chain(7,'+',2,'−',8),
  story('Trên đĩa có 8 chiếc bánh. Bé ăn 1 chiếc. Trên đĩa còn mấy chiếc bánh?',8,'−',1,'chiếc bánh','Bớt chiếc bánh bé đã ăn.')
 ],[
  tenFrame(3,false),order([9,3,6],false),between(0,2),arithmetic(1,9,'+'),compare(5,6,0),
  shapes([0,1,2,0,1,0],0),arithmetic(4,0,'−',true),missing(6,2,'+',true),chain(9,'−',5,'+',2),
  story('An có 2 xe đồ chơi. Ông tặng An thêm 3 xe. An có tất cả mấy xe đồ chơi?',2,'+',3,'xe','Được tặng thêm nên ta cộng.')
 ],[
  count(18,4,'quả bí',4),sequence(8,-2,2),arithmetic(2,8,'+',true),groupCount(3,5,true),missing(9,8,'−'),
  pattern([0,0,2],6),arithmetic(8,4,'−'),chooseOp(6,3,'−'),chain(5,'+',5,'−',7),
  story('Rổ có 6 quả cà chua. Mẹ lấy 4 quả để nấu canh. Rổ còn mấy quả?',6,'−',4,'quả','Bớt số quả mẹ đã lấy.')
 ],[
  tensPic(2,7),compare(38,83),sequence(36,1,4),arithmetic(45,23,'+',true),arithmetic(78,24,'−'),
  extreme([88,68,86],true),clock(2),ruler(5),missing(64,5,'+'),
  story('Khánh có 21 viên bi xanh và 16 viên bi vàng. Khánh có tất cả mấy viên bi?',21,'+',16,'viên bi','Gộp số bi của hai màu.')
 ],[
  words(38,'ba mươi tám'),place(73,1),arithmetic(35,14,'+'),compare(74,43,30,'−'),neighbor(59,true),
  arithmetic(88,42,'−',true),day(1,false),shapes([0,2,3,0,1,1,3,0],1),chain(41,'+',26,'−',34),
  story('Bình có 57 cm dây. Bình cắt đi 25 cm. Đoạn dây còn lại dài bao nhiêu xăng-ti-mét?',57,'−',25,'cm','Trừ đi độ dài đoạn đã cắt.')
 ],[
  place(46,0),sequence(81,-1,1),order([54,45,50],false),arithmetic(12,65,'+'),arithmetic(69,27,'−',true),
  compare(55,75,20),clock(8),duration(7,10),missing(79,33,'−'),
  story('Cây bưởi có 32 quả. Cây cam có 46 quả. Cả hai cây có mấy quả?',32,'+',46,'quả','Cộng số quả trên hai cây.')
 ],[
  tensPic(6,1),neighbor(90,false),sequence(15,10,2),compare(82,68,13,'−'),arithmetic(62,17,'+',true),
  arithmetic(93,31,'−'),day(3,true),ruler(3),extreme([39,93,30],false),
  story('Tủ có 66 cuốn sách. Lan chuyển 14 cuốn sang kệ. Tủ còn lại mấy cuốn sách?',66,'−',14,'cuốn sách','Bớt số sách đã chuyển sang kệ.')
 ],[
  words(27,'hai mươi bảy'),sequence(60,-2,3),place(54,2),arithmetic(43,16,'+'),arithmetic(97,57,'−',true),
  missing(23,43,'+',true),clock(11),shapes([0,2,3,2,1,2,2,1],2),compare(17,36,20),
  story('Cuộn chỉ đỏ dài 34 cm. Cuộn chỉ xanh dài 42 cm. Cả hai cuộn chỉ dài bao nhiêu xăng-ti-mét?',34,'+',42,'cm','Cộng độ dài hai cuộn chỉ.')
 ],[
  place(90,1),neighbor(79,true),tensPic(5,4),compare(96,69),arithmetic(70,26,'+',true),
  arithmetic(65,32,'−'),day(6,false),order([43,34,40],true),chain(85,'−',24,'+',17),
  story('Có 48 con thỏ trong hai chuồng. Chuồng thứ nhất có 26 con. Chuồng thứ hai có mấy con thỏ?',48,'−',26,'con thỏ','Lấy số thỏ cả hai chuồng trừ số thỏ ở chuồng thứ nhất.')
 ],[
  words(93,'chín mươi ba'),sequence(70,-10,2),compare(44,31,13,'−'),arithmetic(28,11,'+'),arithmetic(89,15,'−',true),
  missing(65,22,'−',true),clock(4),ruler(10),extreme([81,18,87],true),
  story('Một đàn có 13 con gà trống và 25 con gà mái. Đàn gà có tất cả bao nhiêu con?',13,'+',25,'con gà','Cộng số gà trống và gà mái.')
 ],[
  tensPic(4,8),place(32,0),order([88,89,78],true),arithmetic(30,44,'+',true),compare(19,91),
  arithmetic(77,44,'−'),day(4,true),shapes([3,0,3,1,3,0,3],3),chain(30,'+',59,'−',46),
  story('Tàu có 59 hành khách. Đến ga, 27 hành khách xuống tàu. Trên tàu còn bao nhiêu hành khách?',59,'−',27,'hành khách','Trừ đi số hành khách đã xuống tàu.')
 ],[
  place(85,2),between(68,70),sequence(38,2,3),arithmetic(53,25,'+'),compare(29,52,30),
  arithmetic(96,63,'−',true),clock(1),duration(8,10),missing(43,32,'+'),
  story('Sáng nay Mai gấp 12 ngôi sao. Chiều nay Mai gấp thêm 26 ngôi sao. Mai gấp được tất cả mấy ngôi sao?',12,'+',26,'ngôi sao','Cộng số ngôi sao của hai buổi.')
 ],[
  words(56,'năm mươi sáu'),tensPic(7,2),sequence(80,1,3),compare(95,54,42,'−'),arithmetic(31,58,'+',true),
  arithmetic(79,39,'−'),day(2,false),extreme([91,19,99],false),chain(98,'−',52,'+',32),
  story('Một cửa hàng có 87 quả cam. Cửa hàng đã bán 45 quả. Còn lại mấy quả cam?',87,'−',45,'quả cam','Bớt số cam đã bán.')
 ]
)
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
