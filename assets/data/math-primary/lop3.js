(() => {
'use strict'
const course={"grade": 3, "advanced": false, "key": "vuontoan.grade3.2026.v1", "levels": ["Học kỳ I", "Học kỳ II"], "heading": "Ôn thi <span>Toán lớp 3</span>", "name": "Toán lớp 3", "help": "Chọn học kỳ rồi chọn một đề. Học kỳ I ôn các phép tính đến 1 000. Học kỳ II mở rộng đến 100 000, có thêm bài về chu vi, diện tích và số liệu.", "download": "vuon-toan-lop-3.html"}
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
// Lớp 3. Mỗi đề được biên soạn theo thứ tự cố định để có thể tiếp tục và xem lại.
const Q=(prompt,display,answer,why,options=null,unit='')=>({prompt,display,answer:String(answer),why,options:options&&options.map(String),unit})
const fmt=x=>String(x).replace(/\B(?=(\d{3})+(?!\d))/g,' ')
const eq=s=>'<div class="equation">'+s.replace(/\d+/g,fmt).replaceAll('?', '<span class="blank" aria-label="ô trống">?</span>')+'</div>'
function choices(prompt,display,values,why,seed=0){
 const key=values[0]
 // Vị trí đáp án thay đổi theo câu, luôn ổn định giữa các lần mở trang.
 let h=(seed+971)>>>0
 for(const ch of prompt+display+values.join(' '))h=(Math.imul(h,31)+ch.charCodeAt(0))>>>0
 const opts=values.slice()
 for(let i=opts.length-1;i>0;i--){
  h=(Math.imul(1664525,h)+1013904223)>>>0
  const j=(h>>>10)%(i+1)
  ;[opts[i],opts[j]]=[opts[j],opts[i]]
 }
 return Q(prompt,display,key,why,opts)
}
function oneOf(prompt,n,others,why,display=''){
 return choices(prompt,display,[n,...others].map(fmt),why,n)
}
const units3=['đơn vị','chục','trăm','nghìn','chục nghìn']
function value(n,k){
 const x=10**k,d=Math.floor(n/x)%10
 return oneOf(`Trong số ${fmt(n)}, chữ số hàng ${units3[k]} có giá trị là bao nhiêu?`,d*x,[d,d*x/10,d*x*10].filter((v,i,a)=>v<=100000&&a.indexOf(v)===i),`Chữ số hàng ${units3[k]} là ${d}. Giá trị của nó là ${d} × ${fmt(x)} = ${fmt(d*x)}.`)
}
function makeNum(n){
 const parts=[...String(n)].reverse().map((d,k)=>[+d,k]).filter(([d])=>d).reverse()
 const desc=parts.map(([d,k])=>d+' '+units3[k]).join(', ')
 const s=parts.map(([d,k])=>fmt(d*10**k)).join(' + ')
 return Q(`Viết số gồm ${desc}.`,'',n,`${s} = ${fmt(n)}. Hàng nào không có thì viết chữ số 0 ở hàng đó.`)
}
function nextNumber(n,up){
 const v=n+(up?1:-1)
 return oneOf(`Số liền ${up?'sau':'trước'} của ${fmt(n)} là số nào?`,v,[n,2*n-v],`Số liền ${up?'sau lớn hơn':'trước bé hơn'} số đã cho 1 đơn vị. ${fmt(n)} ${up?'+':'−'} 1 = ${fmt(v)}.`)
}
function rounded(n,k){
 const base=10**k,digit=Math.floor(n/(base/10))%10,res=Math.round(n/base)*base
 return Q(`Làm tròn số ${fmt(n)} đến hàng ${units3[k]}.`,'',res,`Chữ số hàng ${units3[k-1]} là ${digit}, ${digit>=5?'từ 5 trở lên nên làm tròn lên':'nhỏ hơn 5 nên làm tròn xuống'}. Kết quả là ${fmt(res)}.`)
}
function pattern3(x,delta,pos){
 const nums=Array.from({length:5},(_,k)=>x+k*delta)
 return Q('Điền số còn thiếu trong dãy.', '<div class="number-series">'+nums.map((n,k)=>k===pos?'<span class="blank">?</span>':'<span>'+fmt(n)+'</span>').join('')+'</div>',nums[pos],`Mỗi bước ${delta>0?'thêm':'bớt'} ${fmt(Math.abs(delta))}. Dãy đầy đủ là ${nums.map(fmt).join(', ')}.`)
}
function extreme3(list,max){
 const sorted=list.slice().sort((a,b)=>a-b)
 const answer=max?sorted.at(-1):sorted[0]
 return Q('Chọn số '+(max?'lớn':'bé')+' nhất.','',fmt(answer),`Xếp từ bé đến lớn: ${sorted.map(fmt).join(' < ')}. Chọn ${fmt(answer)}.`,list.map(fmt))
}
function calc3(a,op,b){
 if(op==='+')return a+b
 if(op==='−')return a-b
 if(op==='×')return a*b
 if(op===':')return a/b
 throw Error('Unknown operator')
}
const expression=(a,op,b)=>fmt(a)+' '+op+' '+fmt(b)
function operation(a,op,b,mc=false){
 const n=calc3(a,op,b)
 const line=expression(a,op,b)+' = '+fmt(n)+'.'
 const display=eq(a+' '+op+' '+b+' = ?')
 let why
 if(op==='×'){
   if(a<10)why=`Dùng bảng nhân ${a} ta có ${line} Đổi chỗ hai thừa số cũng được ${b} × ${a} = ${n}.`
   else {
    const split=10**(String(a).length-1),left=Math.floor(a/split)*split,right=a-left
    why=right?`Tách ${fmt(a)} thành ${fmt(left)} và ${fmt(right)}. Nhân từng phần với ${b} rồi cộng lại: ${fmt(left*b)} + ${fmt(right*b)} = ${fmt(n)}.`:`${a/split} × ${b} = ${a/split*b}. Thêm ${String(split).length-1} chữ số 0 vào bên phải kết quả được ${fmt(n)}.`
   }
 }else if(op===':'){
   why=`Vì ${fmt(n)} × ${b} = ${fmt(a)} nên ${line}`
 }else {
   const split=b>=1000?1000:b>=100?100:10
   const x=Math.floor(b/split)*split,y=b-x,partial=calc3(a,op,x)
   why=x&&y?`Tách ${fmt(b)} = ${fmt(x)} + ${fmt(y)}. Tính ${expression(a,op,x)} = ${fmt(partial)}, rồi ${expression(partial,op,y)} = ${fmt(n)}.`:
    `${line} Thử lại: ${expression(n,op==='+'?'−':'+',b)} = ${fmt(a)}.`
 }
 if(!mc)return Q('Tính kết quả.',display,n,why)
 const step=op==='×'?b:op===':'?1:n>=1000?100:10
 return oneOf('Tính kết quả.',n,[n+step,n-step,n+2*step],why,display)
}
function rem(a,b,askRemainder){
 const r=a%b,q=(a-r)/b
 const prompt=`Trong phép chia ${fmt(a)} cho ${b}, ${askRemainder?'số dư':'thương'} là bao nhiêu?`
 const why=`${fmt(a)} = ${fmt(q)} × ${b} + ${r}. Vì ${r} < ${b} nên thương là ${fmt(q)}, số dư là ${r}.`
 return askRemainder?oneOf(prompt,r,[0,(r%(b-1))+1],why):Q(prompt,'',q,why)
}
function unknown(a,op,b,first){
 const result=calc3(a,op,b),ans=first?a:b
 let inverse
 if(op==='+')inverse=expression(result,'−',first?b:a)
 if(op==='−')inverse=first?expression(result,'+',b):expression(a,'−',result)
 if(op==='×')inverse=expression(result,':',first?b:a)
 if(op===':')inverse=first?expression(result,'×',b):expression(a,':',result)
 return Q('Tìm số thích hợp điền vào ô trống.',eq((first?'?':a)+' '+op+' '+(first?b:'?')+' = '+result),ans,`${inverse} = ${fmt(ans)}. Thử lại: ${expression(a,op,b)} = ${fmt(result)}.`)
}
function expr(a,s,b,t,c,paren=false){
 const firstRight=!paren&&['+','−'].includes(s)&&['×',':'].includes(t)
 const v=firstRight?calc3(b,t,c):calc3(a,s,b)
 const n=firstRight?calc3(a,s,v):calc3(v,t,c)
 const shown=(paren?'('+a+' '+s+' '+b+')':a+' '+s+' '+b)+' '+t+' '+c
 const firstStep=firstRight?expression(b,t,c):expression(a,s,b)
 const nextStep=firstRight?expression(a,s,v):expression(v,t,c)
 const why=paren?'Tính trong ngoặc trước':firstRight?'Thực hiện phép '+(t==='×'?'nhân':'chia')+' trước':'Tính lần lượt từ trái sang phải'
 return Q('Tính giá trị của biểu thức.',eq(shown),n,`${why}: ${firstStep} = ${fmt(v)}. Sau đó tính ${nextStep} = ${fmt(n)}.`)
}
function compare3(a,op,b,c){
 const n=calc3(a,op,b),sign=n>c?'>':n<c?'<':'='
 return Q('Chọn dấu thích hợp.',eq(a+' '+op+' '+b+' ? '+c),sign,`${expression(a,op,b)} = ${fmt(n)}. So sánh: ${fmt(n)} ${sign} ${fmt(c)}.`,['<','=','>'])
}
function portion(n,k,item){
 return Q(`Cô có ${n} ${item}. Cô tặng lớp 1/${k} số ${item} đó. Cô tặng lớp bao nhiêu ${item}?`,'',n/k,`Chia đều ${n} ${item} thành ${k} phần. Một phần có ${n} : ${k} = ${n/k} (${item}).`,null,item)
}
function fraction(n){
 const blocks=Array.from({length:n},(_,i)=>'<span'+(i===0?' class="shaded"':'')+'></span>').join('')
 const parts=`<div class="parts" role="img" aria-label="Một trong ${n} phần bằng nhau được tô màu">${blocks}</div>`
 return choices('Đã tô màu một phần mấy của hình chữ nhật?',parts,['1/'+n,'1/'+(n-1),'1/'+(n+1)],`Hình được chia thành ${n} phần bằng nhau, tô màu 1 phần. Vậy đã tô màu 1/${n} hình chữ nhật.`)
}
function factor(long,short,unit){
 return oneOf(`Đoạn dây dài ${long} ${unit} gấp mấy lần đoạn dây dài ${short} ${unit}?`,long/short,[long/short+1,long/short-1],`Chia độ dài đoạn dây dài cho độ dài đoạn dây ngắn: ${long} : ${short} = ${long/short} (lần).`)
}
function scale(a,k,up,thing){
 const result=up?a*k:a/k,op=up?'×':':'
 return Q(`Một ${thing} dài ${a} cm. ${up?'Gấp độ dài đó lên':'Giảm độ dài đó đi'} ${k} lần thì được bao nhiêu xăng-ti-mét?`,'',result,`${up?'Gấp lên thì nhân':'Giảm đi một số lần thì chia'}: ${a} ${op} ${k} = ${result} (cm).`,null,'cm')
}
const conversions=[
 ['m','cm',100],['cm','mm',10],['kg','g',1000],['l','ml',1000],['km','m',1000],
 ['giờ','phút',60],['ngày','giờ',24],['tuần','ngày',7],['m','dm',10],['dm','cm',10]
]
function convert(idx,n,extra=0,mc=false){
 const [u,v,k]=conversions[idx],total=n*k+extra
 const amount=n+' '+u+(extra?' '+extra+' '+v:'')
 const why=`1 ${u} = ${fmt(k)} ${v}. Ta có ${n} × ${fmt(k)}${extra?' + '+extra:''} = ${fmt(total)} (${v}).`
 const display=eq(amount+' = ? '+v)
 return mc?oneOf('Điền số thích hợp.',total,[total-k,total+k],why,display):Q('Điền số thích hợp.',display,total,why,null,v)
}
function duration3(h,m,h2,m2,activity){
 const result=(h2-h)*60+m2-m,t=(hh,mm)=>hh+' giờ'+(mm?' '+mm+' phút':'')
 const why=h===h2?`Hai thời điểm cùng giờ. Khoảng thời gian là ${m2} − ${m} = ${result} (phút).`:
 `Từ ${t(h,m)} đến ${h+1} giờ là ${60-m} phút. Thêm ${m2} phút được ${60-m} + ${m2} = ${result} (phút).`
 return Q(`${activity} bắt đầu lúc ${t(h,m)} và kết thúc lúc ${t(h2,m2)} cùng ngày. ${activity} kéo dài bao nhiêu phút?`,'',result,why,null,'phút')
}
function dial3(h,m){
 let d=dot(90,90,88,'#207fa0')+dot(90,90,82,'#fff')
 for(let i=0;i<60;i++) d+=`<path d="M90 11v${i%5?4:8}" stroke="#52637b" stroke-width="${i%5?1:2.8}" transform="rotate(${6*i} 90 90)"/>`
 for(let i=1;i<=12;i++){
  const a=Math.PI*i/6
  d+=`<text x="${90+60*Math.sin(a)}" y="${95-60*Math.cos(a)}" text-anchor="middle" font-size="16" font-weight="900" fill="#13354e">${i}</text>`
 }
 d+=`<g stroke-linecap="round"><path d="M90 90V56" stroke="#e5663e" stroke-width="7" transform="rotate(${30*h+0.5*m} 90 90)"/><path d="M90 90V40" stroke="#1379c1" stroke-width="4" transform="rotate(${6*m} 90 90)"/></g>`+dot(90,90,5,'#193e58')
 const img=`<svg viewBox="0 0 180 180" class="dial" role="img" aria-label="Kim ngắn đang ở giữa số ${h} và ${h+1}. Kim dài cách số 12 một góc tương ứng ${m} vạch phút theo chiều kim đồng hồ.">${d}</svg>`
 const text=(a,b)=>a+' giờ '+b+' phút'
 return choices('Đồng hồ chỉ mấy giờ?',img,[text(h,m),text(h+1,m),text(h,m+5),text(h,m-5)],`Kim ngắn đã qua số ${h} và chưa đến số ${h+1}. Kim dài chỉ vạch phút thứ ${m}, tính từ số 12. Đó là ${text(h,m)}.`)
}
function money(wallet,cost,item){
 const rest=wallet-cost
 return Q(`Bình có ${fmt(wallet)} đồng. Bình mua ${item} hết ${fmt(cost)} đồng. Bình còn lại bao nhiêu tiền?`,'',rest,`Lấy số tiền ban đầu trừ số tiền đã trả: ${fmt(wallet)} − ${fmt(cost)} = ${fmt(rest)} (đồng).`,null,'đồng')
}
function temp(morning,noon){
 return oneOf(`Buổi sáng trời ${morning} °C, buổi trưa ${noon} °C. Buổi trưa nóng hơn buổi sáng bao nhiêu độ C?`,noon-morning,[noon-morning+1,noon-morning-1],`Hiệu hai nhiệt độ là ${noon} − ${morning} = ${noon-morning} (°C).`)
}
function roman(n){
 const names=['','I','II','III','IV','V','VI','VII','VIII','IX','X','XI','XII','XIII','XIV','XV','XVI','XVII','XVIII','XIX','XX','XXI']
 const v=n%10
 const why=names[v]+' là '+v
 return oneOf(`Số La Mã ${names[n]} có giá trị bao nhiêu?`,n,[n+1,n-1,n>=10?n-5:n+5],n>10?`X là 10, ${why}. ${names[n]} là ${10} + ${v} = ${n}.`:n===9?'I đứng trước X nên ta lấy 10 − 1 = 9.':'I đứng trước V nên ta lấy 5 − 1 = 4.')
}
function calendar(day,weekday,delta){
 const days=['thứ hai','thứ ba','thứ tư','thứ năm','thứ sáu','thứ bảy','chủ nhật']
 const end=day+delta,correct=days[(weekday+delta)%7]
 const upper=x=>x[0].toUpperCase()+x.slice(1)
 const opts=[correct,days[(weekday+delta+6)%7],days[(weekday+delta+1)%7]].map(upper)
 return choices(`Ngày ${day} tháng 5 là ${days[weekday]}. Ngày ${end} tháng 5 cùng năm là thứ mấy?`,'',opts,`Sau 7 ngày, ngày ${day+7} vẫn là ${days[weekday]}. ${delta===7?'Vậy ngày '+end+' là '+correct:'Đếm thêm '+(delta-7)+' ngày, ta đến '+correct}.`)
}
const diagram3=(contents,desc,view='0 0 300 150')=>`<svg role="img" aria-label="${desc}" class="diagram3" viewBox="${view}" fill="#174963" font-size="16" font-weight="850" text-anchor="middle">${contents}</svg>`
const label3=(x,y,t)=>`<text x="${x}" y="${y}">${t}</text>`
function rectangle(a,b,area=false){
 const sq=a===b,kind=sq?'hình vuông':'hình chữ nhật'
 const w=Math.min(196,100*a/b),h=w*b/a,x=144-w/2,y=86-h/2
 const drawing=`<rect x="${x}" y="${y}" width="${w}" height="${h}" fill="#cff4e8" stroke="#0e977c" stroke-width="3" rx="1"/>`+
 label3(144,y-10,a+' cm')+(sq?'':label3(x+w+32,91,b+' cm'))
 const img=diagram3(drawing,kind+' có '+(sq?'cạnh '+a+' cm':'chiều dài '+a+' cm và chiều rộng '+b+' cm'))
 const method=area?(sq?'Lấy độ dài cạnh nhân với chính nó':'Lấy chiều dài nhân với chiều rộng'):(sq?'Nhân độ dài cạnh với 4':'Cộng chiều dài và chiều rộng rồi nhân với 2')
 const line=area?`${a} × ${b}`:sq?`${a} × 4`:`(${a} + ${b}) × 2`
 const answer=area?a*b:2*(a+b),u=area?'cm²':'cm'
 return Q('Tính '+(area?'diện tích ':'chu vi ')+kind+' dưới đây.',img,answer,`${method}: ${line} = ${answer} (${u}).`,null,u)
}
function inverseSide(n,area){
 const p=4*n
 const formula=`Một hình vuông có chu vi ${p} cm.`
 return Q(`${formula} ${area?'Diện tích hình vuông đó bằng bao nhiêu?':'Mỗi cạnh hình vuông dài bao nhiêu?'}`,'',area?n*n:n,`Độ dài cạnh là ${p} : 4 = ${n} (cm).`+(area?` Diện tích là ${n} × ${n} = ${n*n} (cm²).`:''),null,area?'cm²':'cm')
}
function middle(n,half,letters){
 const [a,b,c]=letters.split(''),labels=[a,b,c].map((s,k)=>dot(30+120*k,53,5,'#0c8f7c')+label3(30+k*120,79,s)).join('')
 const pic=diagram3('<path d="M30 53H270M86 46V60M206 46V60" stroke="#16836e" stroke-width="3"/>'+labels+label3(half?150:90,31,(half?n*2:n)+' cm'),letters.split('').join(', ')+' thẳng hàng. '+b+' là trung điểm.','0 0 300 95')
 const seg=half?a+c:a+b,target=half?b+c:a+c
 return Q(`${b} là trung điểm của ${a+c}. Biết ${seg} dài ${half?n*2:n} cm. Đoạn ${target} dài bao nhiêu xăng-ti-mét?`,pic,half?n:n*2,`${a+b} và ${b+c} dài bằng nhau. ${target} dài ${half?(n*2)+' : 2 = '+n:n+' × 2 = '+(2*n)} (cm).`,null,'cm')
}
function diameter(n,half){
 const img=diagram3('<circle cx="150" cy="75" r="65" fill="#e2f6fe" stroke="#3184c4" stroke-width="3"/><path d="M85 75H215" stroke="#3184c4" stroke-width="3"/><path d="M85 75H'+(half?'215':'150')+'" stroke="#f27732" stroke-width="4"/>'+dot(150,75,4,'#1c3453')+label3(72,80,'A')+label3(228,80,'B')+label3(150,98,'O')+label3(half?150:118,65,(half?2*n:n)+' cm'),'Hình tròn tâm O. AB là đường kính và OA là bán kính.')
 const ans=half?n:2*n
 return Q(`Hình tròn tâm O có ${half?'đường kính AB':'bán kính OA'} dài ${half?2*n:n} cm. ${half?'Bán kính OA':'Đường kính AB'} dài bao nhiêu?`,img,ans,`Đường kính dài gấp đôi bán kính. ${half?'OA = '+2*n+' : 2':'AB = '+n+' × 2'} = ${ans} (cm).`,null,'cm')
}
function angles(idx,variant){
 const polys=['M0 4V58H54','M30 4L0 58H54','M-22 8L0 58H54']
 const labs=['A','B','C']
 const v=labs.map((l,i)=>{
  const j=i===idx?0:1+(i+variant)%2
  const d=variant===1?'translate(40 62) rotate(180 0 0)':''
  return `<g transform="translate(${29+i*97} 9)"><path d="${polys[j]}" transform="${d}" stroke="${['#208bb9','#ec8437','#0b9670'][i]}" stroke-width="5" stroke-linecap="round" stroke-linejoin="round" fill="none"/>${label3(18,89,l)}</g>`
 }).join('')
 return Q('Hình nào có góc vuông?',diagram3(v,'Ba góc A, B và C','0 0 300 110'),labs[idx],`Ở hình ${labs[idx]}, một cạnh nằm ngang, một cạnh thẳng đứng. Hai cạnh tạo thành góc vuông, vừa khít với góc vuông của ê ke.`,labs)
}
function data3(product,items,nums,kind){
 const header=items.map(x=>'<th scope="col">'+x+'</th>').join('')
 const chart=`<table class="data3"><caption>Số ${product} của ba bạn</caption><thead><tr>${header}</tr></thead><tbody><tr>${nums.map(v=>'<td>'+v+'</td>').join('')}</tr></tbody></table>`
 const max=Math.max(...nums),min=Math.min(...nums)
 if(kind===0)return Q(`Ba bạn có tất cả bao nhiêu ${product}?`,chart,nums.reduce((s,v)=>s+v,0),`Cộng số ${product} của ba bạn: ${nums.join(' + ')} = ${nums[0]+nums[1]+nums[2]}.`,null,product)
 if(kind===1)return Q(`Bạn nào có nhiều ${product} nhất?`,chart,items[nums.indexOf(max)],`Số lớn nhất là ${max}. Đó là số ${product} của ${items[nums.indexOf(max)]}.`,items)
 return Q(`Số ${product} nhiều nhất và ít nhất chênh nhau bao nhiêu?`,chart,max-min,`Số lớn nhất là ${max}, số bé nhất là ${min}. Hiệu là ${max} − ${min} = ${max-min}.`,null,product)
}
function chance(red,blue,color){
 const ans=color==='xanh'&&blue===0||color==='vàng'?'Không thể':color==='đỏ'&&blue===0?'Chắc chắn':'Có thể'
 const why=color==='vàng'?'Trong túi không có bi vàng.':blue===0?'Trong túi chỉ có bi đỏ.':'Trong túi có cả bi đỏ và bi xanh nên có thể lấy được một trong hai màu.'
 const content=red+' viên bi đỏ'+(blue?' và '+blue+' viên bi xanh':'')
 return Q(`Túi chỉ có ${content}. Lấy ngẫu nhiên 1 viên bi. Khả năng lấy được bi ${color} là gì?`,'',ans,why,['Chắc chắn','Có thể','Không thể'])
}
function solids(cube,part){
 const kind=cube?'hình lập phương':'hình hộp chữ nhật'
 const n=[6,8,12][part],word=['mặt','đỉnh','cạnh'][part]
 const txt=['Mặt trên, mặt dưới và 4 mặt xung quanh tạo thành 6 mặt.','Mặt trên có 4 đỉnh và mặt dưới có 4 đỉnh. Tổng cộng có 8 đỉnh.','Mặt trên và mặt dưới mỗi mặt có 4 cạnh. Thêm 4 cạnh nối hai mặt, ta có 12 cạnh.']
 return oneOf(`Một ${kind} có bao nhiêu ${word}?`,n,[6,8,12].filter(x=>x!==n),txt[part])
}
function problem(prompt,answer,unit,why){
 return Q(prompt,'',answer,why,null,unit)
}
// Học kỳ I • Đề 01–20
const tests=[
 [
  value(583,2), operation(248,'+',135), operation(7,'×',6,true), operation(48,':',8,true),
  unknown(87,'−',25,true), convert(1,6,4,true), fraction(4), expr(35,'+',6,'×',4),
  factor(36,6,'cm'),
  problem('Tổ Một trồng 24 cây. Tổ Hai trồng nhiều hơn tổ Một 8 cây. Cả hai tổ trồng bao nhiêu cây?',56,'cây','Tổ Hai trồng 24 + 8 = 32 (cây). Cả hai tổ trồng 24 + 32 = 56 (cây).')
 ],[
  pattern3(125,5,3),extreme3([407,470,704,740],false),operation(732,'−',248,true),operation(8,'×',9),
  rem(53,6,true),middle(8,true,'AMB'),angles(0,0),expr(72,':',9,'+',34),
  temp(22,31),
  problem('Mỗi hộp có 8 chiếc bút. Cô giáo mua 6 hộp rồi phát cho học sinh 35 chiếc. Cô còn lại mấy chiếc bút?',13,'chiếc bút','Có tất cả 8 × 6 = 48 (chiếc bút). Còn lại 48 − 35 = 13 (chiếc bút).')
 ],[
  makeNum(709),nextNumber(699,true),operation(356,'+',284,true),operation(63,':',7),
  compare3(8,'×',5,42),unknown(7,'×',9,false),convert(8,7,3),solids(true,0),
  portion(54,6,'nhãn vở'),
  problem('Trong vườn có 7 hàng hoa, mỗi hàng có 9 cây. Bác làm vườn trồng thêm 18 cây nữa. Vườn có tất cả bao nhiêu cây hoa?',81,'cây hoa','Bảy hàng có 9 × 7 = 63 (cây). Trồng thêm 18 cây thì có 63 + 18 = 81 (cây).')
 ],[
  extreme3([896,968,986,869],true),operation(900,'−',327),operation(23,'×',3,true),unknown(56,':',8,true),
  expr(43,'+',29,':',8,true),fraction(6),convert(1,9,2),diameter(5,false),
  scale(14,3,true,'sợi dây'),
  problem('Thư viện có 125 cuốn truyện tranh và 94 cuốn truyện chữ. Các bạn mượn 68 cuốn. Thư viện còn mấy cuốn truyện?',151,'cuốn truyện','Ban đầu có 125 + 94 = 219 (cuốn). Còn lại 219 − 68 = 151 (cuốn).')
 ],[
  value(762,1),pattern3(980,-20,2),operation(156,'+',475),operation(84,':',4,true),
  rem(68,7,false),convert(9,8,5,true),middle(12,false,'PMQ'),expr(100,'−',8,'×',7),
  factor(72,9,'m'),
  problem('Minh có 36 viên bi. Minh cho em một phần tư số bi. Minh còn lại bao nhiêu viên bi?',27,'viên bi','Em nhận 36 : 4 = 9 (viên bi). Minh còn 36 − 9 = 27 (viên bi).')
 ],[
  makeNum(952),operation(615,'−',269,true),operation(132,'×',3),operation(54,':',6,true),
  unknown(355,'+',208,false),compare3(32,':',4,8),angles(2,1),temp(17,26),
  expr(86,'−',38,':',6,true),
  problem('Một cửa hàng có 5 túi táo, mỗi túi 12 quả. Người bán chia đều tất cả số táo vào 4 giỏ. Mỗi giỏ có mấy quả táo?',15,'quả táo','Có 12 × 5 = 60 (quả táo). Chia đều vào 4 giỏ, mỗi giỏ có 60 : 4 = 15 (quả táo).')
 ],[
  nextNumber(500,false),operation(482,'+',249,true),operation(96,':',3),rem(74,9,true),
  expr(6,'×',9,'−',27),fraction(3),convert(0,4,20,true),diameter(7,true),
  portion(72,8,'chiếc kẹo'),
  problem('Mai đọc 18 trang sách vào thứ bảy. Chủ nhật Mai đọc gấp đôi số trang ngày thứ bảy. Cả hai ngày Mai đọc mấy trang?',54,'trang','Chủ nhật Mai đọc 18 × 2 = 36 (trang). Cả hai ngày là 18 + 36 = 54 (trang).')
 ],[
  pattern3(207,100,1),value(834,2),operation(804,'−',376),operation(42,'×',6,true),
  compare3(7,'×',8,55),unknown(72,':',9,false),solids(false,1),convert(1,15,6),
  factor(56,7,'cm'),
  problem('Có 58 học sinh đi tham quan. Mỗi xe chở được nhiều nhất 9 học sinh. Cần ít nhất bao nhiêu xe để chở hết các bạn?',7,'xe','58 : 9 = 6 (dư 4). Sáu xe chở 54 bạn. Cần thêm 1 xe cho 4 bạn còn lại, vậy cần 7 xe.')
 ],[
  extreme3([621,216,612,261],false),operation(267,'+',518),operation(125,'×',4,true),operation(144,':',6),
  expr(65,'+',56,':',7),temp(24,33),middle(14,true,'CMD'),fraction(5),
  unknown(602,'−',175,false),
  problem('Một can có 800 ml nước. Mẹ rót ra 3 cốc, mỗi cốc 150 ml. Can còn lại bao nhiêu mi-li-lít nước?',350,'ml','Ba cốc có 150 × 3 = 450 (ml). Can còn 800 − 450 = 350 (ml).')
 ],[
  makeNum(605),nextNumber(899,true),operation(720,'−',458,true),rem(95,8,true),
  unknown(28,'×',3,true),angles(1,0),convert(8,23,5,true),expr(150,'−',54,':',4,true),
  scale(84,4,false,'đoạn ruy băng'),
  problem('Có 216 quyển vở chia đều cho 3 lớp. Mỗi lớp lại chia đều số vở của mình cho 4 tổ. Mỗi tổ nhận mấy quyển vở?',18,'quyển vở','Mỗi lớp nhận 216 : 3 = 72 (quyển). Mỗi tổ nhận 72 : 4 = 18 (quyển).')
 ],[
  value(416,1),operation(394,'+',276,true),operation(83,'×',7),operation(315,':',5,true),
  compare3(144,':',4,38),fraction(8),middle(18,false,'ENF'),expr(7,'×',6,'+',159),
  convert(1,24,3),
  problem('Bà thu được 156 kg ngô vào buổi sáng. Buổi chiều bà thu ít hơn buổi sáng 39 kg. Cả ngày bà thu được bao nhiêu ki-lô-gam ngô?',273,'kg','Buổi chiều thu 156 − 39 = 117 (kg). Cả ngày thu 156 + 117 = 273 (kg).')
 ],[
  pattern3(505,50,3),extreme3([981,198,819,918],true),operation(1000,'−',643),operation(234,'×',4,true),
  rem(137,5,false),expr(246,'+',123,'−',97),solids(true,2),temp(19,27),
  portion(84,7,'tấm thiệp'),
  problem('Một khay có 6 chiếc bánh. Cửa hàng có 18 khay và bán đi 49 chiếc bánh. Còn lại bao nhiêu chiếc bánh?',59,'chiếc bánh','Có 18 × 6 = 108 (chiếc bánh). Còn lại 108 − 49 = 59 (chiếc bánh).')
 ],[
  makeNum(390),operation(158,'+',687),operation(432,':',8,true),unknown(178,'+',396,true),
  expr(84,':',7,'×',6),diameter(8,false),compare3(9,'×',9,81),convert(9,34,6),
  factor(81,9,'cm'),
  problem('Hùng mua 3 gói hạt giống, mỗi gói có 24 hạt. Hùng gieo một phần ba số hạt đã mua. Hùng còn lại mấy hạt?',48,'hạt','Hùng có 24 × 3 = 72 (hạt). Đã gieo 72 : 3 = 24 (hạt). Còn lại 72 − 24 = 48 (hạt).')
 ],[
  nextNumber(1000,false),value(259,2),operation(931,'−',487,true),operation(109,'×',6),
  rem(247,6,true),angles(0,1),expr(200,'−',144,':',8),convert(1,30,7,true),
  scale(63,7,false,'thanh gỗ'),
  problem('Cô Hoa có 72 bông hồng. Cô cắm vào 5 lọ, mỗi lọ 8 bông. Số hoa còn lại cô bó thành từng bó 4 bông. Cô bó được bao nhiêu bó?',8,'bó','Đã cắm 8 × 5 = 40 (bông). Còn 72 − 40 = 32 (bông). Bó được 32 : 4 = 8 (bó).')
 ],[
  pattern3(760,-30,2),operation(475,'+',388,true),operation(648,':',9),compare3(38,'×',5,180),
  unknown(96,':',6,false),fraction(7),middle(25,true,'GKH'),expr(36,'+',64,'×',7,true),
  convert(0,7,8),
  problem('Thùng thứ nhất đựng 125 l dầu. Thùng thứ hai đựng gấp 3 lần thùng thứ nhất. Hai thùng có tất cả bao nhiêu lít dầu?',500,'l','Thùng thứ hai đựng 125 × 3 = 375 (l). Hai thùng đựng 125 + 375 = 500 (l).')
 ],[
  extreme3([852,825,582,528],false),makeNum(804),operation(750,'−',296),operation(116,'×',8,true),
  rem(326,7,true),expr(96,':',4,'+',57),diameter(9,true),temp(13,24),
  portion(96,4,'bút chì'),
  problem('Một cuộn vải dài 360 m. Người bán cắt 85 m vào buổi sáng và 96 m vào buổi chiều. Cuộn vải còn dài bao nhiêu mét?',179,'m','Đã cắt 85 + 96 = 181 (m). Còn lại 360 − 181 = 179 (m).')
 ],[
  value(978,1),operation(582,'+',329),operation(504,':',7,true),unknown(140,'×',5,true),
  expr(345,'−',165,':',6,true),compare3(168,':',8,21),solids(false,0),convert(1,48,9,true),
  scale(37,5,true,'đoạn chỉ'),
  problem('Có 254 kg gạo. Người ta dùng các túi, mỗi túi đựng đúng 8 kg. Sau khi đóng được nhiều túi đầy nhất, còn thừa mấy ki-lô-gam gạo?',6,'kg','254 : 8 = 31 (dư 6), vì 31 × 8 = 248 và 254 − 248 = 6. Còn thừa 6 kg.')
 ],[
  pattern3(995,-5,1),nextNumber(609,true),operation(902,'−',568,true),operation(78,'×',9),
  rem(413,8,false),angles(1,1),fraction(9),expr(90,'+',315,':',5),
  convert(8,36,7),
  problem('Nhà sách nhập 8 thùng, mỗi thùng 45 quyển truyện. Nhà sách chia đều số truyện vào 6 ngăn. Mỗi ngăn có bao nhiêu quyển?',60,'quyển truyện','Số truyện là 45 × 8 = 360 (quyển). Mỗi ngăn có 360 : 6 = 60 (quyển).')
 ],[
  makeNum(870),extreme3([609,960,690,906],true),operation(349,'+',576),operation(816,':',4,true),
  unknown(703,'−',285,true),diameter(12,false),compare3(114,'×',3,343),convert(9,52,8),
  expr(52,'+',68,'×',8,true),
  problem('Mỗi ngày An tập đàn 25 phút, riêng chủ nhật tập 40 phút. Từ thứ hai đến hết chủ nhật trong một tuần, An tập tất cả bao nhiêu phút?',190,'phút','Sáu ngày đầu tuần tập 25 × 6 = 150 (phút). Tính thêm chủ nhật, An tập 150 + 40 = 190 (phút).')
 ],[
  value(507,2),pattern3(321,111,3),operation(860,'−',497),operation(207,'×',4,true),
  rem(659,9,true),middle(32,false,'IKL'),angles(2,0),expr(728,':',7,'−',96),
  factor(96,8,'cm'),
  problem('Một trường có 486 học sinh. Có 198 bạn đến trường bằng xe buýt, số còn lại đi bộ hoặc đi xe đạp. Biết 125 bạn đi bộ. Có bao nhiêu bạn đi xe đạp?',163,'bạn','Có 486 − 198 = 288 (bạn) đi bộ hoặc đi xe đạp. Số bạn đi xe đạp là 288 − 125 = 163 (bạn).')
 ],
 // Học kỳ II • Đề 21–40
 [
  value(4628,3),operation(2748,'+',3567),operation(4321,'−',1635,true),operation(1234,'×',3),
  roman(14),dial3(8,20),convert(2,3,250),rectangle(12,7),compare3(960,':',4,230),
  problem('Một vườn cam thu được 1 250 quả ngày đầu. Ngày sau thu nhiều hơn ngày đầu 375 quả. Hai ngày thu được mấy quả cam?',2875,'quả cam','Ngày sau thu 1 250 + 375 = 1 625 (quả). Cả hai ngày thu 1 250 + 1 625 = 2 875 (quả).')
 ],[
  makeNum(8075),nextNumber(9999,true),operation(8052,'−',4786),operation(3654,':',6,true),
  unknown(460,'×',5,true),rectangle(6,6,true),money(20000,8500,'một chiếc bút'),chance(3,4,'xanh'),
  data3('viên bi',['An','Hà','Bảo'],[15,19,23],0),
  problem('Xe thứ nhất chở 2 450 kg gạo, xe thứ hai chở ít hơn 350 kg. Cả hai xe chở được bao nhiêu ki-lô-gam gạo?',4550,'kg','Xe thứ hai chở 2 450 − 350 = 2 100 (kg). Cả hai xe chở 2 450 + 2 100 = 4 550 (kg).')
 ],[
  rounded(4758,2),extreme3([4350,4530,4305,4503],true),operation(3846,'+',4278,true),operation(2056,'×',4),
  rem(1657,8,true),expr(5600,'−',1250,'×',3),convert(5,2,15,true),rectangle(15,8,true),
  duration3(7,35,8,15,'Tiết học'),
  problem('Một cuộn dây dài 9 000 cm được chia thành 6 đoạn bằng nhau. Người ta dùng 2 đoạn. Đã dùng bao nhiêu xăng-ti-mét dây?',3000,'cm','Mỗi đoạn dài 9 000 : 6 = 1 500 (cm). Hai đoạn dài 1 500 × 2 = 3 000 (cm).')
 ],[
  pattern3(6200,250,2),roman(9),operation(9375,'−',4869),operation(8400,':',7,true),
  compare3(1350,'+',2175,3525),calendar(3,1,9),rectangle(19,19),data3('bông hoa',['Mai','Thư','Lâm'],[27,35,29],1),
  convert(4,5,325),
  problem('Một quyển vở giá 6 000 đồng. Lan mua 3 quyển và trả 20 000 đồng. Người bán cần trả lại Lan bao nhiêu tiền?',2000,'đồng','Ba quyển vở giá 6 000 × 3 = 18 000 (đồng). Tiền trả lại là 20 000 − 18 000 = 2 000 (đồng).')
 ],[
  nextNumber(7000,false),value(8532,2),operation(4796,'+',3297),operation(1008,'×',8,true),
  unknown(7280,':',8,true),dial3(4,35),convert(3,4,50,true),inverseSide(9,false),
  expr(956,'+',124,':',9,true),
  problem('Một khu vườn hình chữ nhật dài 16 m, rộng 9 m. Người ta rào xung quanh và chừa một lối vào rộng 2 m. Cần bao nhiêu mét hàng rào?',48,'m','Chu vi là (16 + 9) × 2 = 50 (m). Trừ phần lối vào, cần 50 − 2 = 48 (m).')
 ],[
  rounded(8463,3),operation(7000,'−',3248,true),operation(5616,':',9),rem(4725,6,true),
  expr(1420,'+',326,'×',5),rectangle(18,5,true),chance(7,0,'đỏ'),data3('nhãn dán',['Hân','Phúc','Dũng'],[32,14,26],2),
  money(50000,23500,'một hộp màu'),
  problem('Có 2 400 cây giống. Người ta trồng một phần tư số cây vào buổi sáng và 750 cây vào buổi chiều. Còn lại mấy cây chưa trồng?',1050,'cây','Buổi sáng trồng 2 400 : 4 = 600 (cây). Còn lại 2 400 − 600 − 750 = 1 050 (cây).')
 ],[
  makeNum(30208),extreme3([25016,25106,20516,25061],false),operation(14372,'+',25984),operation(2148,'×',4,true),
  compare3(6408,':',8,810),diameter(16,true),convert(2,6,75),calendar(10,6,7),
  duration3(14,15,14,55,'Buổi tập bơi'),
  problem('Tháng trước xưởng làm 4 560 đôi giày. Tháng này làm gấp đôi tháng trước. Cả hai tháng làm bao nhiêu đôi giày?',13680,'đôi giày','Tháng này làm 4 560 × 2 = 9 120 (đôi). Hai tháng làm 4 560 + 9 120 = 13 680 (đôi).')
 ],[
  value(83617,4),pattern3(50000,-2500,2),operation(65042,'−',28976,true),operation(12564,':',4),
  roman(16),rectangle(23,6),dial3(9,45),expr(7200,':',8,'+',4567),
  data3('cuốn sách',['Trang','Dung','Hải'],[16,22,18],0),
  problem('Một túi đựng 350 g hạt. An mua 4 túi rồi dùng hết 600 g. An còn lại bao nhiêu gam hạt?',800,'g','Bốn túi có 350 × 4 = 1 400 (g). An còn 1 400 − 600 = 800 (g).')
 ],[
  rounded(25739,3),nextNumber(49999,true),operation(35864,'+',27459),operation(12054,'×',5,true),
  rem(8247,5,false),convert(4,12,80,true),inverseSide(11,true),chance(4,5,'vàng'),
  unknown(45200,'−',17650,false),
  problem('Một cửa hàng có 9 600 ml sữa, rót đều vào 8 chai. Cửa hàng bán 3 chai. Đã bán bao nhiêu mi-li-lít sữa?',3600,'ml','Một chai có 9 600 : 8 = 1 200 (ml). Ba chai có 1 200 × 3 = 3 600 (ml).')
 ],[
  makeNum(70036),value(63905,3),operation(82061,'−',39476,true),operation(36072,':',6),
  compare3(12345,'×',3,37035),rectangle(20,12,true),money(100000,42500,'một cuốn truyện'),dial3(10,25),
  expr(70000,'−',8064,':',7),
  problem('Một khu đất hình chữ nhật rộng 8 m, chiều dài gấp 3 lần chiều rộng. Tính chu vi khu đất đó.',64,'m','Chiều dài là 8 × 3 = 24 (m). Chu vi là (24 + 8) × 2 = 64 (m).')
 ],[
  pattern3(29600,200,3),rounded(48765,4),operation(42679,'+',37852,true),operation(9046,'×',7),
  rem(12345,8,true),convert(6,3,5,true),middle(125,true,'MON'),data3('ngôi sao',['Nam','Bình','Vy'],[46,38,52],1),
  expr(18000,'+',4500,':',5,true),
  problem('Bố mua 2 quả bóng, mỗi quả giá 32 000 đồng và một dây nhảy giá 15 000 đồng. Bố đã trả tất cả bao nhiêu tiền?',79000,'đồng','Hai quả bóng giá 32 000 × 2 = 64 000 (đồng). Tổng số tiền là 64 000 + 15 000 = 79 000 (đồng).')
 ],[
  extreme3([60890,60980,69800,69080],true),roman(19),operation(90000,'−',48652),operation(70035,':',5,true),
  unknown(8505,'×',4,true),rectangle(17,17,true),calendar(7,2,12),convert(3,9,125),
  duration3(16,45,17,20,'Trận đấu'),
  problem('Một đội sửa đường dự định sửa 28 000 m. Hai tuần đầu, mỗi tuần sửa được 9 250 m. Đội còn phải sửa bao nhiêu mét đường?',9500,'m','Hai tuần sửa 9 250 × 2 = 18 500 (m). Còn lại 28 000 − 18 500 = 9 500 (m).')
 ],[
  value(91452,2),rounded(64350,2),operation(56218,'+',19783),operation(23456,'×',3,true),
  expr(5600,':',7,'×',8),dial3(2,15),inverseSide(16,false),chance(9,0,'xanh'),
  data3('viên sỏi',['Liên','Nhi','Bắc'],[44,19,31],2),
  problem('Có 3 425 học sinh tham gia ngày hội. Ban tổ chức xếp mỗi hàng 8 bạn, hàng cuối có thể ít hơn. Cần ít nhất mấy hàng?',429,'hàng','3 425 : 8 = 428 (dư 1). Cần thêm 1 hàng cho bạn còn lại, nên có 429 hàng.')
 ],[
  nextNumber(99999,true),makeNum(58004),operation(73014,'−',25689),operation(48576,':',8,true),
  compare3(5072,'+',8999,14072),rectangle(32,14),convert(5,4,35,true),money(50000,36700,'một quả cầu lông'),
  expr(34567,'+',28000,':',7),
  problem('Lan dán kín một tấm bìa hình chữ nhật dài 18 cm, rộng 12 cm bằng các ô vuông diện tích 1 cm². Lan đã dán 137 ô. Lan cần dán thêm bao nhiêu ô?',79,'ô','Diện tích là 18 × 12 = 216 (cm²), cần 216 ô. Số ô còn thiếu là 216 − 137 = 79 (ô).')
 ],[
  pattern3(80300,-300,1),value(75426,4),operation(28749,'+',49587),operation(14706,'×',6,true),
  rem(34568,7,true),diameter(23,false),calendar(14,5,10),convert(2,12,30),
  data3('thẻ hình',['Sơn','Lan','An'],[23,45,16],0),
  problem('Một thùng có 15 000 ml nước. Người ta dùng 6 ca, mỗi ca múc đầy 850 ml nước từ thùng. Thùng còn bao nhiêu mi-li-lít nước?',9900,'ml','Đã múc 850 × 6 = 5 100 (ml). Thùng còn 15 000 − 5 100 = 9 900 (ml).')
 ],[
  rounded(35492,3),extreme3([70150,71500,70510,75010],false),operation(100000,'−',67943),operation(64260,':',9,true),
  unknown(32875,'+',19540,false),rectangle(26,9,true),roman(12),dial3(6,40),
  expr(85000,'−',7206,'×',5),
  problem('Một nhà máy sản xuất 6 048 hộp bánh trong 7 ngày, mỗi ngày như nhau. Trong 3 ngày, nhà máy sản xuất bao nhiêu hộp bánh?',2592,'hộp bánh','Mỗi ngày làm 6 048 : 7 = 864 (hộp). Ba ngày làm 864 × 3 = 2 592 (hộp).')
 ],[
  makeNum(90260),value(46831,3),operation(44738,'+',38965,true),operation(10735,'×',8),
  compare3(65000,'−',12800,52200),convert(4,25,604,true),inverseSide(12,true),duration3(9,50,10,12,'Chuyến xe'),
  data3('tấm ảnh',['Chi','Khôi','Na'],[56,61,45],1),
  problem('Một hình chữ nhật có chiều dài 21 cm, chiều rộng bằng một phần ba chiều dài. Diện tích hình chữ nhật bằng bao nhiêu?',147,'cm²','Chiều rộng là 21 : 3 = 7 (cm). Diện tích là 21 × 7 = 147 (cm²).')
 ],[
  pattern3(37500,5000,4),nextNumber(80000,false),operation(81725,'−',56837,true),operation(40968,':',6),
  rem(63527,9,false),rectangle(35,35),convert(7,5,3,true),money(100000,78500,'một chiếc ba lô'),
  expr(14085,'+',3129,':',3,true),
  problem('Có 8 640 cây giống. Người ta chuyển đi một nửa số cây, rồi trồng đều số còn lại thành 6 hàng. Mỗi hàng có bao nhiêu cây?',720,'cây','Một nửa còn lại là 8 640 : 2 = 4 320 (cây). Mỗi hàng có 4 320 : 6 = 720 (cây).')
 ],[
  rounded(93501,4),roman(17),operation(45678,'+',34567),operation(18009,'×',5,true),
  unknown(84042,':',7,true),diameter(18,true),dial3(11,10),chance(5,3,'đỏ'),
  data3('bút màu',['Hạ','Linh','Đức'],[48,25,36],2),
  problem('Bốn lớp cùng gom được 1 632 kg giấy, mỗi lớp gom được như nhau. Lớp 3A tặng đi 125 kg trong phần của mình. Lớp 3A còn bao nhiêu ki-lô-gam giấy?',283,'kg','Lớp 3A gom 1 632 : 4 = 408 (kg). Còn lại 408 − 125 = 283 (kg).')
 ],[
  value(50672,2),extreme3([99809,99089,99890,98990],true),operation(94003,'−',48579),operation(81072,':',8,true),
  compare3(9056,'×',6,54330),calendar(2,3,13),rectangle(28,15,true),convert(3,15,600,true),
  expr(94000,'−',12475,'×',4),
  problem('Nhà sách bán 3 quyển truyện, mỗi quyển giá 18 000 đồng. Khách đưa tờ 100 000 đồng. Nhà sách phải trả lại bao nhiêu tiền?',46000,'đồng','Ba quyển truyện giá 18 000 × 3 = 54 000 (đồng). Trả lại 100 000 − 54 000 = 46 000 (đồng).')
 ]
]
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
