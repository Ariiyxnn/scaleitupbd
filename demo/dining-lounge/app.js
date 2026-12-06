/* The Dining Lounge demo website + ordering system — built by ScaleItUp BD */
'use strict';
const $=id=>document.getElementById(id);
const esc=s=>String(s??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const tk=n=>'৳'+Math.round(n).toLocaleString('en-IN');
const S={get(k,d){try{const v=localStorage.getItem('tdl1_'+k);return v?JSON.parse(v):d}catch(e){return d}},set(k,v){try{localStorage.setItem('tdl1_'+k,JSON.stringify(v))}catch(e){}}};
function toast(t){const x=$('toast');x.textContent=t;x.classList.add('on');clearTimeout(x._t);x._t=setTimeout(()=>x.classList.remove('on'),1700)}

/* ---------- menu data (SAMPLE menu and prices: The Dining Lounge sets the real ones in the dashboard) ---------- */
const CATS={
 'Set Menu':['🍱','#3b1d12,#8c3b1c'],'Soup':['🍲','#3f2a12,#a8701d'],'Appetizer':['🥟','#40220f,#a4521b'],'Thai & Chinese':['🥢','#4a1410,#b3261e'],
 'Sizzling':['🔥','#4d1508,#d1491a'],'Rice & Noodles':['🍜','#3b2510,#a66a1d'],'Indian':['🍛','#4a2a08,#b8780f'],'Fast Food':['🍔','#3e1a0b,#c2410c'],
 'Drinks':['🥤','#123a2c,#2c9a6e'],'Desserts':['🍰','#3c1f2a,#a8456c']};
const RAW={
'Set Menu':[['Couple Set Menu',990,'Thai soup, fried rice, chicken fry, chicken sizzling & soft drinks for two'],['Family Set Menu (4 pax)',1890,'Thai soup, fried rice, chicken fry, beef chili, vegetables & drinks'],['Birthday Party Set (per person)',450,'Fried rice, chicken fry, chili onion, vegetables & a soft drink'],['Lunch Combo',320,'Fried rice, 1 pc chicken fry & vegetables']],
'Soup':[['Thai Soup (1:3)',420,'Spicy and tangy, with chicken, prawn & mushroom'],['Thai Clear Soup (1:3)',380],['Corn Soup (1:3)',340],['Tom Yum Soup (1:3)',480]],
'Appetizer':[['Chicken Fry (4 pcs)',280],['Crispy Chicken Wings (6 pcs)',260],['Fried Wonton (6 pcs)',190],['Spring Roll (4 pcs)',180,'',1],['Prawn Tempura (5 pcs)',420],['Chicken Fries',240],['French Fries',150,'',1]],
'Thai & Chinese':[['Chicken Chili Onion',360],['Beef Chili Dry',420],['Chicken Cashew Nut',390],['Prawn Masala',450],['Chinese Vegetable',260,'',1],['Szechuan Chicken',380]],
'Sizzling':[['Chicken Sizzling',490],['Beef Sizzling',560],['Mixed Sizzling',620],['Prawn Sizzling',590]],
'Rice & Noodles':[['Special Fried Rice',320],['Egg Fried Rice',240],['Thai Fried Rice',340],['Chicken Chowmein',300],['Mixed Chowmein',360],['Plain Rice',80,'',1]],
'Indian':[['Chicken Tikka Masala',380],['Butter Chicken',390],['Mutton Rezala',520],['Butter Naan',60,'',1],['Garlic Naan',80,'',1]],
'Fast Food':[['Chicken Burger',220],['Beef Burger',280],['Club Sandwich',260],['Chicken Pizza (10")',650]],
'Drinks':[['Mint Lemonade',150,'',1],['Cold Coffee',190,'',1],['Mango Lassi',170,'',1],['Soft Drink',50,'',1],['Water (500ml)',25,'',1]],
'Desserts':[['Firni',120,'',1],['Brownie with Ice Cream',220,'',1],['Ice Cream (2 scoops)',160,'',1]]};
const BEST=['Couple Set Menu','Thai Soup (1:3)','Special Fried Rice','Chicken Sizzling','Chicken Fries','Chicken Chili Onion'];
const FROM=['Chicken Sizzling','Chicken Fry (4 pcs)'];
const ITEMS=[];
Object.entries(RAW).forEach(([c,a])=>a.forEach(([n,p,d,veg])=>ITEMS.push({id:ITEMS.length,c,n,base:p,d:d||'',veg:!!veg,best:BEST.includes(n)})));
function optionsFor(i){
 if(['Thai & Chinese','Rice & Noodles','Set Menu','Indian','Sizzling'].includes(i.c))return[{t:'Spice level',o:[['Regular',0],['Spicy',0],['Extra spicy',0]]}];
 if(i.c==='Fast Food')return[{t:'Add-ons',multi:1,o:[['Extra cheese',40],['Make it a meal (fries + drink)',120]]}];
 if(i.c==='Drinks')return[{t:'Sugar',o:[['Normal',0],['Less sugar',0],['No sugar',0]]}];
 return[];
}

/* ---------- shared state ---------- */
let DB={calls:S.get('calls',[]),orders:S.get('orders',[]),bookings:S.get('bookings',[]),menu:S.get('menu',{}),offers:S.get('offers',{LOUNGE10:true,FIRST100:true,FREEDEL:true})};
const save=k=>S.set(k,DB[k]);
const price=i=>DB.menu[i.id]?.price??i.base;
const soldOut=i=>!!DB.menu[i.id]?.out;
let cart=S.get('cart',[]),mode=S.get('mode','pickup'),promo=null,lang=S.get('lang','en');
const TABLE=(()=>{const t=new URLSearchParams(location.search).get('table');if(t){try{sessionStorage.setItem('tdl_table',t)}catch(e){}return t}try{return sessionStorage.getItem('tdl_table')}catch(e){return null}})();
if(TABLE)mode='dinein';
const ZONES=[['Chashara / Balur Math',30],['Narayanganj city (other areas)',50],['Fatullah',70],['Siddhirganj / Hirajheel',90]];
const PROMOS={LOUNGE10:{t:'10% off, up to ৳100',f:s=>Math.min(100,Math.round(s*.1))},FIRST100:{t:'৳100 off orders over ৳1,000',f:s=>s>=1000?100:0,min:1000},FREEDEL:{t:'Free delivery',f:(s,m,dc)=>m==='delivery'?dc:0}};

/* ---------- i18n ---------- */
const T={en:{nav_menu:'Menu',nav_deals:'Deals',nav_book:'Book a table',nav_party:'Parties & catering',nav_about:'About',track:'Track order',cart:'Cart',viewcart:'View cart',tagline:'Family dining in Chashara.',visit:'Visit',hours:'Hours',contact:'Contact',replies:'Replies instantly',
 h_title:'Good food, <em>no waiting.</em>',h_lead:'Thai, Chinese and Indian favourites in Chashara. Scan the QR on your table and order from your phone, call a waiter with one tap, or order for pickup and delivery.',order_now:'Order now',book_table:'Book a table',
 open:'Open now',closed:'Closed · opens',best:'Most ordered right now',why:'Faster service, every table',seeall:'See full menu',your:'Your order',empty:'Your cart is empty.',pickup:'Pickup',delivery:'Delivery',dinein:'Table',place:'Place order',sub:'Subtotal',total:'Total',add:'Add to order'},
bn:{nav_menu:'মেনু',nav_deals:'অফার',nav_book:'টেবিল বুক',nav_party:'পার্টি ও ক্যাটারিং',nav_about:'আমাদের কথা',track:'অর্ডার ট্র্যাক',cart:'কার্ট',viewcart:'কার্ট দেখুন',tagline:'চাষাড়ায় পরিবারের সাথে খাওয়া।',visit:'ঠিকানা',hours:'সময়',contact:'যোগাযোগ',replies:'সাথে সাথে রিপ্লাই',
 h_title:'ভালো খাবার, <em>অপেক্ষা ছাড়া।</em>',h_lead:'চাষাড়ার থাই, চাইনিজ আর ইন্ডিয়ান খাবার। টেবিলের QR স্ক্যান করে ফোন থেকেই অর্ডার দিন, এক ট্যাপে ওয়েটার ডাকুন, অথবা পিকআপ ও ডেলিভারির অর্ডার দিন।',order_now:'এখনই অর্ডার',book_table:'টেবিল বুক করুন',
 open:'এখন খোলা',closed:'বন্ধ · খুলবে',best:'সবচেয়ে বেশি অর্ডার হচ্ছে',why:'প্রতিটি টেবিলে দ্রুত সার্ভিস',seeall:'পুরো মেনু দেখুন',your:'আপনার অর্ডার',empty:'কার্ট খালি।',pickup:'পিকআপ',delivery:'ডেলিভারি',dinein:'টেবিল',place:'অর্ডার কনফার্ম',sub:'সাবটোটাল',total:'মোট',add:'অর্ডারে যোগ করুন'}};
const t=k=>T[lang][k]||T.en[k]||k;
function applyLang(){document.querySelectorAll('[data-k]').forEach(e=>e.textContent=t(e.dataset.k));$('langBtn').textContent=lang==='en'?'বাংলা':'English';document.documentElement.lang=lang==='en'?'en':'bn'}
function toggleLang(){lang=lang==='en'?'bn':'en';S.set('lang',lang);applyLang();route()}

/* ---------- hours ---------- */
const HRS={0:[12,23],1:[12,23],2:[12,23],3:[12,23],4:[12,23],5:[14,23],6:[12,23]};
function isOpen(){const d=new Date(),h=d.getHours()+d.getMinutes()/60,[o,c]=HRS[d.getDay()];return h>=o&&h<c}
function hoursTag(){const o=isOpen();$('openTag').textContent='● '+(o?t('open'):t('closed')+' '+(new Date().getDay()===5?'3 PM':'12 PM'));$('openTag').style.color=o?'var(--ok)':'var(--acc2)';$('openTag').style.borderColor=o?'#23573a':'#5a4417'}

/* ---------- item UI ---------- */
const emo=i=>CATS[i.c][0];
const grad=i=>`linear-gradient(135deg,${CATS[i.c][1]})`;
function card(i){const out=soldOut(i);const inCart=cart.filter(l=>l.id===i.id).reduce((a,l)=>a+l.q,0);
 return `<div class="item${out?' out':''}" onclick="${out?'':`openItem(${i.id})`}"><div class="em" style="background:${grad(i)}">${emo(i)}</div><div style="min-width:0"><div class="n">${esc(i.n)}${i.best?'<span class="badge">BESTSELLER</span>':''}${out?'<span class="badge so">SOLD OUT</span>':''}</div>${i.d?`<div class="d">${esc(i.d)}</div>`:''}<div class="p">${FROM.some(f=>i.c===f||i.n===f)?'<small class="mut" style="font-weight:500">from </small>':''}${tk(price(i))}${DB.menu[i.id]?.price&&DB.menu[i.id].price<i.base?`<s>${tk(i.base)}</s>`:''}</div></div>${out?'':inCart?`<div class="qty" onclick="event.stopPropagation()"><button onclick="quick(${i.id},-1)">−</button><b>${inCart}</b><button onclick="quick(${i.id},1)">+</button></div>`:`<button class="add" onclick="event.stopPropagation();openItem(${i.id})">+</button>`}</div>`}
let mItem=null,mSel={},mQty=1;
function openItem(id){const i=ITEMS[id];if(soldOut(i))return;mItem=i;mQty=1;mSel={};optionsFor(i).forEach((g,gi)=>{mSel[gi]=g.multi?[]:[0]});drawItem();$('modal').classList.add('on')}
function closeModal(){$('modal').classList.remove('on')}
function optPrice(){return optionsFor(mItem).reduce((a,g,gi)=>a+mSel[gi].reduce((b,oi)=>b+g.o[oi][1],0),0)}
function drawItem(){const i=mItem,opts=optionsFor(i);
 $('mbox').innerHTML=`<div class="mhero" style="background:${grad(i)}">${emo(i)}<button class="x" onclick="closeModal()">×</button></div><div class="mbody"><span class="eyebrow">${esc(i.c)}</span><h2 style="font-size:26px">${esc(i.n)}</h2>${i.d?`<p class="mut" style="margin-top:6px">${esc(i.d)}</p>`:''}<p style="font-weight:800;margin-top:8px;font-size:18px">${tk(price(i))}</p>
 ${opts.map((g,gi)=>`<div class="opt"><h4>${esc(g.t)} <small>${g.multi?'· optional':'· pick one'}</small></h4>${g.o.map((o,oi)=>`<div class="ochk${mSel[gi].includes(oi)?' on':''}" onclick="pick(${gi},${oi})">${g.multi?(mSel[gi].includes(oi)?'☑':'☐'):(mSel[gi].includes(oi)?'◉':'○')} ${esc(o[0])}<span>${o[1]?'+'+tk(o[1]):''}</span></div>`).join('')}</div>`).join('')}
 <label>Special request</label><input class="f" id="mnote" placeholder="e.g. no onion, sauce on the side"></div>
 <div class="mfoot"><div class="qty"><button onclick="mQty=Math.max(1,mQty-1);drawItem()">−</button><b>${mQty}</b><button onclick="mQty++;drawItem()">+</button></div><button class="go" onclick="addLine()">${t('add')} · ${tk((price(i)+optPrice())*mQty)}</button></div>`}
function pick(gi,oi){const g=optionsFor(mItem)[gi];if(g.multi){const a=mSel[gi];const k=a.indexOf(oi);k<0?a.push(oi):a.splice(k,1)}else mSel[gi]=[oi];const n=$('mnote')?.value;drawItem();if(n)$('mnote').value=n}
function addLine(){const i=mItem,opts=optionsFor(i);const labels=opts.flatMap((g,gi)=>mSel[gi].map(oi=>g.o[oi])).filter(o=>o[1]||!['Regular','Normal','4 pcs'].includes(o[0])).map(o=>o[0]);
 const note=$('mnote').value.trim();const key=i.id+'|'+labels.join(',')+'|'+note;const ex=cart.find(l=>l.key===key);
 if(ex)ex.q+=mQty;else cart.push({key,id:i.id,n:i.n,unit:price(i)+optPrice(),opts:labels,note,q:mQty});
 saveCart();closeModal();toast('Added '+i.n);rerenderItems()}
function quick(id,d){const l=[...cart].reverse().find(l=>l.id===id);if(!l)return;l.q+=d;if(l.q<=0)cart=cart.filter(x=>x!==l);saveCart();rerenderItems()}
function saveCart(){S.set('cart',cart);badge()}
const sub=()=>cart.reduce((a,l)=>a+l.unit*l.q,0);
const count=()=>cart.reduce((a,l)=>a+l.q,0);
function badge(){$('cc').textContent=$('cc2').textContent=count();$('fabTot').textContent=tk(sub());const show=count()>0&&!location.hash.startsWith('#/admin');$('fab').classList.toggle('show',show);document.body.classList.toggle('has-fab',show)}
function rerenderItems(){const r=location.hash||'#/';if(r==='#/'||r==='#'||r.startsWith('#/menu'))route(true);if($('drawer').classList.contains('on'))drawCart()}

/* ---------- cart / checkout ---------- */
function openCart(){$('drawer').classList.add('on');drawCart()}
function closeCart(){$('drawer').classList.remove('on')}
function fees(){const s=sub();const z=+(($('fz')||{}).value??S.get('zone',0));const dc=mode==='delivery'?ZONES[z]?.[1]??30:0;let disc=0;if(promo&&DB.offers[promo])disc=PROMOS[promo].f(s,mode,dc);return{s,dc,disc,total:Math.max(0,s+dc-disc)}}
function drawCart(){$('ptitle').textContent=t('your');
 if(!count()){$('pb').innerHTML=`<div class="empty"><div style="font-size:46px">🍲</div><p style="margin-top:10px">${t('empty')}</p><a class="btn sm" style="margin-top:16px" href="#/menu" onclick="closeCart()">${t('seeall')}</a></div>`;$('sum').innerHTML='';return}
 const v=id=>($(id)||{}).value;const keep={fn:v('fn')??S.get('cname',''),fp:v('fp')??S.get('cphone',''),fa:v('fa')??S.get('caddr',''),fnote:v('fnote')||'',fpay:v('fpay')||'cod',ftime:v('ftime')||'asap'};const zone=v('fz')??S.get('zone',0);
 const modes=TABLE?['dinein','pickup']:['pickup','delivery'];
 $('pb').innerHTML=cart.map((l,k)=>`<div class="line"><div class="t">${esc(l.n)}${l.opts.length?`<br><small>${esc(l.opts.join(' · '))}</small>`:''}${l.note?`<br><small>📝 ${esc(l.note)}</small>`:''}<br><small>${tk(l.unit)} each</small></div><div class="qty"><button onclick="lq(${k},-1)">−</button><b>${l.q}</b><button onclick="lq(${k},1)">+</button></div></div>`).join('')+
 `<div class="seg">${modes.map(m=>`<button class="${mode===m?'on':''}" onclick="setMode('${m}')">${m==='pickup'?'🏃 '+t('pickup'):m==='delivery'?'🛵 '+t('delivery'):'🍽️ '+t('dinein')+' '+esc(TABLE)}</button>`).join('')}</div>
 ${mode==='dinein'?`<p class="mut" style="font-size:13px">Your order goes straight to the kitchen and is served to table ${esc(TABLE)}. Pay at the counter when you're done.</p>`:''}
 <label>Name</label><input class="f" id="fn" placeholder="Your name" value="${esc(keep.fn)}" oninput="check()">
 ${mode!=='dinein'?`<label>Phone</label><input class="f" id="fp" placeholder="01XXXXXXXXX" inputmode="tel" value="${esc(keep.fp)}" oninput="check()">`:''}
 ${mode==='delivery'?`<label>Area</label><select class="f" id="fz" onchange="S.set('zone',this.value);drawCart()">${ZONES.map((z,k)=>`<option value="${k}" ${+zone===k?'selected':''}>${z[0]} · ${tk(z[1])}</option>`).join('')}</select><label>Full address</label><input class="f" id="fa" placeholder="House, road, landmark" value="${esc(keep.fa)}" oninput="check()">`:''}
 ${mode!=='dinein'?`<label>When</label><select class="f" id="ftime">${['asap','30','60','90'].map(x=>`<option value="${x}" ${keep.ftime===x?'selected':''}>${x==='asap'?'As soon as possible':'In '+x+' minutes'}</option>`).join('')}</select>`:''}
 <label>Payment</label><select class="f" id="fpay"><option value="cod" ${keep.fpay==='cod'?'selected':''}>${mode==='delivery'?'Cash on delivery':'Cash at counter'}</option><option value="bkash" ${keep.fpay==='bkash'?'selected':''}>bKash</option><option value="card" ${keep.fpay==='card'?'selected':''}>Card at counter</option></select>
 <label>Note for the kitchen</label><input class="f" id="fnote" placeholder="Optional" value="${esc(keep.fnote)}">
 <div class="promo"><input class="f" id="fpromo" placeholder="Promo code (try LOUNGE10)" value="${esc(promo||'')}"><button class="btn sm alt" onclick="applyPromo()">Apply</button></div>`;
 const f=fees();
 $('sum').innerHTML=`<div class="srow"><span>${t('sub')}</span><span>${tk(f.s)}</span></div>${mode==='delivery'?`<div class="srow"><span>${t('delivery')}</span><span>${tk(f.dc)}</span></div>`:''}${f.disc?`<div class="srow disc"><span>Promo ${esc(promo)}</span><span>−${tk(f.disc)}</span></div>`:''}<div class="srow tot"><span>${t('total')}</span><span>${tk(f.total)}</span></div><button class="go" id="go" onclick="place()">${t('place')} · ${tk(f.total)}</button>`;check()}
function lq(k,d){cart[k].q+=d;if(cart[k].q<=0)cart.splice(k,1);saveCart();drawCart();rerenderItems()}
function setMode(m){mode=m;S.set('mode',m);drawCart()}
function applyPromo(){const c=($('fpromo').value||'').trim().toUpperCase();if(!c){promo=null;drawCart();return}
 if(!PROMOS[c]||!DB.offers[c]){toast('That code is not valid');return}
 if(PROMOS[c].min&&sub()<PROMOS[c].min){toast('Needs an order of '+tk(PROMOS[c].min)+'+');return}
 if(c==='FREEDEL'&&mode!=='delivery'){toast('That code is for delivery orders');return}
 promo=c;toast('Applied: '+PROMOS[c].t);drawCart()}
function check(){const nm=(($('fn')||{}).value||'').trim().length>1;const ph=mode==='dinein'||/^01[3-9]\d{8}$/.test((($('fp')||{}).value||'').replace(/\D/g,''));const ad=mode!=='delivery'||(($('fa')||{}).value||'').trim().length>4;if($('go'))$('go').disabled=!(nm&&ph&&ad)}
function place(){const f=fees();const no='S'+(1001+DB.orders.length);
 const o={no,t:Date.now(),name:$('fn').value.trim(),phone:mode==='dinein'?'':$('fp').value.trim(),zone:mode==='delivery'?ZONES[+$('fz').value][0]:'',addr:mode==='delivery'?$('fa').value.trim():'',table:mode==='dinein'?TABLE:'',mode,when:($('ftime')||{}).value||'asap',pay:$('fpay').value,note:$('fnote').value.trim(),promo:f.disc?promo:'',items:cart.map(l=>({n:l.n,q:l.q,unit:l.unit,opts:l.opts,note:l.note})),sub:f.s,dc:f.dc,disc:f.disc,total:f.total,status:'new',src:mode==='dinein'?'QR table':'Website'};
 S.set('cname',o.name);if(o.phone)S.set('cphone',o.phone);if(o.addr)S.set('caddr',o.addr);
 DB.orders.unshift(o);save('orders');S.set('mine',[no,...S.get('mine',[])].slice(0,10));cart=[];promo=null;saveCart();closeCart();location.hash='#/track/'+no;toast('Order placed 🎉')}

/* ---------- pages ---------- */
function pageHome(){const best=ITEMS.filter(i=>i.best);
 return `<div class="wrap"><section class="hero"><div><span class="eyebrow">Chashara Commercial Area · Narayanganj</span><h1>${t('h_title')}</h1><p class="lead">${t('h_lead')}</p><div class="ctas"><a class="btn" href="#/menu">🍲 ${t('order_now')}</a><a class="btn alt" href="#/book">📅 ${t('book_table')}</a></div>
 <div class="facts"><div><b>4.6 ★</b><small>1,100+ Google reviews</small></div><div><b>1 tap</b><small>to call a waiter</small></div><div><b>${ITEMS.length}+</b><small>items on the menu</small></div></div></div>
 <div class="plate"><div class="big">🍲</div><div class="tag t1"><small class="mut">Most ordered</small><b>Couple Set Menu</b></div><div class="tag t2"><small class="mut">Order from your table</small><b>Scan · tap · eat</b></div></div></section>
 <section><div class="strip">${Object.keys(CATS).map(c=>`<a class="catcard" href="#/menu/${encodeURIComponent(c)}"><div>${CATS[c][0]}</div>${esc(c)}</a>`).join('')}</div></section>
 <section><div class="menuhead" style="padding-top:0"><h2>🔥 ${t('best')}</h2><a class="btn sm alt" href="#/menu">${t('seeall')} →</a></div><div class="grid" style="margin-top:14px">${best.map(card).join('')}</div></section>
 <section><h2>${t('why')}</h2><div class="cards3" style="margin-top:16px">
  <div class="feature"><div class="ic">📱</div><h3>Order from your table</h3><p>Scan the QR on your table and order from your phone. It lands on the kitchen screen with your table number, no waiting to be noticed.</p></div>
  <div class="feature"><div class="ic">🙋</div><h3>Call a waiter in one tap</h3><p>Need water, the bill or a waiter? Tap a button. Staff see it on their screen, and it turns red if nobody comes in 3 minutes.</p></div>
  <div class="feature"><div class="ic">📍</div><h3>See your food's progress</h3><p>Track when your food is cooking and when it's on its way to your table, right on your phone.</p></div></div></section>
 <section><div class="menuhead" style="padding-top:0"><h2>Deals this week</h2><a class="btn sm alt" href="#/deals">All deals →</a></div><div class="cards3" style="margin-top:14px">${dealCards().slice(0,3).join('')}</div></section>
 <section><div class="split"><div class="panelc"><span class="eyebrow">Birthdays · Office parties · Hangouts</span><h2>Planning something? <em>We'll host it.</em></h2><p class="mut" style="margin:12px 0 18px">Book a table for the gang or get party boxes delivered to your office. Tell us the date and headcount and we'll sort the rest.</p><div class="ctas" style="display:flex;gap:10px;flex-wrap:wrap"><a class="btn" href="#/party">🎉 Plan a party</a><a class="btn alt" href="#/book">📅 Book a table</a></div></div>
 <div class="panelc">${hoursTable()}<p class="mut" style="margin-top:14px;font-size:14px">📍 Chashara Commercial Area, Narayanganj<br>📞 01976-239618</p><a class="btn sm alt" style="margin-top:14px" href="#/about">Directions →</a></div></div></section>
 ${faqBlock()}</div>`}
function pageMenu(cat){const cats=Object.keys(CATS);
 return `<div class="wrap"><div class="menuhead"><div><span class="eyebrow">${TABLE?'Ordering for table '+esc(TABLE):'Full menu'}</span><h2>What are you craving?</h2></div><input class="search" id="q" placeholder="Search: soup, sizzling, fried rice…" oninput="searchMenu()"></div>
 <nav class="cats"><div>${cats.map(c=>`<button data-c="${esc(c)}" onclick="jump(this.dataset.c)">${CATS[c][0]} ${esc(c)}</button>`).join('')}</div></nav>
 <div id="menuBody">${menuBody()}</div><p class="mut" style="font-size:12.5px;margin-top:26px">Sample menu and prices for this demo. The Dining Lounge sets the real menu and prices in the dashboard.</p></div>`}
function menuBody(q){if(q){const r=ITEMS.filter(i=>(i.n+' '+i.c+' '+i.d).toLowerCase().includes(q));return `<div class="sect"><h3>${r.length} results</h3><div class="grid">${r.map(card).join('')||'<p class="mut">Nothing found. Try "chicken".</p>'}</div></div>`}
 return Object.keys(CATS).map(c=>`<div class="sect" id="c-${slug(c)}"><h3>${CATS[c][0]} ${esc(c)}</h3><div class="grid">${ITEMS.filter(i=>i.c===c).map(card).join('')}</div></div>`).join('')}
const slug=s=>s.toLowerCase().replace(/[^a-z0-9]+/g,'-');
function searchMenu(){const q=$('q').value.trim().toLowerCase();$('menuBody').innerHTML=menuBody(q)}
function jump(c){const el=$('c-'+slug(c));if(el)window.scrollTo({top:el.getBoundingClientRect().top+scrollY-130,behavior:'smooth'});document.querySelectorAll('.cats button').forEach(b=>b.classList.toggle('on',b.dataset.c===c))}
function dealCards(){const d=[['LOUNGE10','10% off your order','Up to ৳100 off, every day, when you order on this website.','#c2410c,#ff7a3d','💸'],['FIRST100','৳100 off orders over ৳1,000','Perfect for a family dinner or a group order.','#7c2d6b,#c2477f','🎉'],['FREEDEL','Free delivery','Order direct and skip the delivery charge.','#14532d,#2f9e64','🛵']];
 return d.filter(x=>DB.offers[x[0]]).map(([c,h,p,g,e])=>`<div class="deal" style="background:linear-gradient(135deg,${g})"><div><h3>${h}</h3><p>${p}</p></div><div><span class="code">CODE: ${c}</span></div><div class="bg">${e}</div></div>`)}
function pageDeals(){return `<div class="wrap"><section><span class="eyebrow">Direct-only offers</span><h2>Deals you only get <em>here.</em></h2><p class="mut" style="margin:10px 0 18px">Add the code at checkout. Sample offers: The Dining Lounge turns them on and off from the dashboard.</p><div class="cards3">${dealCards().join('')||'<p class="mut">No deals running right now.</p>'}</div>
 <div class="panelc" style="margin-top:18px"><h3>🎂 Birthday treat</h3><p class="mut" style="margin-top:6px">Celebrating at The Dining Lounge? Book your table with "Birthday" as the occasion and we'll bring a free dessert for the birthday person.</p><a class="btn sm" style="margin-top:12px" href="#/book">Book a birthday table</a></div></section></div>`}
function pageBook(){const d=new Date();const days=[...Array(7)].map((_,k)=>{const x=new Date(d);x.setDate(d.getDate()+k);return x});
 return `<div class="wrap"><section class="split"><div><span class="eyebrow">Reservations</span><h2>Book a table at <em>The Dining Lounge.</em></h2><p class="mut" style="margin:12px 0">Pick a day, time and party size. We'll confirm on your phone within minutes.</p><div class="panelc" style="margin-top:14px">${hoursTable()}</div></div>
 <form class="panelc f2" onsubmit="event.preventDefault();bookSubmit('table')"><label>Day</label><div class="pills" id="pday">${days.map((x,k)=>`<button type="button" class="${k===0?'on':''}" data-v="${x.toDateString()}" onclick="pill(this)">${k===0?'Today':k===1?'Tomorrow':x.toLocaleDateString('en-GB',{weekday:'short',day:'numeric'})}</button>`).join('')}</div>
 <label>Time</label><div class="pills" id="ptime">${['1:00 PM','3:00 PM','5:00 PM','7:00 PM','8:00 PM','9:00 PM','10:00 PM'].map((x,k)=>`<button type="button" class="${k===3?'on':''}" data-v="${x}" onclick="pill(this)">${x}</button>`).join('')}</div>
 <label>Guests</label><div class="pills" id="pguests">${['2','3','4','5','6','8','10+'].map((x,k)=>`<button type="button" class="${k===2?'on':''}" data-v="${x}" onclick="pill(this)">${x}</button>`).join('')}</div>
 <label>Occasion</label><select class="f" id="bocc"><option>Just hanging out</option><option>Birthday</option><option>Date night</option><option>Family dinner</option><option>Office / team</option></select>
 <div class="row2"><div><label>Name</label><input class="f" id="bname" required minlength="2"></div><div><label>Phone</label><input class="f" id="bphone" required pattern="01[3-9][0-9]{8}" placeholder="01XXXXXXXXX" inputmode="tel"></div></div>
 <label>Anything we should know?</label><textarea class="f" id="bnote" placeholder="Window seat, high chair, cake…"></textarea>
 <button class="go">Request booking</button></form></section></div>`}
function pill(b){[...b.parentNode.children].forEach(x=>x.classList.toggle('on',x===b))}
const pv=id=>document.querySelector('#'+id+' .on')?.dataset.v;
function pageParty(){return `<div class="wrap"><section><span class="eyebrow">Parties · Office lunches · Events</span><h2>Feeding a crowd? <em>Let The Dining Lounge cook.</em></h2><p class="mut" style="margin:12px 0 20px;max-width:640px">Birthday at the restaurant, lunch boxes for your office, or a pizza night for 30 friends. Tell us what you need and we'll send a quote on WhatsApp.</p>
 <div class="cards3"><div class="feature"><div class="ic">🎂</div><h3>Birthday at The Dining Lounge</h3><p>Reserved seating, set menus for the group and a free dessert for the birthday person.</p></div><div class="feature"><div class="ic">💼</div><h3>Office lunch boxes</h3><p>Set meals packed and delivered to your office in Narayanganj, with one invoice.</p></div><div class="feature"><div class="ic">🍕</div><h3>Party platters</h3><p>Pizzas, wings, momo and fries for home parties and events, delivered hot.</p></div></div>
 <form class="panelc f2" style="margin-top:18px;max-width:760px" onsubmit="event.preventDefault();bookSubmit('party')"><h3>Get a quote</h3>
 <label>What's the plan?</label><div class="pills" id="ptype">${['Birthday at The Dining Lounge','Office lunch','Home party delivery','Other event'].map((x,k)=>`<button type="button" class="${k===0?'on':''}" data-v="${x}" onclick="pill(this)">${x}</button>`).join('')}</div>
 <div class="row2"><div><label>Date</label><input class="f" type="date" id="pdate" required></div><div><label>Number of people</label><input class="f" type="number" min="5" id="ppeople" value="15" required></div></div>
 <div class="row2"><div><label>Budget per person</label><select class="f" id="pbudget"><option>৳300–400</option><option selected>৳400–550</option><option>৳550+</option></select></div><div><label>Phone</label><input class="f" id="pphone" required pattern="01[3-9][0-9]{8}" placeholder="01XXXXXXXXX" inputmode="tel"></div></div>
 <label>Name</label><input class="f" id="pname" required minlength="2"><label>Details</label><textarea class="f" id="pnote" placeholder="Favourite items, time, delivery address…"></textarea><button class="go">Send request</button></form></section></div>`}
function bookSubmit(kind){const b=kind==='table'?{kind,day:pv('pday'),time:pv('ptime'),guests:pv('pguests'),occ:$('bocc').value,name:$('bname').value.trim(),phone:$('bphone').value.trim(),note:$('bnote').value.trim()}:{kind,type:pv('ptype'),day:new Date($('pdate').value).toDateString(),guests:$('ppeople').value,budget:$('pbudget').value,name:$('pname').value.trim(),phone:$('pphone').value.trim(),note:$('pnote').value.trim()};
 b.id='B'+(200+DB.bookings.length+1);b.t=Date.now();b.status='pending';DB.bookings.unshift(b);save('bookings');
 $('app').innerHTML=`<div class="wrap"><div class="trackcard done"><div class="big">${kind==='table'?'📅':'🎉'}</div><h3>Request ${b.id} sent!</h3><p class="mut">${kind==='table'?`${esc(b.guests)} guests · ${esc(b.day)} · ${esc(b.time)}`:`${esc(b.type)} · ${esc(b.guests)} people · ${esc(b.day)}`}<br><br>The Dining Lounge's team will confirm on <b>${esc(b.phone)}</b> shortly. In the live version you'd get an SMS or WhatsApp confirmation.</p><a class="btn" style="margin-top:18px" href="#/menu">Browse the menu</a></div></div>`;window.scrollTo(0,0)}
function hoursTable(){const names=['Sunday','Monday','Tuesday','Wednesday','Thursday','Friday','Saturday'];const f=h=>{const H=Math.floor(h),M=h%1?'30':'00';return (H>12?H-12:H)+':'+M+(H>=12?' PM':' AM')};const td=new Date().getDay();
 return `<h3 style="margin-bottom:8px">🕛 ${t('hours')}</h3><table class="hours" style="width:100%">${[6,0,1,2,3,4,5].map(d=>`<tr class="${d===td?'today':''}"><td>${names[d]}</td><td>${f(HRS[d][0])} – ${f(HRS[d][1])}</td></tr>`).join('')}</table>`}
function faqBlock(){const q=[['Do you deliver?','Yes, across Narayanganj city, Fatullah and Siddhirganj. The delivery charge depends on your area and shows at checkout.'],['How long does pickup take?','Most orders are ready in about 20 minutes. You can also choose a pickup time at checkout.'],['Can I pay with bKash?','Yes. Choose bKash at checkout, or pay cash or card at the counter.'],['Can I book for a birthday?','Yes. Book a table and pick "Birthday" as the occasion, or use the Parties page for bigger groups.'],['Is this the same menu as on delivery apps?','Yes, the same food. Ordering here is direct, with website-only deals.']];
 return `<section class="faq"><h2 style="margin-bottom:14px">Questions</h2>${q.map(([a,b])=>`<details><summary>${a}</summary><p>${b}</p></details>`).join('')}</section>`}
function pageAbout(){return `<div class="wrap"><section class="split"><div><span class="eyebrow">About The Dining Lounge</span><h2>Made in <em>Narayanganj</em>, for Narayanganj.</h2><p class="mut" style="margin:14px 0">The Dining Lounge serves Thai, Chinese, Indian and fast food in Chashara, with seating for families, birthdays and groups. It's where the city comes to eat, hang out and celebrate.</p>
 <div class="facts"><div><b>4.6 ★</b><small>1,100+ Google reviews</small></div><div><b>12 PM</b><small>open daily till 11 PM</small></div><div><b>Groups</b><small>birthdays & family dinners</small></div></div>
 <div class="panelc" style="margin-top:20px">${hoursTable()}<p class="mut" style="margin-top:14px">📍 Chashara Commercial Area, Narayanganj<br>📞 01976-239618<br>📘 <a href="https://www.Google Maps/" target="_blank" rel="noopener">Google Maps</a></p></div></div>
 <iframe class="map" loading="lazy" referrerpolicy="no-referrer-when-downgrade" src="https://maps.google.com/maps?q=The%20Dining%20Lounge%20Narayanganj&z=17&output=embed" title="Map to The Dining Lounge"></iframe></section>${faqBlock()}</div>`}
const STEPS={pickup:['Received','Cooking','Ready for pickup','Picked up'],delivery:['Received','Cooking','On the way','Delivered'],dinein:['Received','Cooking','Serving','Served']};
const SIDX={new:0,cooking:1,ready:2,done:3};
function pageTrack(no){if(!no){const mine=S.get('mine',[]);return `<div class="wrap"><div class="trackcard"><h2>Track your order</h2><form onsubmit="event.preventDefault();location.hash='#/track/'+trk.value.trim().toUpperCase()" style="display:flex;gap:8px;margin-top:14px"><input class="f" id="trk" placeholder="Order number, e.g. S1041"><button class="btn sm">Track</button></form>${mine.length?`<p class="mut" style="margin-top:16px;font-size:13px">Your recent orders: ${mine.map(n=>`<a href="#/track/${n}" style="color:var(--acc2)">#${n}</a>`).join(' · ')}</p>`:''}</div></div>`}
 const o=DB.orders.find(x=>x.no===no);if(!o)return `<div class="wrap"><div class="trackcard"><h3>Order #${esc(no)} not found</h3><p class="mut" style="margin-top:8px">Check the number and try again.</p><a class="btn sm" style="margin-top:14px" href="#/track">Back</a></div></div>`;
 const st=STEPS[o.mode],i=o.status==='cancelled'?-1:SIDX[o.status];
 const eta=o.mode==='delivery'?'35–45 min':o.mode==='dinein'?'15–20 min':'about 20 min';
 return `<div class="wrap"><div class="trackcard"><div class="done" style="padding:6px 0 0"><div class="big">${o.status==='done'?'🎉':o.status==='cancelled'?'❌':i===2?(o.mode==='delivery'?'🛵':'🛎️'):i===1?'🔥':'✅'}</div><h3>Order #${o.no} · ${o.status==='cancelled'?'cancelled':esc(st[i])}</h3><p class="mut">${o.status==='done'?'Enjoy your meal! 💛'+fbBlock(o):o.status==='cancelled'?'Sorry, the restaurant cancelled this order.':`Estimated: <b>${eta}</b> · ${o.mode==='dinein'?'Table '+esc(o.table):o.mode==='delivery'?esc(o.zone):'Pickup at the counter'}`}</p></div>
 ${o.status!=='cancelled'?`<div class="steps">${st.map((s,k)=>`<div class="${k<=i?'on':''}">${s}</div>`).join('')}</div>`:''}
 <div style="margin-top:18px">${o.items.map(l=>`<div class="line"><div class="t">${l.q} × ${esc(l.n)}${l.opts.length?`<br><small>${esc(l.opts.join(' · '))}</small>`:''}</div><div>${tk(l.unit*l.q)}</div></div>`).join('')}
 ${o.dc?`<div class="srow"><span>Delivery</span><span>${tk(o.dc)}</span></div>`:''}${o.disc?`<div class="srow disc"><span>Promo ${esc(o.promo)}</span><span>−${tk(o.disc)}</span></div>`:''}<div class="srow tot"><span>Total · ${o.pay==='bkash'?'bKash':o.pay==='card'?'Card':'Cash'}</span><span>${tk(o.total)}</span></div></div>
 <p class="note">Demo tip: open <a href="#/admin" style="text-decoration:underline">the staff dashboard</a> in another tab (PIN 1234) and move this order along. This page updates by itself.</p></div></div>`}

/* ---------- chat widget ---------- */
let chatStarted=false,chatState=null;
function toggleChat(){const c=$('chat');c.classList.toggle('on');if(c.classList.contains('on')&&!chatStarted){chatStarted=true;bot(`Hi! Welcome to The Dining Lounge 👋\nI can show the menu, take your order, book a table or tell you our hours. What do you need?`,CH())}}
const CH=()=>['🍲 Menu & prices','🛵 Delivery charge','📅 Book a table','🕛 Hours & location','📦 Track order'];
function cm(t,w){const d=document.createElement('div');d.className='cm '+w;d.textContent=t;$('cmsgs').appendChild(d);$('cmsgs').scrollTop=1e9}
function bot(t,ch){setTimeout(()=>{cm(t,'b');$('cchips').innerHTML='';(ch||[]).forEach(x=>{const b=document.createElement('button');b.textContent=x;b.onclick=()=>chatSend(x);$('cchips').appendChild(b)})},420)}
function chatSend(x){x=(x||'').trim();if(!x)return;cm(x,'u');$('cchips').innerHTML='';const l=x.toLowerCase(),has=a=>a.some(w=>l.includes(w));
 if(chatState==='track'){chatState=null;const o=DB.orders.find(o=>o.no===x.toUpperCase().replace('#',''));return o?bot(`Order #${o.no} is ${o.status==='cancelled'?'cancelled':STEPS[o.mode][SIDX[o.status]].toLowerCase()}. Total ${tk(o.total)}.`,['Open tracking page',...CH().slice(0,2)]):bot("I couldn't find that order number. It looks like D1041.",CH())}
 if(has(['open tracking']))return location.hash='#/track',bot('Opened the tracking page 👆',CH());
 if(has(['track','অর্ডার কোথায়','status']))return chatState='track',bot('Sure! What is your order number? (e.g. D1041)');
 if(has(['menu','price','dam','দাম','koto','কত','মেনু','best','popular']))return bot(`Most ordered right now:\n${ITEMS.filter(i=>i.best).map(i=>`• ${i.n} — ${tk(price(i))}`).join('\n')}\n\nSet menus from ${tk(320)}, sizzlings from ${tk(490)}, soups from ${tk(340)}.`,['Open full menu','🛵 Delivery charge','Order for pickup']);
 if(has(['open full menu','order','অর্ডার','pickup','nibo']))return location.hash='#/menu',bot('Opened the menu for you 👆 Tap any item to add it. Pickup is usually ready in about 20 minutes.',['🛵 Delivery charge','Any deals?']);
 if(has(['delivery','ডেলিভারি','charge','চার্জ']))return bot(`🛵 Delivery charges:\n${ZONES.map(z=>`• ${z[0]}: ${tk(z[1])}`).join('\n')}\nUsually 35–45 minutes. Use code FREEDEL for free delivery!`,['Open full menu','Any deals?']);
 if(has(['deal','offer','discount','অফার','code']))return bot(`Website-only codes:\n${dealCards().length?Object.keys(PROMOS).filter(c=>DB.offers[c]).map(c=>`• ${c}: ${PROMOS[c].t}`).join('\n'):'No deals running right now.'}`,['Open full menu']);
 if(has(['book','table','reserve','বুক','টেবিল','birthday','party','পার্টি']))return location.hash=has(['party','পার্টি','office'])?'#/party':'#/book',bot('Opened the booking page 👆 Pick a day, time and number of guests and the team will confirm by phone.',CH());
 if(has(['hour','time','open','close','location','where','address','কোথায়','খোলা','সময়','ঠিকানা']))return bot(`🕛 Sat–Thu 12 PM – 11 PM, Fri 2 PM – 11 PM.\n📍 Chashara Commercial Area, Narayanganj.\n📞 01976-239618`,['🍲 Menu & prices','📅 Book a table']);
 if(has(['hi','hello','salam','সালাম','assalam','hey']))return bot('Walaikum assalam! How can I help? 😊',CH());
 if(has(['bkash','বিকাশ','pay','card']))return bot('You can pay cash, card at the counter, or bKash. Choose at checkout.',CH());
 bot("I didn't catch that 😅 Pick an option below, or leave a message and a team member will reply soon.",CH())}

/* ---------- admin ---------- */
let adminTab='orders',lastSeen=0,authed=(()=>{try{return sessionStorage.getItem('tdl_admin')==='1'}catch(e){return false}})();
function pageAdmin(){if(!authed)return `<div class="wrap"><div class="login"><div class="logo" style="font-size:34px">Dining<span>Lounge</span></div><p class="mut" style="margin:8px 0 18px">Staff dashboard</p><form onsubmit="event.preventDefault();login()"><input class="f" id="pin" type="password" inputmode="numeric" placeholder="PIN" value="1234" style="text-align:center;font-size:20px;letter-spacing:.3em"><button class="go">Log in</button></form><p class="note">Demo PIN <b>1234</b> is already filled in. Just tap Log in.</p></div></div>`;
 const newN=DB.orders.filter(o=>o.status==='new').length,bk=DB.bookings.filter(b=>b.status==='pending').length;
 const tabs=[['orders','🧾 Live orders',newN],['bookings','📅 Bookings',bk],['menu','🍲 Menu & stock'],['offers','🏷️ Offers'],['customers','👥 Customers'],['insights','📈 Insights'],['qr','🔳 Table QR codes'],['feedback','💬 Guest feedback',(S.get('fb',[])).filter(f=>f.r<4&&!f.done).length]];
 return `<div class="wrap"><div class="admin"><div class="side">${tabs.map(([k,l,n])=>`<button class="${adminTab===k?'on':''}" onclick="adminTab='${k}';route()">${l}${n?`<i>${n}</i>`:''}</button>`).join('')}<button onclick="logout()">↩ Log out</button></div><div id="adm">${adminBody()}</div></div></div>`}
function login(){if($('pin').value==='1234'){authed=true;try{sessionStorage.setItem('tdl_admin','1')}catch(e){}route()}else toast('Wrong PIN')}
function logout(){authed=false;try{sessionStorage.removeItem('tdl_admin')}catch(e){}route()}
const today=o=>new Date(o.t).toDateString()===new Date().toDateString();
function adminBody(){
 if(adminTab==='orders'){const td=DB.orders.filter(o=>today(o)&&o.status!=='cancelled');const sales=td.reduce((a,o)=>a+o.total,0);
  const col=(st,ti)=>{const list=DB.orders.filter(o=>o.status===st&&(st!=='done'||today(o)));return `<div class="kcol"><h4><span>${ti}</span><span class="mut">${list.length}</span></h4>${list.map(tkt).join('')||'<p class="mut" style="font-size:13px">No orders</p>'}</div>`};
  return callsPanel()+`<div class="stats"><div class="stat"><small>Orders today</small><div>${td.length}</div></div><div class="stat"><small>Sales today</small><div>${tk(sales)}</div></div><div class="stat"><small>Avg. order</small><div>${tk(td.length?sales/td.length:0)}</div></div><div class="stat"><small>App commission saved*</small><div style="color:var(--ok)">${tk(sales*.25)}</div></div></div>
  <div class="kcols">${col('new','🆕 New')}${col('cooking','🔥 Cooking')}${col('ready','✅ Ready')}${col('done','📦 Done today')}</div><p class="mut" style="font-size:12px;margin-top:12px">*What these orders would have cost at a 25% delivery-app commission. Example rate: use The Dining Lounge's real one. New orders appear here automatically.</p>`}
 if(adminTab==='bookings'){return `<h2 style="margin-bottom:14px">Bookings & party requests</h2><div class="panelc" style="padding:8px 14px;overflow-x:auto"><table class="tbl"><tr><th>#</th><th>Type</th><th>When</th><th>Guests</th><th>Name</th><th class="hm">Note</th><th>Status</th></tr>${DB.bookings.map(b=>`<tr><td>${b.id}</td><td>${b.kind==='table'?'🍽️ Table':'🎉 '+esc(b.type)}</td><td>${esc(b.day)}${b.time?'<br><small class="mut">'+esc(b.time)+'</small>':''}</td><td>${esc(b.guests)}</td><td>${esc(b.name)}<br><small class="mut">${esc(b.phone)}</small></td><td class="hm"><small>${esc(b.occ||b.budget||'')} ${esc(b.note)}</small></td><td>${b.status==='pending'?`<button class="btn sm" onclick="bset('${b.id}','confirmed')">Confirm</button> <button class="btn sm alt" onclick="bset('${b.id}','declined')">✕</button>`:b.status==='confirmed'?'<span style="color:var(--ok)">✔ Confirmed</span>':'<span class="mut">Declined</span>'}</td></tr>`).join('')||'<tr><td colspan="7" class="mut">No bookings yet. Try the Book a table page.</td></tr>'}</table></div><p class="mut" style="font-size:12.5px;margin-top:10px">In the live version, confirming sends the guest an SMS or WhatsApp automatically.</p>`}
 if(adminTab==='menu'){return `<div class="menuhead" style="padding-top:0"><h2>Menu & stock</h2><input class="search" id="aq" placeholder="Search items" oninput="adminMenuFilter()"></div><p class="mut" style="margin:8px 0 14px;font-size:14px">Change a price or mark an item sold out. The website updates instantly.</p><div class="panelc" style="padding:8px 14px;overflow-x:auto"><table class="tbl" id="amt">${adminMenuRows('')}</table></div>`}
 if(adminTab==='offers'){return `<h2 style="margin-bottom:14px">Offers & promo codes</h2>${Object.entries(PROMOS).map(([c,p])=>`<div class="panelc" style="display:flex;align-items:center;gap:14px;margin-bottom:10px"><div style="flex:1"><b>${c}</b><p class="mut" style="font-size:14px">${p.t}</p></div><small class="mut">${DB.orders.filter(o=>o.promo===c).length} uses</small><button class="sw${DB.offers[c]?' on':''}" onclick="DB.offers['${c}']=!DB.offers['${c}'];save('offers');route()"></button></div>`).join('')}<p class="note">Next step in the live version: send an offer to every past customer on WhatsApp in one tap.</p>`}
 if(adminTab==='customers'){const m={};DB.orders.filter(o=>o.phone).forEach(o=>{const c=m[o.phone]||(m[o.phone]={name:o.name,phone:o.phone,n:0,spent:0,last:0,fav:{}});c.n++;c.spent+=o.total;c.last=Math.max(c.last,o.t);o.items.forEach(l=>c.fav[l.n]=(c.fav[l.n]||0)+l.q)});const list=Object.values(m).sort((a,b)=>b.spent-a.spent);
  return `<div class="menuhead" style="padding-top:0"><h2>Customers</h2><button class="btn sm" onclick="broadcast(${list.length})">📣 Send offer to all (${list.length})</button></div><p class="mut" style="margin:8px 0 14px;font-size:14px">Every direct order builds The Dining Lounge's own customer list. Delivery apps never share this.</p><div class="panelc" style="padding:8px 14px;overflow-x:auto"><table class="tbl"><tr><th>Customer</th><th>Orders</th><th>Spent</th><th class="hm">Favourite</th><th class="hm">Last order</th></tr>${list.map(c=>`<tr><td>${esc(c.name)}<br><small class="mut">${esc(c.phone)}</small></td><td>${c.n}${c.n>1?' <span class="badge v">REPEAT</span>':''}</td><td>${tk(c.spent)}</td><td class="hm"><small>${esc(Object.entries(c.fav).sort((a,b)=>b[1]-a[1])[0]?.[0]||'')}</small></td><td class="hm"><small class="mut">${new Date(c.last).toLocaleDateString('en-GB')}</small></td></tr>`).join('')}</table></div>`}
 if(adminTab==='insights'){const days=[...Array(7)].map((_,k)=>{const d=new Date();d.setDate(d.getDate()-6+k);return d});const by=days.map(d=>DB.orders.filter(o=>o.status!=='cancelled'&&new Date(o.t).toDateString()===d.toDateString()).reduce((a,o)=>a+o.total,0));const mx=Math.max(...by,1);
  const items={};DB.orders.forEach(o=>o.items.forEach(l=>items[l.n]=(items[l.n]||0)+l.q));const top=Object.entries(items).sort((a,b)=>b[1]-a[1]).slice(0,6);const tmx=top[0]?.[1]||1;
  const ch={pickup:0,delivery:0,dinein:0};DB.orders.forEach(o=>ch[o.mode]++);const tot=DB.orders.length||1;const wk=by.reduce((a,b)=>a+b,0);
  return `<h2 style="margin-bottom:14px">Insights · last 7 days</h2><div class="stats"><div class="stat"><small>Sales (7 days)</small><div>${tk(wk)}</div></div><div class="stat"><small>Orders</small><div>${DB.orders.length}</div></div><div class="stat"><small>Repeat customers</small><div>${new Set(DB.orders.map(o=>o.phone).filter((p,i,a)=>p&&a.indexOf(p)!==i)).size}</div></div><div class="stat"><small>Commission saved*</small><div style="color:var(--ok)">${tk(wk*.25)}</div></div></div>
  <div class="split" style="margin-top:14px"><div class="panelc"><h3>Daily sales</h3><div class="chart" style="margin-bottom:22px">${by.map((v,k)=>`<div style="height:${Math.max(2,v/mx*100)}%"><i>${v?Math.round(v/1000)+'k':''}</i><span>${days[k].toLocaleDateString('en-GB',{weekday:'short'})}</span></div>`).join('')}</div></div>
  <div class="panelc"><h3 style="margin-bottom:12px">Top items</h3><div class="bars">${top.map(([n,q])=>`<div class="br"><small>${esc(n)}</small><div style="width:${q/tmx*100}%"></div><small class="mut">${q} sold</small></div>`).join('')}</div><h3 style="margin:18px 0 10px">How people order</h3><div class="bars">${[['🏃 Pickup','pickup'],['🛵 Delivery','delivery'],['🍽️ QR table','dinein']].map(([l,k])=>`<div class="br"><small>${l}</small><div style="width:${ch[k]/tot*100}%"></div><small class="mut">${Math.round(ch[k]/tot*100)}%</small></div>`).join('')}</div></div></div><p class="mut" style="font-size:12px;margin-top:10px">Includes sample orders so the demo isn't empty. *At an example 25% commission.</p>`}
 if(adminTab==='feedback'){const L=S.get('fb',[]).slice().reverse();const avg=L.length?(L.reduce((a,f)=>a+f.r,0)/L.length).toFixed(1):'–';
  return `<h2>Guest feedback</h2><p class="mut" style="margin:8px 0 14px;font-size:14px">After every meal, guests rate their visit on their phone. Happy guests (4–5 ★) are sent to your Google review page. Unhappy ones come here first, privately, so the manager can fix it before it becomes a bad review.</p><div class="stats"><div class="stat"><small>Average rating</small><div>${avg} ★</div></div><div class="stat"><small>Sent to Google</small><div style="color:var(--ok)">${L.filter(f=>f.r>=4).length}</div></div><div class="stat"><small>Caught privately</small><div style="color:var(--bad)">${L.filter(f=>f.r<4).length}</div></div></div>
  <div class="panelc" style="padding:8px 14px">${L.map(f=>`<div class="fbrow ${f.r<4?'bad':''}"><b>${'★'.repeat(f.r)}<span style="opacity:.25">${'★'.repeat(5-f.r)}</span></b><span>Order #${esc(f.no)} · ${ago(f.t)}${f.note?'<br>“'+esc(f.note)+'”':''}</span>${f.r<4?(f.done?'<span class="badge v">HANDLED</span>':`<button class="btn sm" onclick="fbDone(${f.t})">Mark handled</button>`):''}</div>`).join('')||'<p class="mut">No feedback yet.</p>'}</div>`}
 if(adminTab==='qr'){setTimeout(drawQRs,30);return `<h2>Table QR codes</h2><p class="mut" style="margin:8px 0 16px;font-size:14px">Print these and stick one on each table. Guests scan, order from their phone, and the order lands on the kitchen board with the table number. No waiting for a waiter.</p><div class="qrs">${[...Array(12)].map((_,k)=>`<div class="qrc"><div id="qr${k+1}"></div><b>Table ${k+1}</b><small>Scan to order</small></div>`).join('')}</div><p class="mut" style="font-size:12.5px;margin-top:12px">Try it: open <a style="color:var(--acc2)" href="?table=5#/menu">this link</a> to order as table 5.</p>`}
}
function tkt(o){const nx={new:['cooking','Start cooking 🔥'],cooking:['ready',o.mode==='delivery'?'Send out 🛵':'Mark ready ✅'],ready:['done',o.mode==='dinein'?'Served 🍽️':'Completed 👋']}[o.status];
 const lateM=Math.round((Date.now()-o.t)/60000),late=(o.status==='new'||o.status==='cooking')&&lateM>=20;
 return `<div class="ticket${o.t>lastSeen&&o.status==='new'?' fresh':''}${late?' late':''}">${late?`<div class="latetag">⏱ Waiting ${lateM} min</div>`:''}<b>#${o.no}</b> · ${o.mode==='pickup'?'🏃 Pickup':o.mode==='delivery'?'🛵 Delivery':'🍽️ Table '+esc(o.table)}<div class="meta">${esc(o.name)}${o.phone?' · '+esc(o.phone):''} · ${ago(o.t)} · via ${esc(o.src||'Website')}${o.addr?'<br>📍 '+esc(o.zone)+': '+esc(o.addr):''}${o.when&&o.when!=='asap'?'<br>⏰ Wanted in '+o.when+' min':''}</div><ul>${o.items.map(l=>`<li>${l.q} × ${esc(l.n)}${l.opts.length?` <small>(${esc(l.opts.join(', '))})</small>`:''}${l.note?` <small>📝 ${esc(l.note)}</small>`:''}</li>`).join('')}</ul>${o.note?`<div class="meta">📝 ${esc(o.note)}</div>`:''}<div class="meta">${tk(o.total)} · ${o.pay==='bkash'?'bKash':o.pay==='card'?'Card':'Cash'}${o.promo?' · '+esc(o.promo):''}</div>${nx?`<div class="acts"><button onclick="oset('${o.no}','${nx[0]}')">${nx[1]}</button>${o.status==='new'?`<button class="alt" onclick="oset('${o.no}','cancelled')">✕</button>`:''}</div>`:''}</div>`}
function fbBlock(o){const f=(S.get('fb',[])).find(x=>x.no===o.no);if(f)return f.r>=4?`<br><br><b>Thank you! 💛</b> Would you share that on Google? <a class="btn sm" style="margin-top:8px" target="_blank" rel="noopener" href="https://search.google.com/local/writereview?placeid=ChIJlx83A1GxVTcRoBRBlsD0nr0">Leave a Google review</a>`:'<br><br><b>Sorry about that.</b> The manager has your message and will make it right.';
 return `<span class="fb"><br><br><b>How was everything today?</b><br>${[1,2,3,4,5].map(r=>`<button onclick="rate('${o.no}',${r})">${'★'.repeat(r)}</button>`).join('')}</span>`}
function rate(no,r){let note='';if(r<4){note=prompt('What went wrong? The manager reads every message.')||''}const L=S.get('fb',[]);L.push({no,r,note,t:Date.now()});S.set('fb',L);route(true)}
function ago(t){const m=Math.round((Date.now()-t)/60000);return m<1?'just now':m<60?m+' min ago':Math.round(m/60)+' h ago'}
function oset(no,st){const o=DB.orders.find(x=>x.no===no);if(o){o.status=st;save('orders');route()}}
function bset(id,st){const b=DB.bookings.find(x=>x.id===id);if(b){b.status=st;save('bookings');route();toast(st==='confirmed'?'Confirmed. Guest would get an SMS.':'Declined')}}
function adminMenuRows(q){return `<tr><th>Item</th><th class="hm">Category</th><th>Price</th><th>In stock</th></tr>`+ITEMS.filter(i=>!q||(i.n+i.c).toLowerCase().includes(q)).map(i=>`<tr><td>${esc(i.n)}</td><td class="hm"><small class="mut">${esc(i.c)}</small></td><td><input class="pr" type="number" value="${price(i)}" onchange="setPrice(${i.id},this.value)"></td><td><button class="sw${soldOut(i)?'':' on'}" onclick="toggleStock(${i.id})"></button></td></tr>`).join('')}
function adminMenuFilter(){$('amt').innerHTML=adminMenuRows($('aq').value.trim().toLowerCase())}
function setPrice(id,v){v=Math.max(0,Math.round(+v));(DB.menu[id]=DB.menu[id]||{}).price=v===ITEMS[id].base?undefined:v;save('menu');toast('Price updated on the website')}
function toggleStock(id){const m=DB.menu[id]=DB.menu[id]||{};m.out=!m.out;save('menu');adminMenuFilter();toast(m.out?'Marked sold out':'Back in stock')}
function broadcast(n){$('mbox').innerHTML=`<div class="mbody"><h3>📣 WhatsApp offer to ${n} customers</h3><p class="mut" style="margin:8px 0 12px;font-size:14px">Preview of the message each customer would get:</p><div class="cm b" style="max-width:100%">Hi {name}! 👋 The Dining Lounge misses you 😄\nThis weekend only: 10% off your next order with code LOUNGE10.\nOrder here: {The Dining Lounge order link}</div><p class="note">In the live version this sends through the WhatsApp Business API. Not sent in the demo.</p><button class="go" onclick="closeModal();toast('Demo: nothing was sent')">Send (demo)</button></div>`;$('modal').classList.add('on')}
function drawQRs(){if(typeof QRCode==='undefined')return;const base=location.origin+location.pathname;for(let k=1;k<=12;k++){const el=$('qr'+k);if(el&&!el.childNodes.length)new QRCode(el,{text:base+'?table='+k+'#/menu',width:120,height:120})}}

/* ---------- sample data so the dashboard isn't empty ---------- */
function fbDone(t){const L=S.get('fb',[]);const f=L.find(x=>x.t===t);if(f)f.done=1;S.set('fb',L);route(true)}
function seed(){if(S.get('seeded',false))return;S.set('fb',[{no:'D1012',r:5,note:'',t:Date.now()-26*3600e3},{no:'D1015',r:2,note:'Food took 40 minutes and nobody came to the table.',t:Date.now()-20*3600e3},{no:'D1019',r:5,note:'',t:Date.now()-8*3600e3},{no:'D1021',r:4,note:'',t:Date.now()-5*3600e3},{no:'D1024',r:3,note:'Soup was cold.',t:Date.now()-2*3600e3}]);S.set('calls',[{id:1,table:'7',k:'bill',t:Date.now()-240000,done:false},{id:2,table:'3',k:'waiter',t:Date.now()-60000,done:false}]);DB.calls=S.get('calls',[]);const names=[['Tanvir','01711234501'],['Nabila','01819234502'],['Rafi','01611234503'],['Mithila','01911234504'],['Arif','01711234505'],['Sadia','01821234506'],['Tanvir','01711234501'],['Nabila','01819234502']];const picks=['Couple Set Menu','Thai Soup (1:3)','Special Fried Rice','Chicken Sizzling','Chicken Fries','Chicken Chili Onion','Beef Sizzling','Mint Lemonade','Firni','Chicken Chowmein'];
 let n=1001;for(let d=6;d>=0;d--){const cnt=d===0?3:4+((d*3)%4);for(let k=0;k<cnt;k++){const [nm,ph]=names[(d*cnt+k)%names.length];const it=[0,1].map(j=>ITEMS.find(i=>i.n===picks[(d+k*3+j*5)%picks.length])).filter(Boolean);const items=it.map((i,j)=>({n:i.n,q:1+((k+j)%2),unit:i.base,opts:[],note:''}));const s=items.reduce((a,l)=>a+l.unit*l.q,0);const m=['pickup','delivery','dinein','pickup'][(d+k)%4];const dc=m==='delivery'?50:0;
  const t0=new Date();t0.setDate(t0.getDate()-d);t0.setHours(13+((k*3+d)%9),(k*17)%60);const tt=d===0?Date.now()-(k+1)*7*60000:t0.getTime();
  DB.orders.push({no:'D'+n++,t:tt,name:nm,phone:m==='dinein'?'':ph,zone:m==='delivery'?'Chashara / Balur Math':'',addr:m==='delivery'?'Sample address':'',table:m==='dinein'?String(1+k%12):'',mode:m,when:'asap',pay:k%3?'cod':'bkash',note:'',promo:'',items,sub:s,dc,disc:0,total:s+dc,status:d===0?['new','cooking','ready'][k%3]:'done',t:d===0&&k%3===1?Date.now()-27*60e3:tt,src:m==='dinein'?'QR table':['Website','Messenger','WhatsApp'][k%3]})}}
 DB.orders.sort((a,b)=>b.t-a.t);save('orders');DB.bookings=[{id:'B201',kind:'table',day:new Date().toDateString(),time:'8:00 PM',guests:'6',occ:'Birthday',name:'Sadia',phone:'01821234506',note:'Cake at 8:30',status:'pending',t:Date.now()},{id:'B202',kind:'party',type:'Office lunch',day:new Date(Date.now()+3*864e5).toDateString(),guests:'25',budget:'৳400–550',name:'Arif',phone:'01711234505',note:'Deliver to Fatullah, 1 PM',status:'pending',t:Date.now()}];save('bookings');S.set('seeded',true)}

/* ---------- router ---------- */
function route(soft){const h=location.hash||'#/';const [,p,arg]=h.split('/');let html;const y=scrollY;
 document.querySelectorAll('.links a').forEach(a=>a.classList.toggle('on',a.getAttribute('href')==='#/'+(p||'')));document.body.classList.remove('nav-open');
 const isAdmin=p==='admin';$('ftr').style.display=isAdmin?'none':'';$('chatfab').style.display=isAdmin?'none':'';if(isAdmin)$('chat').classList.remove('on');
 if(!p)html=pageHome();else if(p==='menu')html=pageMenu(arg&&decodeURIComponent(arg));else if(p==='deals')html=pageDeals();else if(p==='book')html=pageBook();else if(p==='party')html=pageParty();else if(p==='about')html=pageAbout();else if(p==='track')html=pageTrack(arg);else if(isAdmin){if(arg)adminTab=arg;html=pageAdmin()}else html=pageHome();
 if(soft&&p==='menu'&&$('menuBody')){const q=($('q')||{}).value;$('menuBody').innerHTML=menuBody(q&&q.trim().toLowerCase());badge();return}
 $('app').innerHTML=html;badge();
 if(soft)window.scrollTo(0,y);else{window.scrollTo(0,0);if(p==='menu'&&arg)setTimeout(()=>jump(decodeURIComponent(arg)),60)}
 if(isAdmin&&authed&&adminTab==='orders')lastSeen=Math.max(lastSeen,...DB.orders.map(o=>o.t))}
window.addEventListener('hashchange',()=>route());
window.addEventListener('storage',e=>{if(!e.key||!e.key.startsWith('tdl1_'))return;DB.orders=S.get('orders',[]);DB.bookings=S.get('bookings',[]);DB.menu=S.get('menu',{});DB.offers=S.get('offers',DB.offers);const h=location.hash;
 if(h.startsWith('#/admin')&&authed&&(adminTab==='orders'||adminTab==='bookings')){$('adm').innerHTML=adminBody();if(e.key==='tdl1_orders')toast('🔔 New order activity');if(e.key==='tdl1_calls')toast('🙋 A table is calling')}
 else if(h.startsWith('#/track/'))route(true);else if(e.key==='tdl1_menu')route(true)});
if(TABLE){$('tableBar').hidden=false;$('tableBar').innerHTML='🍽️ Table '+esc(TABLE)+' · order here and it goes straight to the kitchen <span class="callbtns"><button onclick="callStaff(\'waiter\')">🙋 Call waiter</button><button onclick="callStaff(\'water\')">💧 Water</button><button onclick="callStaff(\'bill\')">🧾 Bill</button></span>'}
function callStaff(k){DB.calls=S.get('calls',[]);DB.calls.push({id:Date.now(),table:TABLE||'?',k,t:Date.now(),done:false});save('calls');toast(k==='bill'?'🧾 Bill requested. A waiter is coming.':k==='water'?'💧 Water is on the way.':'🙋 A waiter is on the way to your table.')}
function doneCall(id){DB.calls=S.get('calls',[]);const c=DB.calls.find(c=>c.id===id);if(c)c.done=true;save('calls');$('adm').innerHTML=adminBody()}
function callsPanel(){const open=(S.get('calls',[])).filter(c=>!c.done);const L={waiter:'🙋 Waiter',water:'💧 Water',bill:'🧾 Bill'};const ago=t=>{const m=Math.round((Date.now()-t)/60000);return m<1?'just now':m+' min ago'};
 return `<div class="panelc calls"><h4>🔔 Table requests <span class="mut">${open.length}</span></h4>${open.length?open.map(c=>`<div class="callrow ${Date.now()-c.t>180000?'late':''}"><b>Table ${esc(c.table)}</b><span>${L[c.k]||c.k}</span><small class="mut">${ago(c.t)}</small><button class="btn sm" onclick="doneCall(${c.id})">Done</button></div>`).join(''):'<p class="mut" style="font-size:13px">No one is waiting. Requests from table QR codes show up here, and turn red after 3 minutes.</p>'}</div>`}
seed();applyLang();hoursTag();setInterval(hoursTag,60000);route();
setInterval(()=>{if(location.hash.startsWith('#/admin')&&authed&&adminTab==='orders'){const y=scrollY;$('adm').innerHTML=adminBody();window.scrollTo(0,y)}},30000);

window.TOUR={why:'Guests on Google love your food (4.6 from 1,100+ reviews), but several say waiters were slow or hard to call and food came late. This demo fixes that: QR ordering and one-tap waiter calls, kitchen orders turn red after 20 minutes, and unhappy guests reach the manager privately before they post a review.',name:'The Dining Lounge',color:'#b8862f',steps:[
 ['Order as a guest at table 5','Scan-and-order from the table, no waiter needed','?table=5#/menu'],
 ['Call a waiter or ask for the bill','Use the buttons in the green bar at the top','?table=5#/menu'],
 ['Open the staff screen','Table requests turn red after 3 minutes','#/admin/orders'],
 ['Print table QR codes','One code per table, ready to stick','#/admin/qr'],
 ['See guest feedback','Unhappy guests caught before Google','#/admin/feedback'],
 ['See sales insights','Best sellers and daily sales','#/admin/insights']]};
(function(){const s=document.createElement('script');s.src='../tour.js';document.body.appendChild(s)})();
