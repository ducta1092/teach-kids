(() => {
'use strict'
const course={"grade": 3, "advanced": true, "key": "vuontoan.grade3.advanced.2026.v1", "levels": ["Trung bình khó", "Khó"], "heading": "Toán nâng cao <span>lớp 3</span>", "name": "Toán nâng cao lớp 3", "help": "Chọn mức <b>Trung bình khó</b> hoặc <b>Khó</b>. Mỗi mức có 10 đề. Em có thể dùng giấy nháp để tìm quy luật và thử đáp án.", "download": "vuon-toan-nang-cao-lop-3.html"}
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
// Các dạng toán suy luận dùng hình vẽ, đếm, làm ngược và chia thành các phần bằng nhau.
function growing(a,d,more){
 const list=[a]
 const diffs=Array.from({length:5},(_,i)=>d+more*i)
 for(const step of diffs)list.push(list.at(-1)+step)
 return written('Tìm số tiếp theo của dãy. Mỗi lần, số được cộng thêm tăng cùng một lượng.',list.at(-1),'',`Các bước cộng lần lượt là ${diffs.join(', ')}. Mỗi bước tăng thêm ${more}. Ta có ${list[4]} + ${diffs[4]} = ${list[5]}.`,tiles([...list.slice(0,-1),'?']))
}
function threeNums(mid,size,which){
 const span=(size-1)/2,total=mid*size,num=mid+span*which
 const what=which===0?'ở giữa':which===1?'lớn nhất':'bé nhất'
 const nums=Array.from({length:size},(_,i)=>mid-span+i)
 return pick(`Tổng của ${size} số tự nhiên liên tiếp là ${fmt(total)}. Số ${what} là số nào?`,num,[num-1,num+1,num+2],`Mỗi cặp cách đều số ở giữa có tổng bằng hai lần số ở giữa. Số ở giữa là ${fmt(total)} : ${size} = ${mid}. Các số là ${nums.join(', ')}. Số ${what} là ${num}.`)
}
function reverse3(n,add,mul,lose=0){
 const x=n+add,y=x*mul,end=y-lose
 const desc=lose?', sau đó trừ '+fmt(lose):''
 return written(`Một số được cộng thêm ${fmt(add)}, rồi nhân với ${mul}${desc} thì được ${fmt(end)}. Tìm số ban đầu.`,n,'','Làm ngược lại. '+(lose?`${fmt(end)} + ${fmt(lose)} = ${fmt(y)}. `:'')+`${fmt(y)} : ${mul} = ${fmt(x)}. Số ban đầu là ${fmt(x)} − ${fmt(add)} = ${fmt(n)}.`)
}
function repeated(n,word){
 const size=word.length,r=n%size,q=(n-r)/size,ans=word[(n-1)%size]
 const prompt=`Viết lặp lại nhóm chữ ${word} thành một dãy dài. Chữ ở vị trí thứ ${fmt(n)} là chữ gì?`
 const why=`Mỗi nhóm có ${size} chữ. ${fmt(n)} : ${size} = ${q}${r?' (dư '+r+')':''}. ${r?'Ta lấy chữ thứ '+r+' của nhóm kế tiếp':'Vị trí cần tìm là chữ cuối của nhóm thứ '+q}, đó là chữ ${ans}.`
 return Q(prompt,'',ans,why,[...new Set(word)])
}
function digits3(a,b,c,task){
 const lo=100*a+10*b+c,hi=100*c+10*b+a
 const prompt='Từ ba thẻ, dùng mỗi thẻ đúng một lần để lập số có ba chữ số. '
 const pic=tiles([b,c,a],'digitcards')
 if(task===2){
  const result=(100*c+10*a+b)-(100*a+10*c+b)
  return written(prompt+`Nếu hàng đơn vị là ${b}, số lớn hơn và số bé hơn chênh nhau bao nhiêu?`,result,'',`Hai số thỏa mãn là ${c}${a}${b} và ${a}${c}${b}. Hiệu là ${c}${a}${b} − ${a}${c}${b} = ${result}.`,pic)
 }
 return written(prompt+(task?'Tính tổng':'Tính hiệu')+' của số lớn nhất và số bé nhất.',task?hi+lo:hi-lo,'',`Số lớn nhất là ${hi}, số bé nhất là ${lo}. Ta có ${hi} ${task?'+':'−'} ${lo} = ${fmt(task?hi+lo:hi-lo)}.`,pic)
}
function remainder3(q,b,r,task){
 const a=q*b+r
 if(task===0)return written(`Một số chia cho ${b} được thương ${q} và dư ${r}. Tìm số đó.`,a,'',`Số bị chia bằng thương nhân với số chia rồi cộng số dư. ${q} × ${b} + ${r} = ${fmt(a)}.`)
 if(task===1)return pick(`Một số chia cho ${b} được thương ${q}. Số lớn nhất có thể là bao nhiêu?`,q*b+b-1,[q*b,q*b+b,q*b+b-2],`Số dư lớn nhất là ${b} − 1 = ${b-1}. Số lớn nhất cần tìm là ${q} × ${b} + ${b-1} = ${fmt(q*b+b-1)}.`)
 return pick(`Phải thêm ít nhất bao nhiêu vào ${fmt(a)} để được một số chia hết cho ${b}?`,b-r,[0,b-r+1,b-r+2],`${fmt(a)} : ${b} = ${q} (dư ${r}). Cần thêm ${b} − ${r} = ${b-r} để đủ một nhóm nữa.`)
}
function paired3(small,diff,askHigh){
 const total=2*small+diff,high=small+diff
 const diagram=`<div class="strip-sum"><div><span>An</span><i></i></div><div><span>Hà</span><i></i><b>+${diff}</b></div></div>`
 return written(`An và Hà có tất cả ${total} thẻ. Hà nhiều hơn An ${diff} thẻ. ${askHigh?'Hà':'An'} có mấy thẻ?`,askHigh?high:small,'thẻ',`Bớt phần hơn của Hà thì hai bạn có số thẻ bằng nhau. An có (${total} − ${diff}) : 2 = ${small} (thẻ).`+(askHigh?` Hà có ${small} + ${diff} = ${high} (thẻ).`:''),diagram)
}
function ages(age,ratio,years,after){
 const old=age*ratio,diff=old-age
 if(after)return written(`Hiện nay Lan ${age} tuổi, tuổi mẹ gấp ${ratio} lần tuổi Lan. Sau ${years} năm nữa, tổng số tuổi của hai mẹ con là bao nhiêu?`,old+age+2*years,'tuổi',`Mẹ hiện ${age} × ${ratio} = ${old} tuổi. Sau ${years} năm, mẹ ${old+years} tuổi, Lan ${age+years} tuổi. Tổng là ${old+years} + ${age+years} = ${old+age+2*years} (tuổi).`)
 return pick(`Hiện mẹ ${old} tuổi, Lan ${age} tuổi. Khi Lan ${age+years} tuổi, mẹ bao nhiêu tuổi?`,old+years,[old+years-1,old+years+1],`Mẹ luôn hơn Lan ${old} − ${age} = ${diff} (tuổi). Khi Lan ${age+years} tuổi thì mẹ ${age+years} + ${diff} = ${old+years} (tuổi).`)
}
function books(page,start){
 const amount=page-start+1
 const first=Math.max(0,Math.min(9,page)-start+1)
 const two=Math.max(0,Math.min(99,page)-Math.max(10,start)+1)
 const three=amount-first-two
 const why=[]
 if(first)why.push(`${first} số có một chữ số dùng ${first} chữ số`)
 if(two)why.push(`${two} số có hai chữ số dùng ${two} × 2 = ${two*2} chữ số`)
 if(three)why.push(`${three} số có ba chữ số dùng ${three} × 3 = ${three*3} chữ số`)
 return written(`Để đánh số trang từ trang ${start} đến hết trang ${page}, cần viết tất cả bao nhiêu chữ số?`,first+two*2+three*3,'chữ số',why.join('. ')+'. Tổng cộng '+[first,2*two,3*three].filter(Boolean).join(' + ')+' = '+(first+two*2+three*3)+' (chữ số).')
}
function feet(bird,rabbit){
 const n=bird+rabbit,total=bird*2+rabbit*4
 return written(`Có cả gà và thỏ, tổng cộng ${n} con với ${total} chân. Hỏi có mấy con thỏ?`,rabbit,'con thỏ',`Nếu tất cả là gà thì có ${n} × 2 = ${n*2} chân. Còn thiếu ${total} − ${n*2} = ${rabbit*2} chân. Mỗi con thỏ thêm 2 chân so với gà, nên có ${rabbit*2} : 2 = ${rabbit} con thỏ.`)
}
function fence(gaps,dist,closed){
 const length=gaps*dist,answer=gaps+(closed?0:1)
 return pick(closed?`Một bồn hoa có chu vi ${length} m. Trồng cây cách đều nhau ${dist} m quanh bồn theo một vòng kín. Cần bao nhiêu cây?`:`Dọc một đoạn đường thẳng dài ${length} m, cứ ${dist} m trồng một cây, có cây ở cả hai đầu. Hỏi có tất cả bao nhiêu cây?`,answer,[answer-1,answer+1],`Có ${length} : ${dist} = ${gaps} khoảng cách. `+(closed?`Trồng theo vòng kín, cây cuối cùng trùng với cây đầu nếu đếm thêm một lần, nên có ${answer} cây.`:`Trồng ở cả hai đầu nên có ${gaps} + 1 = ${answer} cây.`))
}
function box3(h,w,add){
 const p=2*(h+w)
 const total=w*(h+add)
 return written(`Hình chữ nhật có chu vi ${p} cm, chiều rộng ${w} cm. ${add?'Tăng chiều dài thêm '+add+' cm và giữ nguyên chiều rộng. ':''}Tính diện tích hình chữ nhật${add?' mới':''}.`,total,'cm²',`Nửa chu vi là ${p} : 2 = ${h+w} (cm). Chiều dài ban đầu là ${h+w} − ${w} = ${h} (cm). `+(add?`Chiều dài mới là ${h} + ${add} = ${h+add} (cm). `:'')+`Diện tích là ${h+add} × ${w} = ${total} (cm²).`)
}
function paper3(side,pieces){
 const blocks=Array.from({length:pieces},()=>'<i></i>').join('')
 return written(`Ghép ${pieces} hình vuông cạnh ${side} cm thành một hàng như hình. Chu vi hình chữ nhật mới là bao nhiêu?`,(pieces+1)*side*2,'cm',`Chiều dài là ${side} × ${pieces} = ${side*pieces} (cm). Chiều rộng là ${side} cm. Chu vi là (${side*pieces} + ${side}) × 2 = ${(pieces+1)*side*2} (cm).`,'<div class="squares">'+blocks+'</div>')
}
function grid3(rows,cols){
 const form=`<div class="square-grid" style="--cols:${cols}" role="img" aria-label="Lưới ${rows} hàng, ${cols} cột">${'<i></i>'.repeat(rows*cols)}</div>`
 const bySize=Array.from({length:Math.min(rows,cols)},(_,i)=>(rows-i)*(cols-i))
 const answer=bySize.reduce((a,b)=>a+b,0)
 return pick('Có tất cả bao nhiêu hình vuông lớn và nhỏ trong lưới?',answer,[answer-1,answer+1,rows*cols],bySize.map((c,i)=>`Cạnh ${i+1} ô có ${c} hình`).join('. ')+`. Tổng là ${bySize.join(' + ')} = ${answer} (hình vuông).`,form)
}
function change3(cost,qty,given,back=false){
 const total=cost*qty
 if(back)return written(`Huy mua ${qty} quyển vở cùng giá, đưa ${fmt(given)} đồng và được trả lại ${fmt(given-total)} đồng. Mỗi quyển vở giá bao nhiêu?`,cost,'đồng',`Số tiền đã mua vở là ${fmt(given)} − ${fmt(given-total)} = ${fmt(total)} (đồng). Mỗi quyển giá ${fmt(total)} : ${qty} = ${fmt(cost)} (đồng).`)
 return written(`Hai quyển vở cùng loại giá ${fmt(2*cost)} đồng. Lan mua ${qty} quyển như thế và đưa ${fmt(given)} đồng. Lan được trả lại bao nhiêu tiền?`,given-total,'đồng',`Một quyển giá ${fmt(cost*2)} : 2 = ${fmt(cost)} (đồng). ${qty} quyển giá ${fmt(cost)} × ${qty} = ${fmt(total)} (đồng). Trả lại ${fmt(given)} − ${fmt(total)} = ${fmt(given-total)} (đồng).`)
}
function travel3(h,m,stop,end){
 const full=60-m+end
 return pick(`Một chuyến xe đi từ ${h} giờ ${m} phút đến ${h+1} giờ ${end} phút cùng ngày. Xe dừng nghỉ ${stop} phút. Xe thực sự chạy mấy phút?`,full-stop,[full,full+stop,full-stop-5],`Từ khi đi đến lúc tới là (60 − ${m}) + ${end} = ${full} (phút). Trừ thời gian nghỉ: ${full} − ${stop} = ${full-stop} (phút).`)
}
function fraction3(n,k,extra){
 const left=n-n/k-extra
 return written(`Nam có ${n} viên bi. Nam tặng em 1/${k} số bi rồi tặng bạn thêm ${extra} viên. Nam còn mấy viên bi?`,left,'viên bi',`Nam tặng em ${n} : ${k} = ${n/k} (viên). Nam còn ${n} − ${n/k} − ${extra} = ${left} (viên).`)
}
function pieces3(cuts,minutes,reverse){
 const qty=cuts+1
 const time=cuts*minutes
 if(!reverse)return pick(`Cưa một thanh gỗ thành ${qty} đoạn, mỗi lần cưa đứt một đoạn mất ${minutes} phút. Không xếp chồng, không nghỉ. Cần bao nhiêu phút?`,time,[qty*minutes,time-minutes,time+1],`Cần ${qty} − 1 = ${cuts} lần cưa. Thời gian cưa là ${cuts} × ${minutes} = ${time} (phút).`)
 return written(`Một người cưa một thanh gỗ liên tục trong ${time} phút. Mỗi nhát cưa cắt rời một đoạn và mất ${minutes} phút. Sau đó có tất cả mấy đoạn gỗ?`,qty,'đoạn',`Có ${time} : ${minutes} = ${cuts} lần cưa. Mỗi lần cưa tăng thêm 1 đoạn, nên có ${cuts} + 1 = ${qty} (đoạn).`)
}
function ratio3(n,k,diff,larger){
 const total=diff?n*(k-1):n*(k+1)
 const prompt=diff?`Ngăn trên nhiều hơn ngăn dưới ${total} quyển sách.`:`Hai ngăn có tổng cộng ${total} quyển sách.`
 const pic=[1,k].map((v,i)=>'<div><span>'+(i?'Trên':'Dưới')+'</span>'+'<i></i>'.repeat(v)+'</div>').join('')
 return written(`${prompt} Ngăn trên có số sách gấp ${k} lần ngăn dưới. Ngăn ${larger?'trên':'dưới'} có bao nhiêu quyển?`,larger?n*k:n,'quyển sách',`Ngăn dưới là 1 phần, ngăn trên là ${k} phần. ${diff?'Phần hơn':'Tổng số sách'} ứng với ${k} ${diff?'−':'+'} 1 = ${diff?k-1:k+1} (phần). Một phần có ${total} : ${diff?k-1:k+1} = ${n} (quyển).`+(larger?` Ngăn trên có ${n} × ${k} = ${n*k} (quyển).`:''),'<div class="ratio3">'+pic+'</div>')
}
function isIt3(blue,red,yellow,threshold){

 const ans=threshold===1?blue+red+1:3*(threshold-1)+1
 const explanation=threshold===1?`Có thể lấy hết ${blue} + ${red} = ${blue+red} viên không vàng trước. Viên tiếp theo chắc chắn màu vàng. Cần ${blue+red} + 1 = ${ans} viên.`:
 `Có thể lấy ${threshold-1} viên mỗi màu mà chưa đủ ${threshold} viên cùng màu. Đó là ${threshold-1} × 3 = ${ans-1} viên. Thêm 1 viên bất kỳ sẽ có ${threshold} viên cùng màu, nên cần ${ans} viên.`
 return pick(`Hộp có ${blue} bi xanh, ${red} bi đỏ và ${yellow} bi vàng. Không nhìn, lấy ra từng viên và không bỏ lại. Lấy ít nhất mấy viên để chắc chắn có ${threshold===1?'1 viên vàng':threshold+' viên cùng màu'}?`,ans,[ans-1,ans+1,threshold===1?yellow:threshold],explanation)
}
const last3=[
 written('Lan có một số nhãn dán. Sau khi Lan cho em 12 chiếc thì số còn lại vừa đủ chia đều cho 5 bạn, mỗi bạn được 8 chiếc. Lúc đầu Lan có bao nhiêu nhãn dán?',52,'nhãn dán','Số nhãn dán chia cho các bạn là 8 × 5 = 40 (chiếc). Lúc đầu có 40 + 12 = 52 (chiếc).'),
 written('Ngày thứ nhất, cửa hàng bán một nửa số dưa. Ngày thứ hai bán nốt 36 quả. Biết cửa hàng không nhập thêm dưa, lúc đầu có bao nhiêu quả?',72,'quả dưa','36 quả là một nửa số dưa ban đầu. Lúc đầu cửa hàng có 36 × 2 = 72 (quả dưa).'),
 written('Để làm 3 chiếc bánh cần 450 g bột. Với cùng công thức đó, làm 7 chiếc bánh như vậy cần mấy gam bột?',1050,'g','Một chiếc bánh cần 450 : 3 = 150 (g). Bảy chiếc cần 150 × 7 = 1 050 (g).'),
 written('Bốn con mèo, mỗi con bắt được 2 con chuột mỗi ngày. Trong 3 ngày, cả bốn con mèo bắt được bao nhiêu con chuột?',24,'con chuột','Mỗi ngày cả bốn con mèo bắt 2 × 4 = 8 (con). Trong 3 ngày bắt 8 × 3 = 24 (con).'),
 written('Một số khi nhân với 6 thì được 252. Nếu lấy chính số đó nhân với 8 thì được bao nhiêu?',336,'','Số cần tìm là 252 : 6 = 42. Tích mới là 42 × 8 = 336.'),
 written('An đi 3 vòng quanh sân hình vuông cạnh 25 m, rồi đi thêm 2 cạnh. An đã đi tất cả bao nhiêu mét?',350,'m','Một vòng dài 25 × 4 = 100 (m). Ba vòng và hai cạnh dài 100 × 3 + 25 × 2 = 350 (m).'),
 written('Có 36 bông hoa. Cứ cắm 5 bông vào một lọ thì còn thừa một số bông. Cần thêm ít nhất mấy bông để cắm đầy một lọ nữa?',4,'bông hoa','36 : 5 = 7 (dư 1). Muốn có thêm một lọ 5 bông cần 5 − 1 = 4 (bông).'),
 written('Cùng một con đường, hôm qua An đi hết 1 giờ 10 phút, hôm nay đi hết 48 phút. Hôm nay An đi nhanh hơn mấy phút?',22,'phút','1 giờ 10 phút là 70 phút. Hôm nay An đi ít thời gian hơn 70 − 48 = 22 (phút).'),
 written('Một hình vuông và một hình chữ nhật có cùng chu vi. Cạnh hình vuông là 9 cm, chiều dài hình chữ nhật là 12 cm. Hình chữ nhật rộng mấy xăng-ti-mét?',6,'cm','Chu vi là 9 × 4 = 36 (cm). Tổng chiều dài và chiều rộng là 36 : 2 = 18 (cm). Chiều rộng là 18 − 12 = 6 (cm).'),
 written('Trong hộp có 4 túi kẹo như nhau và 6 chiếc kẹo rời, tổng cộng 78 chiếc. Nếu lấy ra một túi nguyên thì trong hộp còn mấy chiếc kẹo?',60,'chiếc kẹo','Bốn túi có 78 − 6 = 72 (chiếc). Mỗi túi có 72 : 4 = 18 (chiếc). Lấy một túi thì còn 78 − 18 = 60 (chiếc).'),
 written('Hai thùng có tổng cộng 96 l nước. Sau khi rót 8 l từ thùng thứ nhất sang thùng thứ hai thì chúng có lượng nước bằng nhau. Lúc đầu thùng thứ nhất có bao nhiêu lít?',56,'l','Sau khi rót, mỗi thùng có 96 : 2 = 48 (l). Thùng thứ nhất đã rót đi 8 l, nên lúc đầu có 48 + 8 = 56 (l).'),
 written('Một lớp có 32 bạn. Có 19 bạn thích vẽ, 17 bạn thích hát và 6 bạn thích cả hai. Có mấy bạn không thích môn nào trong hai môn này?',2,'bạn','Có 19 + 17 − 6 = 30 bạn thích ít nhất một môn vì 6 bạn đã được đếm hai lần. Còn 32 − 30 = 2 (bạn).'),
 written('Một đội trồng 120 cây trong 3 ngày. Ngày đầu trồng 24 cây. Ngày thứ hai trồng gấp đôi ngày cuối. Ngày cuối trồng bao nhiêu cây?',32,'cây','Hai ngày sau trồng 120 − 24 = 96 (cây). Ngày cuối 1 phần, ngày thứ hai 2 phần. Ngày cuối trồng 96 : 3 = 32 (cây).'),
 written('Đồng hồ quả lắc gõ 5 tiếng trong 8 giây. Thời gian giữa các tiếng bằng nhau. Từ tiếng đầu đến tiếng cuối khi gõ 9 tiếng là bao nhiêu giây?',16,'giây','5 tiếng có 4 khoảng, mỗi khoảng là 8 : 4 = 2 (giây). 9 tiếng có 8 khoảng nên cần 2 × 8 = 16 (giây).'),
 written('Tổng hai số là 246. Nếu tăng số thứ nhất thêm 18 và giảm số thứ hai đi 7 thì tổng mới bằng bao nhiêu?',257,'','Tổng tăng 18 rồi giảm 7, tức tăng 11. Tổng mới là 246 + 11 = 257.'),
 written('Cứ mua 4 quyển vở thì được tặng 1 quyển. Mỗi quyển giá 6 000 đồng. Muốn có 15 quyển, em cần trả ít nhất bao nhiêu tiền?',72000,'đồng','Mỗi lần trả tiền 4 quyển thì nhận 5 quyển. Muốn có 15 quyển cần 15 : 5 = 3 lần. Trả tiền 4 × 3 = 12 quyển, hết 6 000 × 4 × 3 = 72 000 (đồng).'),
 written('Một tấm bìa hình vuông cạnh 12 cm được chia thành 4 hình vuông bằng nhau. Tính tổng chu vi của 4 hình vuông nhỏ.',96,'cm','Mỗi hình vuông nhỏ có cạnh 12 : 2 = 6 (cm). Chu vi một hình là 6 × 4 = 24 (cm). Tổng chu vi là 24 × 4 = 96 (cm).'),
 written('Một bà mẹ chia cam cho 5 bạn. Nếu chia mỗi bạn 4 quả thì thừa 3 quả. Muốn chia mỗi bạn 6 quả thì cần thêm bao nhiêu quả?',7,'quả cam','Số cam đang có là 4 × 5 + 3 = 23 (quả). Cần có 6 × 5 = 30 (quả). Phải thêm 30 − 23 = 7 (quả).'),
 written('An, Bình và Chi cùng cân. An và Bình nặng 52 kg, Bình và Chi nặng 54 kg, An và Chi nặng 50 kg. Bình nặng bao nhiêu ki-lô-gam?',28,'kg','52 + 54 + 50 = 156 (kg) là hai lần cân nặng cả ba bạn. Cả ba nặng 156 : 2 = 78 (kg). Bình nặng 78 − 50 = 28 (kg).'),
 written('Một con ốc bò lên cột cao 22 m. Ban ngày bò lên 5 m, ban đêm tụt 2 m. Đến ngày thứ mấy ốc chạm đỉnh?',7,'','Mỗi ngày đêm trọn vẹn ốc lên 5 − 2 = 3 (m). Sau 6 đêm ở 18 m. Ngày thứ bảy ốc có thể lên tới 23 m nên chạm đỉnh trước khi tụt xuống.')
]
// Hai nhóm độ khó, mỗi nhóm 10 đề.
const tests=[
 [growing(2,3,1),reverse3(45,12,3),pyramid(15,23,12,5),repeated(26,'TOAN'),fence(12,4,false),remainder3(23,6,4,0),paper3(4,3),change3(4500,4,20000),ages(8,4,5,false)],
 [stepsPuzzle(30,5,-2,4),threeNums(32,3,0),digits3(1,4,7,0),pieces3(6,3,false),fraction3(84,3,16),travel3(8,25,10,15),pyramid(8,16,21,0),change3(6700,5,50000,true),box3(9,4,0)],
 [growing(3,2,2),repeated(37,'HOA'),reverse3(78,27,4),remainder3(36,7,5,2),paired3(16,8,false),ages(9,4,6,true),grid3(2,3),travel3(15,40,5,25),paper3(6,4)],
 [threeNums(41,3,1),digits3(3,5,9,1),pyramid(16,9,17,2),fence(24,3,true),pieces3(9,4,false),box3(18,7,0),change3(7000,6,50000,true),fraction3(128,4,29),repeated(50,'MAY')],
 [stepsPuzzle(75,12,-5,3),growing(1,2,1),remainder3(45,9,2,0),reverse3(64,38,6),grid3(2,4),travel3(7,50,7,35),paired3(28,6,true),ages(7,5,4,false),isIt3(4,5,3,1)],
 [pyramid(22,34,15,5),threeNums(54,3,-1),repeated(64,'XANH'),fence(17,5,false),digits3(2,7,8,0),change3(8500,5,50000),fraction3(153,3,27),ratio3(18,3,false,false),remainder3(56,8,1,2)],
 [reverse3(123,45,5),stepsPuzzle(120,-8,11,4),ages(6,5,8,true),pieces3(7,5,true),travel3(12,15,12,5),box3(14,9,0),paired3(37,12,false),repeated(72,'SAO'),remainder3(85,6,1,0)],
 [threeNums(97,3,1),pyramid(24,17,9,0),growing(8,4,2),change3(3500,8,50000,true),digits3(4,6,9,1),ratio3(25,4,false,true),fence(30,2,true),paper3(7,5),isIt3(6,2,4,1)],
 [stepsPuzzle(50,15,-7,2),reverse3(95,64,3),repeated(95,'NANG'),fraction3(246,6,63),remainder3(72,7,3,2),travel3(16,55,8,40),pieces3(8,6,false),paired3(45,9,true),grid3(3,3)],
 [digits3(1,5,8,1),growing(10,5,5),pyramid(27,16,33,2),ages(10,4,7,false),ratio3(27,5,false,false),box3(23,8,0),change3(12000,7,100000),remainder3(98,9,2,0),isIt3(3,6,5,1)],
 // Khó
 [reverse3(82,59,6,87),remainder3(76,8,0,1),threeNums(45,5,1),feet(8,5),books(79,1),box3(21,7,3),repeated(123,'VUON'),isIt3(5,4,6,2),ratio3(14,4,true,true)],
 [growing(9,3,4),digits3(2,4,9,2),pyramid(48,35,76,0),travel3(13,47,16,31),paired3(56,17,true),fence(38,5,true),grid3(3,4),remainder3(145,7,2,2),change3(12500,6,100000)],
 [threeNums(153,5,-1),repeated(238,'GIO'),reverse3(235,76,7,193),isIt3(8,5,7,3),books(123,1),pieces3(12,7,true),ages(8,5,9,true),ratio3(36,3,true,false),paper3(9,6)],
 [stepsPuzzle(740,-45,65,3),remainder3(234,6,0,1),pyramid(82,44,37,2),feet(15,9),box3(28,9,5),travel3(17,56,9,44),change3(15500,5,100000,true),ratio3(43,6,false,true),digits3(3,6,8,2)],
 [growing(15,7,3),reverse3(426,195,8,36),threeNums(108,5,1),paired3(87,33,false),grid3(3,5),isIt3(8,7,6,4),repeated(529,'TULIP'),books(116,8),fraction3(824,8,136)],
 [digits3(1,3,7,2),remainder3(389,9,4,2),stepsPuzzle(1245,150,-75,4),feet(12,16),box3(39,8,6),ratio3(72,5,true,false),pieces3(23,4,true),travel3(19,42,13,38),pyramid(125,113,82,0)],
 [threeNums(207,3,-1),reverse3(825,175,9,374),repeated(2025,'HOC'),isIt3(9,8,7,5),paper3(8,7),remainder3(451,5,0,1),change3(9600,8,100000),feet(22,13),books(145,35)],
 [growing(105,12,6),digits3(2,5,6,2),pyramid(348,149,241,2),travel3(11,38,15,53),fence(42,8,false),ratio3(105,7,true,true),grid3(4,4),ages(9,5,12,true),isIt3(6,7,4,1)],
 [reverse3(1350,673,4,245),stepsPuzzle(7200,-380,510,5),threeNums(326,5,0),remainder3(718,7,0,1),box3(45,7,12),books(201,80),change3(17500,5,100000,true),repeated(1506,'HAPPY'),feet(36,19)],
 [pyramid(514,298,375,0),digits3(3,7,9,2),reverse3(2546,879,7,368),ratio3(134,8,true,true),isIt3(8,9,10,6),remainder3(504,8,7,2),grid3(4,5),fraction3(1512,7,209),books(250,1)]
].map((items,i)=>rotateSet([...items,last3[i]],i%7))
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
