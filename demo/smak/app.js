/* SMAK demo website + ordering system — built by ScaleItUp BD */
'use strict';
const $=id=>document.getElementById(id);
const esc=s=>String(s??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const tk=n=>'৳'+Math.round(n).toLocaleString('en-IN');
const S={get(k,d){try{const v=localStorage.getItem('smak2_'+k);return v?JSON.parse(v):d}catch(e){return d}},set(k,v){try{localStorage.setItem('smak2_'+k,JSON.stringify(v))}catch(e){}}};
function toast(t){const x=$('toast');x.textContent=t;x.classList.add('on');clearTimeout(x._t);x._t=setTimeout(()=>x.classList.remove('on'),1700)}

/* ---------- menu data (prices from SMAK's public foodpanda menu) ---------- */
const CATS={
 'Set Menu':['🍱','#5a2a12,#a8460f'],'Classic Burger':['🍔','#4a2a10,#b4620f'],'Signature Burger':['🍔','#3e1a0b,#c2410c'],'Pizza':['🍕','#4d1c0c,#d1491a'],
 'Pasta':['🍝','#4b2d12,#b9771c'],'Noodles':['🍜','#3b2510,#a66a1d'],'Ramen':['🍜','#2d2116,#8a5a2a'],'Appetizer':['🍗','#4a2410,#b35a14'],
 'Tex Mex Meatbox':['🍟','#4c3510,#c08a17'],'Momo':['🥟','#3a2c20,#9d7a52'],'Wings':['🍗','#4f1d0c,#cf4d17'],'Korean Fried Chicken':['🍗','#4e170e,#c0361d'],
 'Soup':['🍲','#3f2a12,#a8701d'],'Seafood':['🐟','#10303d,#1f7894'],'Sandwich':['🥪','#3e2f15,#a87f2c'],'Coffee & Frappe':['☕','#2c1d14,#7b4e32'],
 'Bubble Tea':['🧋','#3a2433,#9c5c86'],'Mocktail & Iced Tea':['🍹','#123a2c,#2c9a6e'],'Shakes':['🥤','#3d1b2d,#b24a82'],'Desserts':['🍰','#3c1f2a,#a8456c']};
const RAW={
'Set Menu':[['Peri Peri Chicken Meal',459,'Peri peri chicken leg, fried rice, sautéed vegetables & potato wedges'],['Thai Fried Chicken Meal',379,'2 pcs Thai-style fried chicken, fried rice & mixed vegetables'],['BBQ Chicken Meal',429,'BBQ chicken with rice & sides'],['Chicken & Chili Meal',399,'Chicken & chili with rice'],['Mongolian Beef Meal',499,'Mongolian beef with rice'],['Peri Peri Feast Meal',529,'The bigger peri peri feast'],['Jamaican Chicken Reborn Meal',499,'Jamaican-style chicken meal'],['Golden Katsu Chicken',399,'Crispy katsu chicken with rice'],['Crunch & Curry',399,'Crispy chicken with curry sauce']],
'Classic Burger':[['Classic Chicken',239],['Classic Cheese Chicken',279],['Flame Grilled Chicken',239],['Flame Grilled Chicken Cheese',289],['BBQ Chicken',259],['BBQ Chicken Cheese',299],['Southern Fried Chicken',259],['Southern Fried Chicken Cheese',309],['Peri Peri Chicken',289],['Peri Peri Chicken Cheese',319]],
'Signature Burger':[['Double Beef',439,'Two beef patties'],['Beef & Bacon',409],['Double Chicken',409,'Two chicken patties'],['Chicken & Sausage',329]],
'Pizza':[['Cheese Lovers',349],['Hot & Spicy Chicken',419],['BBQ Chicken',429],['Peri Peri Chicken',449],['Creamy Chicken',449],['Sausage Party',449],['Beef Royal',479],['4 Flavors',489],['Triple Cheese',489],['Super Supreme',499],['Beef Pepperoni',509]],
'Pasta':[['BBQ Chicken Baked Pasta',419],['Creamy Chicken Baked',409],['Spicy Chicken Pan',409],['Penne Alfredo Pan',399],['Fettuccino',389],['Beef Exotica',429],['Half & Half Cheese',439]],
'Noodles':[['Mixed Hakka Noodles',399],['Chicken Hakka',349],['Beef Hakka',399],['Prawn Hakka',379]],
'Ramen':[['Chicken Ramen',379],['Beef Ramen',429]],
'Appetizer':[['Fried Chicken',129],['Cajun Fries',189,'',1],['Spicy Garlic Mushroom',269,'',1],['Chicken Nachos',329],['Cashewnut Salad',439],['Korean Cheese Corn',439,'',1],['Fish & Chips',499]],
'Tex Mex Meatbox':[['Crispy Chicken Meat Box',329],['Cheesy Fries Meat Box',359],['Loaded Fries Meat Box',439],['Poutine Meat Box',439]],
'Momo':[['Steamed Chicken Momo',219],['Fried Chicken Momo',219],['Pan Fried Chicken Momo',239],['Wonton in Chili Oil',269]],
'Wings':[['Crispy Hot Wings',199],['Naga Wings',219],['Peri Peri Wings',219],['Smokey BBQ Wings',219]],
'Korean Fried Chicken':[['Korean Fried Chicken',129]],
'Soup':[['Chicken Corn Soup',199],['Thai Thick Soup',219],['Fried Chicken Wonton Soup',219],['Thai Clear Soup',239]],
'Seafood':[['Grilled Dory Fish',499]],
'Sandwich':[['Grilled Chicken Sandwich',249],['Classic Grilled Cheese',279,'',1],['Smoked Chicken Sandwich',299],['Chicken Tikka Sandwich',329],['Ultimate Club',389]],
'Coffee & Frappe':[['Chocolate Cold Coffee',109,'',1],['Iced Latte',279,'',1],['Iced Latte with Flavour',299,'',1],['Coffee Frappe',279,'',1],['Mocha Frappe',329,'',1],['Matcha Frappe',329,'',1]],
'Bubble Tea':[['Classic Milk Tea',219,'',1],['Mango Bubble Tea',279,'',1],['Strawberry Bubble Tea',279,'',1],['Matcha Float',299,'',1]],
'Mocktail & Iced Tea':[['Minty Citrus',199,'',1],['Lemon Iced Tea',199,'',1]],
'Shakes':[['Very Very Strawberry',179,'',1],['Mango Magic',179,'',1],['Vanilla Bliss',179,'',1],['Butterscotch Binge',199,'',1],['Kitkat Crunch',179,'',1],['Oreo Dream',179,'',1],['Kitkat & Oreo',189,'',1],['Butterscotch Oreo',199,'',1],['Red Velvet Temptation',329,'Signature cream shake',1],['Goa Lemon',329,'Signature cream shake',1],['Cookies n Cream',369,'Signature cream shake',1],['Ferrero Rocher',389,'Signature cream shake',1]],
'Desserts':[['Fudge Brownie',139,'',1],['Nutella Brownie',179,'',1],['Chocolate Chip Cookie',119,'',1],['Red Velvet Cookie',179,'',1],['Classic Choco Chip Cookie',159,'',1],['Red Velvet Cupcake',139,'',1],['Chocolate Chip Cupcake',119,'',1],['Vanilla Cream Doughnut',169,'',1],['Hello Nutella Pancake',199,'',1],['Strawberry & Nutella Pancake',209,'',1],['Kitkat & Nutella Pancake',229,'',1],['Loaded Chocolate Pancake',259,'',1],['Rainbow Layers Slice Cake',229,'',1]]};
const BEST=['Peri Peri Chicken Meal','Thai Fried Chicken Meal','BBQ Chicken Baked Pasta','Chicken & Chili Meal','BBQ Chicken Meal','Mixed Hakka Noodles'];
const FROM=['Pizza','Wings','Korean Fried Chicken','Fried Chicken','Chocolate Cold Coffee'];
const ITEMS=[];
Object.entries(RAW).forEach(([c,a])=>a.forEach(([n,p,d,veg])=>ITEMS.push({id:ITEMS.length,c,n,base:p,d:d||'',veg:!!veg,best:BEST.includes(n)})));
/* options: sample add-ons the owner can change in the dashboard */
function optionsFor(i){
 if(i.c.includes('Burger'))return[{t:'Add-ons',multi:1,o:[['Extra cheese',40],['Extra patty',120],['Make it a meal (fries + drink)',130]]},{t:'Spice level',o:[['Regular',0],['Spicy',0],['Naga hot',0]]}];
 if(i.c==='Pizza')return[{t:'Size',o:[['Regular',0],['Large',250]]},{t:'Extra',multi:1,o:[['Extra cheese',70],['Cheese-stuffed crust',90]]}];
 if(i.c==='Wings'||i.c==='Korean Fried Chicken'||i.n==='Fried Chicken')return[{t:'Pieces',o:[['4 pcs',0],['6 pcs',90],['10 pcs',230]]}];
 if(i.c==='Set Menu'||i.c==='Noodles'||i.c==='Pasta'||i.c==='Ramen')return[{t:'Spice level',o:[['Regular',0],['Spicy',0],['Extra spicy',0]]},{t:'Add',multi:1,o:[['Soft drink',40],['Fudge brownie',119]]}];
 if(['Coffee & Frappe','Bubble Tea','Shakes','Mocktail & Iced Tea'].includes(i.c))return[{t:'Sugar',o:[['Normal',0],['Less sugar',0],['No sugar',0]]}];
 return[];
}

/* ---------- shared state ---------- */
let DB={orders:S.get('orders',[]),bookings:S.get('bookings',[]),menu:S.get('menu',{}),offers:S.get('offers',{SMAK10:true,FIRST50:true,PANDAFREE:true})};
const save=k=>S.set(k,DB[k]);
const price=i=>DB.menu[i.id]?.price??i.base;
const soldOut=i=>!!DB.menu[i.id]?.out;
let cart=S.get('cart',[]),mode=S.get('mode','pickup'),promo=null,lang=S.get('lang','en');
const TABLE=(()=>{const t=new URLSearchParams(location.search).get('table');if(t){try{sessionStorage.setItem('smak_table',t)}catch(e){}return t}try{return sessionStorage.getItem('smak_table')}catch(e){return null}})();
if(TABLE)mode='dinein';
const ZONES=[['Chashara / Balur Math',30],['Narayanganj city (other areas)',50],['Fatullah',70],['Siddhirganj / Hirajheel',90]];
const PROMOS={SMAK10:{t:'10% off, up to ৳100',f:s=>Math.min(100,Math.round(s*.1))},FIRST50:{t:'৳50 off orders over ৳500',f:s=>s>=500?50:0,min:500},PANDAFREE:{t:'Free delivery',f:(s,m,dc)=>m==='delivery'?dc:0}};

/* ---------- i18n ---------- */
const T={en:{nav_menu:'Menu',nav_deals:'Deals',nav_book:'Book a table',nav_party:'Parties & catering',nav_about:'About',track:'Track order',cart:'Cart',viewcart:'View cart',tagline:'Straight outta Narayanganj.',visit:'Visit',hours:'Hours',contact:'Contact',replies:'Replies instantly',
 h_title:'Straight outta <em>Narayanganj.</em>',h_lead:'Burgers, pizza, set meals and shakes from MD Square, Chashara. Order straight from SMAK for pickup, delivery or your table, no app and no extra charges.',order_now:'Order now',book_table:'Book a table',
 open:'Open now',closed:'Closed · opens',best:'Most ordered right now',why:'Why order direct from SMAK?',seeall:'See full menu',your:'Your order',empty:'Your cart is empty.',pickup:'Pickup',delivery:'Delivery',dinein:'Table',place:'Place order',sub:'Subtotal',total:'Total',add:'Add to order'},
bn:{nav_menu:'মেনু',nav_deals:'অফার',nav_book:'টেবিল বুক',nav_party:'পার্টি ও ক্যাটারিং',nav_about:'আমাদের কথা',track:'অর্ডার ট্র্যাক',cart:'কার্ট',viewcart:'কার্ট দেখুন',tagline:'স্ট্রেইট আউটা নারায়ণগঞ্জ।',visit:'ঠিকানা',hours:'সময়',contact:'যোগাযোগ',replies:'সাথে সাথে রিপ্লাই',
 h_title:'স্ট্রেইট আউটা <em>নারায়ণগঞ্জ।</em>',h_lead:'চাষাড়া MD Square থেকে বার্গার, পিজ্জা, সেট মিল আর শেক। সরাসরি SMAK থেকে অর্ডার দিন: পিকআপ, ডেলিভারি বা টেবিলে বসে। কোনো অ্যাপ লাগবে না, বাড়তি চার্জও নেই।',order_now:'এখনই অর্ডার',book_table:'টেবিল বুক করুন',
 open:'এখন খোলা',closed:'বন্ধ · খুলবে',best:'সবচেয়ে বেশি অর্ডার হচ্ছে',why:'কেন সরাসরি SMAK থেকে অর্ডার?',seeall:'পুরো মেনু দেখুন',your:'আপনার অর্ডার',empty:'কার্ট খালি।',pickup:'পিকআপ',delivery:'ডেলিভারি',dinein:'টেবিল',place:'অর্ডার কনফার্ম',sub:'সাবটোটাল',total:'মোট',add:'অর্ডারে যোগ করুন'}};
const t=k=>T[lang][k]||T.en[k]||k;
function applyLang(){document.querySelectorAll('[data-k]').forEach(e=>e.textContent=t(e.dataset.k));$('langBtn').textContent=lang==='en'?'বাংলা':'English';document.documentElement.lang=lang==='en'?'en':'bn'}
function toggleLang(){lang=lang==='en'?'bn':'en';S.set('lang',lang);applyLang();route()}

/* ---------- hours ---------- */
const HRS={0:[12.5,23],1:[12,23],2:[12,23.5],3:[12,23],4:[12,23],5:[15,23],6:[12,23]};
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
 if(!count()){$('pb').innerHTML=`<div class="empty"><div style="font-size:46px">🍔</div><p style="margin-top:10px">${t('empty')}</p><a class="btn sm" style="margin-top:16px" href="#/menu" onclick="closeCart()">${t('seeall')}</a></div>`;$('sum').innerHTML='';return}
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
 <div class="promo"><input class="f" id="fpromo" placeholder="Promo code (try SMAK10)" value="${esc(promo||'')}"><button class="btn sm alt" onclick="applyPromo()">Apply</button></div>`;
 const f=fees();
 $('sum').innerHTML=`<div class="srow"><span>${t('sub')}</span><span>${tk(f.s)}</span></div>${mode==='delivery'?`<div class="srow"><span>${t('delivery')}</span><span>${tk(f.dc)}</span></div>`:''}${f.disc?`<div class="srow disc"><span>Promo ${esc(promo)}</span><span>−${tk(f.disc)}</span></div>`:''}<div class="srow tot"><span>${t('total')}</span><span>${tk(f.total)}</span></div><button class="go" id="go" onclick="place()">${t('place')} · ${tk(f.total)}</button>`;check()}
function lq(k,d){cart[k].q+=d;if(cart[k].q<=0)cart.splice(k,1);saveCart();drawCart();rerenderItems()}
function setMode(m){mode=m;S.set('mode',m);drawCart()}
function applyPromo(){const c=($('fpromo').value||'').trim().toUpperCase();if(!c){promo=null;drawCart();return}
 if(!PROMOS[c]||!DB.offers[c]){toast('That code is not valid');return}
 if(PROMOS[c].min&&sub()<PROMOS[c].min){toast('Needs an order of '+tk(PROMOS[c].min)+'+');return}
 if(c==='PANDAFREE'&&mode!=='delivery'){toast('That code is for delivery orders');return}
 promo=c;toast('Applied: '+PROMOS[c].t);drawCart()}
function check(){const nm=(($('fn')||{}).value||'').trim().length>1;const ph=mode==='dinein'||/^01[3-9]\d{8}$/.test((($('fp')||{}).value||'').replace(/\D/g,''));const ad=mode!=='delivery'||(($('fa')||{}).value||'').trim().length>4;if($('go'))$('go').disabled=!(nm&&ph&&ad)}
function place(){const f=fees();const no='S'+(1001+DB.orders.length);
 const o={no,t:Date.now(),name:$('fn').value.trim(),phone:mode==='dinein'?'':$('fp').value.trim(),zone:mode==='delivery'?ZONES[+$('fz').value][0]:'',addr:mode==='delivery'?$('fa').value.trim():'',table:mode==='dinein'?TABLE:'',mode,when:($('ftime')||{}).value||'asap',pay:$('fpay').value,note:$('fnote').value.trim(),promo:f.disc?promo:'',items:cart.map(l=>({n:l.n,q:l.q,unit:l.unit,opts:l.opts,note:l.note})),sub:f.s,dc:f.dc,disc:f.disc,total:f.total,status:'new',src:mode==='dinein'?'QR table':'Website'};
 S.set('cname',o.name);if(o.phone)S.set('cphone',o.phone);if(o.addr)S.set('caddr',o.addr);
 DB.orders.unshift(o);save('orders');S.set('mine',[no,...S.get('mine',[])].slice(0,10));cart=[];promo=null;saveCart();closeCart();location.hash='#/track/'+no;toast('Order placed 🎉')}

/* ---------- pages ---------- */
function pageHome(){const best=ITEMS.filter(i=>i.best);
 return `<div class="wrap"><section class="hero"><div><span class="eyebrow">MD Square · Chashara · Narayanganj</span><h1>${t('h_title')}</h1><p class="lead">${t('h_lead')}</p><div class="ctas"><a class="btn" href="#/menu">🍔 ${t('order_now')}</a><a class="btn alt" href="#/book">📅 ${t('book_table')}</a></div>
 <div class="facts"><div><b>25K+</b><small>Facebook likes</small></div><div><b>4.4 ★</b><small>3,000+ foodpanda ratings</small></div><div><b>${ITEMS.length}+</b><small>items on the menu</small></div></div></div>
 <div class="plate"><div class="big">🍔</div><div class="tag t1"><small class="mut">Most ordered</small><b>Peri Peri Chicken Meal</b></div><div class="tag t2"><small class="mut">Pickup ready in</small><b>~20 minutes</b></div></div></section>
 <section><div class="strip">${Object.keys(CATS).map(c=>`<a class="catcard" href="#/menu/${encodeURIComponent(c)}"><div>${CATS[c][0]}</div>${esc(c)}</a>`).join('')}</div></section>
 <section><div class="menuhead" style="padding-top:0"><h2>🔥 ${t('best')}</h2><a class="btn sm alt" href="#/menu">${t('seeall')} →</a></div><div class="grid" style="margin-top:14px">${best.map(card).join('')}</div></section>
 <section><h2>${t('why')}</h2><div class="cards3" style="margin-top:16px">
  <div class="feature"><div class="ic">⚡</div><h3>Straight to the kitchen</h3><p>Your order lands on SMAK's kitchen screen the second you tap order. No middleman, no lost messages.</p></div>
  <div class="feature"><div class="ic">💸</div><h3>Same menu, better deals</h3><p>Direct-only promo codes and free delivery days you won't find on delivery apps.</p></div>
  <div class="feature"><div class="ic">📍</div><h3>Live order tracking</h3><p>See when your food is being cooked and when it's ready, right on your phone.</p></div></div></section>
 <section><div class="menuhead" style="padding-top:0"><h2>Deals this week</h2><a class="btn sm alt" href="#/deals">All deals →</a></div><div class="cards3" style="margin-top:14px">${dealCards().slice(0,3).join('')}</div></section>
 <section><div class="split"><div class="panelc"><span class="eyebrow">Birthdays · Office parties · Hangouts</span><h2>Planning something? <em>We'll host it.</em></h2><p class="mut" style="margin:12px 0 18px">Book a table for the gang or get party boxes delivered to your office. Tell us the date and headcount and we'll sort the rest.</p><div class="ctas" style="display:flex;gap:10px;flex-wrap:wrap"><a class="btn" href="#/party">🎉 Plan a party</a><a class="btn alt" href="#/book">📅 Book a table</a></div></div>
 <div class="panelc">${hoursTable()}<p class="mut" style="margin-top:14px;font-size:14px">📍 MD Square, BB Road, Chashara, Narayanganj<br>📞 01735-080701</p><a class="btn sm alt" style="margin-top:14px" href="#/about">Directions →</a></div></div></section>
 ${faqBlock()}</div>`}
function pageMenu(cat){const cats=Object.keys(CATS);
 return `<div class="wrap"><div class="menuhead"><div><span class="eyebrow">${TABLE?'Ordering for table '+esc(TABLE):'Full menu'}</span><h2>What are you craving?</h2></div><input class="search" id="q" placeholder="Search: burger, pasta, brownie…" oninput="searchMenu()"></div>
 <nav class="cats"><div>${cats.map(c=>`<button data-c="${esc(c)}" onclick="jump(this.dataset.c)">${CATS[c][0]} ${esc(c)}</button>`).join('')}</div></nav>
 <div id="menuBody">${menuBody()}</div><p class="mut" style="font-size:12.5px;margin-top:26px">Prices from SMAK's public menu. Add-on prices are samples SMAK can change in the dashboard.</p></div>`}
function menuBody(q){if(q){const r=ITEMS.filter(i=>(i.n+' '+i.c+' '+i.d).toLowerCase().includes(q));return `<div class="sect"><h3>${r.length} results</h3><div class="grid">${r.map(card).join('')||'<p class="mut">Nothing found. Try "chicken".</p>'}</div></div>`}
 return Object.keys(CATS).map(c=>`<div class="sect" id="c-${slug(c)}"><h3>${CATS[c][0]} ${esc(c)}</h3><div class="grid">${ITEMS.filter(i=>i.c===c).map(card).join('')}</div></div>`).join('')}
const slug=s=>s.toLowerCase().replace(/[^a-z0-9]+/g,'-');
function searchMenu(){const q=$('q').value.trim().toLowerCase();$('menuBody').innerHTML=menuBody(q)}
function jump(c){const el=$('c-'+slug(c));if(el)window.scrollTo({top:el.getBoundingClientRect().top+scrollY-130,behavior:'smooth'});document.querySelectorAll('.cats button').forEach(b=>b.classList.toggle('on',b.dataset.c===c))}
function dealCards(){const d=[['SMAK10','10% off your order','Up to ৳100 off, every day, when you order on this website.','#c2410c,#ff7a3d','💸'],['FIRST50','৳50 off orders over ৳500','Perfect for a two-person feast or a gang order.','#7c2d6b,#c2477f','🎉'],['PANDAFREE','Free delivery','Order direct and skip the delivery charge.','#14532d,#2f9e64','🛵']];
 return d.filter(x=>DB.offers[x[0]]).map(([c,h,p,g,e])=>`<div class="deal" style="background:linear-gradient(135deg,${g})"><div><h3>${h}</h3><p>${p}</p></div><div><span class="code">CODE: ${c}</span></div><div class="bg">${e}</div></div>`)}
function pageDeals(){return `<div class="wrap"><section><span class="eyebrow">Direct-only offers</span><h2>Deals you only get <em>here.</em></h2><p class="mut" style="margin:10px 0 18px">Add the code at checkout. Sample offers: SMAK turns them on and off from the dashboard.</p><div class="cards3">${dealCards().join('')||'<p class="mut">No deals running right now.</p>'}</div>
 <div class="panelc" style="margin-top:18px"><h3>🎂 Birthday treat</h3><p class="mut" style="margin-top:6px">Celebrating at SMAK? Book your table with "Birthday" as the occasion and we'll bring a free dessert for the birthday person.</p><a class="btn sm" style="margin-top:12px" href="#/book">Book a birthday table</a></div></section></div>`}
function pageBook(){const d=new Date();const days=[...Array(7)].map((_,k)=>{const x=new Date(d);x.setDate(d.getDate()+k);return x});
 return `<div class="wrap"><section class="split"><div><span class="eyebrow">Reservations</span><h2>Book a table at <em>SMAK.</em></h2><p class="mut" style="margin:12px 0">Pick a day, time and party size. We'll confirm on your phone within minutes.</p><div class="panelc" style="margin-top:14px">${hoursTable()}</div></div>
 <form class="panelc f2" onsubmit="event.preventDefault();bookSubmit('table')"><label>Day</label><div class="pills" id="pday">${days.map((x,k)=>`<button type="button" class="${k===0?'on':''}" data-v="${x.toDateString()}" onclick="pill(this)">${k===0?'Today':k===1?'Tomorrow':x.toLocaleDateString('en-GB',{weekday:'short',day:'numeric'})}</button>`).join('')}</div>
 <label>Time</label><div class="pills" id="ptime">${['1:00 PM','3:00 PM','5:00 PM','7:00 PM','8:00 PM','9:00 PM','10:00 PM'].map((x,k)=>`<button type="button" class="${k===3?'on':''}" data-v="${x}" onclick="pill(this)">${x}</button>`).join('')}</div>
 <label>Guests</label><div class="pills" id="pguests">${['2','3','4','5','6','8','10+'].map((x,k)=>`<button type="button" class="${k===2?'on':''}" data-v="${x}" onclick="pill(this)">${x}</button>`).join('')}</div>
 <label>Occasion</label><select class="f" id="bocc"><option>Just hanging out</option><option>Birthday</option><option>Date night</option><option>Family dinner</option><option>Office / team</option></select>
 <div class="row2"><div><label>Name</label><input class="f" id="bname" required minlength="2"></div><div><label>Phone</label><input class="f" id="bphone" required pattern="01[3-9][0-9]{8}" placeholder="01XXXXXXXXX" inputmode="tel"></div></div>
 <label>Anything we should know?</label><textarea class="f" id="bnote" placeholder="Window seat, high chair, cake…"></textarea>
 <button class="go">Request booking</button></form></section></div>`}
function pill(b){[...b.parentNode.children].forEach(x=>x.classList.toggle('on',x===b))}
const pv=id=>document.querySelector('#'+id+' .on')?.dataset.v;
function pageParty(){return `<div class="wrap"><section><span class="eyebrow">Parties · Office lunches · Events</span><h2>Feeding a crowd? <em>Let SMAK cook.</em></h2><p class="mut" style="margin:12px 0 20px;max-width:640px">Birthday at the restaurant, lunch boxes for your office, or a pizza night for 30 friends. Tell us what you need and we'll send a quote on WhatsApp.</p>
 <div class="cards3"><div class="feature"><div class="ic">🎂</div><h3>Birthday at SMAK</h3><p>Reserved seating, set menus for the group and a free dessert for the birthday person.</p></div><div class="feature"><div class="ic">💼</div><h3>Office lunch boxes</h3><p>Set meals packed and delivered to your office in Narayanganj, with one invoice.</p></div><div class="feature"><div class="ic">🍕</div><h3>Party platters</h3><p>Pizzas, wings, momo and fries for home parties and events, delivered hot.</p></div></div>
 <form class="panelc f2" style="margin-top:18px;max-width:760px" onsubmit="event.preventDefault();bookSubmit('party')"><h3>Get a quote</h3>
 <label>What's the plan?</label><div class="pills" id="ptype">${['Birthday at SMAK','Office lunch','Home party delivery','Other event'].map((x,k)=>`<button type="button" class="${k===0?'on':''}" data-v="${x}" onclick="pill(this)">${x}</button>`).join('')}</div>
 <div class="row2"><div><label>Date</label><input class="f" type="date" id="pdate" required></div><div><label>Number of people</label><input class="f" type="number" min="5" id="ppeople" value="15" required></div></div>
 <div class="row2"><div><label>Budget per person</label><select class="f" id="pbudget"><option>৳300–400</option><option selected>৳400–550</option><option>৳550+</option></select></div><div><label>Phone</label><input class="f" id="pphone" required pattern="01[3-9][0-9]{8}" placeholder="01XXXXXXXXX" inputmode="tel"></div></div>
 <label>Name</label><input class="f" id="pname" required minlength="2"><label>Details</label><textarea class="f" id="pnote" placeholder="Favourite items, time, delivery address…"></textarea><button class="go">Send request</button></form></section></div>`}
function bookSubmit(kind){const b=kind==='table'?{kind,day:pv('pday'),time:pv('ptime'),guests:pv('pguests'),occ:$('bocc').value,name:$('bname').value.trim(),phone:$('bphone').value.trim(),note:$('bnote').value.trim()}:{kind,type:pv('ptype'),day:new Date($('pdate').value).toDateString(),guests:$('ppeople').value,budget:$('pbudget').value,name:$('pname').value.trim(),phone:$('pphone').value.trim(),note:$('pnote').value.trim()};
 b.id='B'+(200+DB.bookings.length+1);b.t=Date.now();b.status='pending';DB.bookings.unshift(b);save('bookings');
 $('app').innerHTML=`<div class="wrap"><div class="trackcard done"><div class="big">${kind==='table'?'📅':'🎉'}</div><h3>Request ${b.id} sent!</h3><p class="mut">${kind==='table'?`${esc(b.guests)} guests · ${esc(b.day)} · ${esc(b.time)}`:`${esc(b.type)} · ${esc(b.guests)} people · ${esc(b.day)}`}<br><br>SMAK's team will confirm on <b>${esc(b.phone)}</b> shortly. In the live version you'd get an SMS or WhatsApp confirmation.</p><a class="btn" style="margin-top:18px" href="#/menu">Browse the menu</a></div></div>`;window.scrollTo(0,0)}
function hoursTable(){const names=['Sunday','Monday','Tuesday','Wednesday','Thursday','Friday','Saturday'];const f=h=>{const H=Math.floor(h),M=h%1?'30':'00';return (H>12?H-12:H)+':'+M+(H>=12?' PM':' AM')};const td=new Date().getDay();
 return `<h3 style="margin-bottom:8px">🕛 ${t('hours')}</h3><table class="hours" style="width:100%">${[6,0,1,2,3,4,5].map(d=>`<tr class="${d===td?'today':''}"><td>${names[d]}</td><td>${f(HRS[d][0])} – ${f(HRS[d][1])}</td></tr>`).join('')}</table>`}
function faqBlock(){const q=[['Do you deliver?','Yes, across Narayanganj city, Fatullah and Siddhirganj. The delivery charge depends on your area and shows at checkout.'],['How long does pickup take?','Most orders are ready in about 20 minutes. You can also choose a pickup time at checkout.'],['Can I pay with bKash?','Yes. Choose bKash at checkout, or pay cash or card at the counter.'],['Can I book for a birthday?','Yes. Book a table and pick "Birthday" as the occasion, or use the Parties page for bigger groups.'],['Is this the same menu as on delivery apps?','Yes, the same food. Ordering here is direct, with website-only deals.']];
 return `<section class="faq"><h2 style="margin-bottom:14px">Questions</h2>${q.map(([a,b])=>`<details><summary>${a}</summary><p>${b}</p></details>`).join('')}</section>`}
function pageAbout(){return `<div class="wrap"><section class="split"><div><span class="eyebrow">About SMAK</span><h2>Made in <em>Narayanganj</em>, for Narayanganj.</h2><p class="mut" style="margin:14px 0">SMAK serves burgers, pizza, pasta, Asian set meals, momo, shakes and desserts from MD Square in Chashara. It's where the city comes to eat, hang out and celebrate.</p>
 <div class="facts"><div><b>25K+</b><small>Facebook likes</small></div><div><b>2,000+</b><small>Facebook check-ins</small></div><div><b>4.4 ★</b><small>3,000+ foodpanda ratings</small></div></div>
 <div class="panelc" style="margin-top:20px">${hoursTable()}<p class="mut" style="margin-top:14px">📍 MD Square, BB Road, Chashara, Narayanganj 1400<br>📞 01735-080701<br>📘 <a href="https://www.facebook.com/smakqsr/" target="_blank" rel="noopener">facebook.com/smakqsr</a></p></div></div>
 <iframe class="map" loading="lazy" referrerpolicy="no-referrer-when-downgrade" src="https://maps.google.com/maps?q=MD%20Square%2C%20Chashara%2C%20Narayanganj&z=17&output=embed" title="Map to SMAK"></iframe></section>${faqBlock()}</div>`}
const STEPS={pickup:['Received','Cooking','Ready for pickup','Picked up'],delivery:['Received','Cooking','On the way','Delivered'],dinein:['Received','Cooking','Serving','Served']};
const SIDX={new:0,cooking:1,ready:2,done:3};
function pageTrack(no){if(!no){const mine=S.get('mine',[]);return `<div class="wrap"><div class="trackcard"><h2>Track your order</h2><form onsubmit="event.preventDefault();location.hash='#/track/'+trk.value.trim().toUpperCase()" style="display:flex;gap:8px;margin-top:14px"><input class="f" id="trk" placeholder="Order number, e.g. S1041"><button class="btn sm">Track</button></form>${mine.length?`<p class="mut" style="margin-top:16px;font-size:13px">Your recent orders: ${mine.map(n=>`<a href="#/track/${n}" style="color:var(--acc2)">#${n}</a>`).join(' · ')}</p>`:''}</div></div>`}
 const o=DB.orders.find(x=>x.no===no);if(!o)return `<div class="wrap"><div class="trackcard"><h3>Order #${esc(no)} not found</h3><p class="mut" style="margin-top:8px">Check the number and try again.</p><a class="btn sm" style="margin-top:14px" href="#/track">Back</a></div></div>`;
 const st=STEPS[o.mode],i=o.status==='cancelled'?-1:SIDX[o.status];
 const eta=o.mode==='delivery'?'35–45 min':o.mode==='dinein'?'15–20 min':'about 20 min';
 return `<div class="wrap"><div class="trackcard"><div class="done" style="padding:6px 0 0"><div class="big">${o.status==='done'?'🎉':o.status==='cancelled'?'❌':i===2?(o.mode==='delivery'?'🛵':'🛎️'):i===1?'🔥':'✅'}</div><h3>Order #${o.no} · ${o.status==='cancelled'?'cancelled':esc(st[i])}</h3><p class="mut">${o.status==='done'?'Enjoy your meal! 💛':o.status==='cancelled'?'Sorry, the restaurant cancelled this order.':`Estimated: <b>${eta}</b> · ${o.mode==='dinein'?'Table '+esc(o.table):o.mode==='delivery'?esc(o.zone):'Pickup at MD Square'}`}</p></div>
 ${o.status!=='cancelled'?`<div class="steps">${st.map((s,k)=>`<div class="${k<=i?'on':''}">${s}</div>`).join('')}</div>`:''}
 <div style="margin-top:18px">${o.items.map(l=>`<div class="line"><div class="t">${l.q} × ${esc(l.n)}${l.opts.length?`<br><small>${esc(l.opts.join(' · '))}</small>`:''}</div><div>${tk(l.unit*l.q)}</div></div>`).join('')}
 ${o.dc?`<div class="srow"><span>Delivery</span><span>${tk(o.dc)}</span></div>`:''}${o.disc?`<div class="srow disc"><span>Promo ${esc(o.promo)}</span><span>−${tk(o.disc)}</span></div>`:''}<div class="srow tot"><span>Total · ${o.pay==='bkash'?'bKash':o.pay==='card'?'Card':'Cash'}</span><span>${tk(o.total)}</span></div></div>
 <p class="note">Demo tip: open <a href="#/admin" style="text-decoration:underline">the staff dashboard</a> in another tab (PIN 1234) and move this order along. This page updates by itself.</p></div></div>`}

/* ---------- chat widget ---------- */
let chatStarted=false,chatState=null;
function toggleChat(){const c=$('chat');c.classList.toggle('on');if(c.classList.contains('on')&&!chatStarted){chatStarted=true;bot(`Hi! Welcome to SMAK 👋\nI can show the menu, take your order, book a table or tell you our hours. What do you need?`,CH())}}
const CH=()=>['🍔 Menu & prices','🛵 Delivery charge','📅 Book a table','🕛 Hours & location','📦 Track order'];
function cm(t,w){const d=document.createElement('div');d.className='cm '+w;d.textContent=t;$('cmsgs').appendChild(d);$('cmsgs').scrollTop=1e9}
function bot(t,ch){setTimeout(()=>{cm(t,'b');$('cchips').innerHTML='';(ch||[]).forEach(x=>{const b=document.createElement('button');b.textContent=x;b.onclick=()=>chatSend(x);$('cchips').appendChild(b)})},420)}
function chatSend(x){x=(x||'').trim();if(!x)return;cm(x,'u');$('cchips').innerHTML='';const l=x.toLowerCase(),has=a=>a.some(w=>l.includes(w));
 if(chatState==='track'){chatState=null;const o=DB.orders.find(o=>o.no===x.toUpperCase().replace('#',''));return o?bot(`Order #${o.no} is ${o.status==='cancelled'?'cancelled':STEPS[o.mode][SIDX[o.status]].toLowerCase()}. Total ${tk(o.total)}.`,['Open tracking page',...CH().slice(0,2)]):bot("I couldn't find that order number. It looks like S1041.",CH())}
 if(has(['open tracking']))return location.hash='#/track',bot('Opened the tracking page 👆',CH());
 if(has(['track','অর্ডার কোথায়','status']))return chatState='track',bot('Sure! What is your order number? (e.g. S1041)');
 if(has(['menu','price','dam','দাম','koto','কত','মেনু','best','popular']))return bot(`Most ordered right now:\n${ITEMS.filter(i=>i.best).map(i=>`• ${i.n} — ${tk(price(i))}`).join('\n')}\n\nBurgers from ${tk(239)}, pizza from ${tk(349)}, shakes from ${tk(179)}.`,['Open full menu','🛵 Delivery charge','Order for pickup']);
 if(has(['open full menu','order','অর্ডার','pickup','nibo']))return location.hash='#/menu',bot('Opened the menu for you 👆 Tap any item to add it. Pickup is usually ready in about 20 minutes.',['🛵 Delivery charge','Any deals?']);
 if(has(['delivery','ডেলিভারি','charge','চার্জ']))return bot(`🛵 Delivery charges:\n${ZONES.map(z=>`• ${z[0]}: ${tk(z[1])}`).join('\n')}\nUsually 35–45 minutes. Use code PANDAFREE for free delivery!`,['Open full menu','Any deals?']);
 if(has(['deal','offer','discount','অফার','code']))return bot(`Website-only codes:\n${dealCards().length?Object.keys(PROMOS).filter(c=>DB.offers[c]).map(c=>`• ${c}: ${PROMOS[c].t}`).join('\n'):'No deals running right now.'}`,['Open full menu']);
 if(has(['book','table','reserve','বুক','টেবিল','birthday','party','পার্টি']))return location.hash=has(['party','পার্টি','office'])?'#/party':'#/book',bot('Opened the booking page 👆 Pick a day, time and number of guests and the team will confirm by phone.',CH());
 if(has(['hour','time','open','close','location','where','address','কোথায়','খোলা','সময়','ঠিকানা']))return bot(`🕛 Sat–Thu 12 PM – 11 PM, Fri 3 PM – 11 PM.\n📍 MD Square, BB Road, Chashara, Narayanganj.\n📞 01735-080701`,['🍔 Menu & prices','📅 Book a table']);
 if(has(['hi','hello','salam','সালাম','assalam','hey']))return bot('Walaikum assalam! How can I help? 😊',CH());
 if(has(['bkash','বিকাশ','pay','card']))return bot('You can pay cash, card at the counter, or bKash. Choose at checkout.',CH());
 bot("I didn't catch that 😅 Pick an option below, or leave a message and a team member will reply soon.",CH())}

/* ---------- admin ---------- */
let adminTab='orders',lastSeen=0,authed=(()=>{try{return sessionStorage.getItem('smak_admin')==='1'}catch(e){return false}})();
function pageAdmin(){if(!authed)return `<div class="wrap"><div class="login"><div class="logo" style="font-size:34px">SMAK<span>.</span></div><p class="mut" style="margin:8px 0 18px">Staff dashboard</p><form onsubmit="event.preventDefault();login()"><input class="f" id="pin" type="password" inputmode="numeric" placeholder="PIN" value="1234" style="text-align:center;font-size:20px;letter-spacing:.3em"><button class="go">Log in</button></form><p class="note">Demo PIN <b>1234</b> is already filled in. Just tap Log in.</p></div></div>`;
 const newN=DB.orders.filter(o=>o.status==='new').length,bk=DB.bookings.filter(b=>b.status==='pending').length;
 const tabs=[['orders','🧾 Live orders',newN],['bookings','📅 Bookings',bk],['menu','🍔 Menu & stock'],['offers','🏷️ Offers'],['customers','👥 Customers'],['insights','📈 Insights'],['qr','🔳 Table QR codes']];
 return `<div class="wrap"><div class="admin"><div class="side">${tabs.map(([k,l,n])=>`<button class="${adminTab===k?'on':''}" onclick="adminTab='${k}';route()">${l}${n?`<i>${n}</i>`:''}</button>`).join('')}<button onclick="logout()">↩ Log out</button></div><div id="adm">${adminBody()}</div></div></div>`}
function login(){if($('pin').value==='1234'){authed=true;try{sessionStorage.setItem('smak_admin','1')}catch(e){}route()}else toast('Wrong PIN')}
function logout(){authed=false;try{sessionStorage.removeItem('smak_admin')}catch(e){}route()}
const today=o=>new Date(o.t).toDateString()===new Date().toDateString();
function adminBody(){
 if(adminTab==='orders'){const td=DB.orders.filter(o=>today(o)&&o.status!=='cancelled');const sales=td.reduce((a,o)=>a+o.total,0);
  const col=(st,ti)=>{const list=DB.orders.filter(o=>o.status===st&&(st!=='done'||today(o)));return `<div class="kcol"><h4><span>${ti}</span><span class="mut">${list.length}</span></h4>${list.map(tkt).join('')||'<p class="mut" style="font-size:13px">No orders</p>'}</div>`};
  return `<div class="stats"><div class="stat"><small>Orders today</small><div>${td.length}</div></div><div class="stat"><small>Sales today</small><div>${tk(sales)}</div></div><div class="stat"><small>Avg. order</small><div>${tk(td.length?sales/td.length:0)}</div></div><div class="stat"><small>App commission saved*</small><div style="color:var(--ok)">${tk(sales*.25)}</div></div></div>
  <div class="kcols">${col('new','🆕 New')}${col('cooking','🔥 Cooking')}${col('ready','✅ Ready')}${col('done','📦 Done today')}</div><p class="mut" style="font-size:12px;margin-top:12px">*What these orders would have cost at a 25% delivery-app commission. Example rate: use SMAK's real one. New orders appear here automatically.</p>`}
 if(adminTab==='bookings'){return `<h2 style="margin-bottom:14px">Bookings & party requests</h2><div class="panelc" style="padding:8px 14px;overflow-x:auto"><table class="tbl"><tr><th>#</th><th>Type</th><th>When</th><th>Guests</th><th>Name</th><th class="hm">Note</th><th>Status</th></tr>${DB.bookings.map(b=>`<tr><td>${b.id}</td><td>${b.kind==='table'?'🍽️ Table':'🎉 '+esc(b.type)}</td><td>${esc(b.day)}${b.time?'<br><small class="mut">'+esc(b.time)+'</small>':''}</td><td>${esc(b.guests)}</td><td>${esc(b.name)}<br><small class="mut">${esc(b.phone)}</small></td><td class="hm"><small>${esc(b.occ||b.budget||'')} ${esc(b.note)}</small></td><td>${b.status==='pending'?`<button class="btn sm" onclick="bset('${b.id}','confirmed')">Confirm</button> <button class="btn sm alt" onclick="bset('${b.id}','declined')">✕</button>`:b.status==='confirmed'?'<span style="color:var(--ok)">✔ Confirmed</span>':'<span class="mut">Declined</span>'}</td></tr>`).join('')||'<tr><td colspan="7" class="mut">No bookings yet. Try the Book a table page.</td></tr>'}</table></div><p class="mut" style="font-size:12.5px;margin-top:10px">In the live version, confirming sends the guest an SMS or WhatsApp automatically.</p>`}
 if(adminTab==='menu'){return `<div class="menuhead" style="padding-top:0"><h2>Menu & stock</h2><input class="search" id="aq" placeholder="Search items" oninput="adminMenuFilter()"></div><p class="mut" style="margin:8px 0 14px;font-size:14px">Change a price or mark an item sold out. The website updates instantly.</p><div class="panelc" style="padding:8px 14px;overflow-x:auto"><table class="tbl" id="amt">${adminMenuRows('')}</table></div>`}
 if(adminTab==='offers'){return `<h2 style="margin-bottom:14px">Offers & promo codes</h2>${Object.entries(PROMOS).map(([c,p])=>`<div class="panelc" style="display:flex;align-items:center;gap:14px;margin-bottom:10px"><div style="flex:1"><b>${c}</b><p class="mut" style="font-size:14px">${p.t}</p></div><small class="mut">${DB.orders.filter(o=>o.promo===c).length} uses</small><button class="sw${DB.offers[c]?' on':''}" onclick="DB.offers['${c}']=!DB.offers['${c}'];save('offers');route()"></button></div>`).join('')}<p class="note">Next step in the live version: send an offer to every past customer on WhatsApp in one tap.</p>`}
 if(adminTab==='customers'){const m={};DB.orders.filter(o=>o.phone).forEach(o=>{const c=m[o.phone]||(m[o.phone]={name:o.name,phone:o.phone,n:0,spent:0,last:0,fav:{}});c.n++;c.spent+=o.total;c.last=Math.max(c.last,o.t);o.items.forEach(l=>c.fav[l.n]=(c.fav[l.n]||0)+l.q)});const list=Object.values(m).sort((a,b)=>b.spent-a.spent);
  return `<div class="menuhead" style="padding-top:0"><h2>Customers</h2><button class="btn sm" onclick="broadcast(${list.length})">📣 Send offer to all (${list.length})</button></div><p class="mut" style="margin:8px 0 14px;font-size:14px">Every direct order builds SMAK's own customer list. Delivery apps never share this.</p><div class="panelc" style="padding:8px 14px;overflow-x:auto"><table class="tbl"><tr><th>Customer</th><th>Orders</th><th>Spent</th><th class="hm">Favourite</th><th class="hm">Last order</th></tr>${list.map(c=>`<tr><td>${esc(c.name)}<br><small class="mut">${esc(c.phone)}</small></td><td>${c.n}${c.n>1?' <span class="badge v">REPEAT</span>':''}</td><td>${tk(c.spent)}</td><td class="hm"><small>${esc(Object.entries(c.fav).sort((a,b)=>b[1]-a[1])[0]?.[0]||'')}</small></td><td class="hm"><small class="mut">${new Date(c.last).toLocaleDateString('en-GB')}</small></td></tr>`).join('')}</table></div>`}
 if(adminTab==='insights'){const days=[...Array(7)].map((_,k)=>{const d=new Date();d.setDate(d.getDate()-6+k);return d});const by=days.map(d=>DB.orders.filter(o=>o.status!=='cancelled'&&new Date(o.t).toDateString()===d.toDateString()).reduce((a,o)=>a+o.total,0));const mx=Math.max(...by,1);
  const items={};DB.orders.forEach(o=>o.items.forEach(l=>items[l.n]=(items[l.n]||0)+l.q));const top=Object.entries(items).sort((a,b)=>b[1]-a[1]).slice(0,6);const tmx=top[0]?.[1]||1;
  const ch={pickup:0,delivery:0,dinein:0};DB.orders.forEach(o=>ch[o.mode]++);const tot=DB.orders.length||1;const wk=by.reduce((a,b)=>a+b,0);
  return `<h2 style="margin-bottom:14px">Insights · last 7 days</h2><div class="stats"><div class="stat"><small>Sales (7 days)</small><div>${tk(wk)}</div></div><div class="stat"><small>Orders</small><div>${DB.orders.length}</div></div><div class="stat"><small>Repeat customers</small><div>${new Set(DB.orders.map(o=>o.phone).filter((p,i,a)=>p&&a.indexOf(p)!==i)).size}</div></div><div class="stat"><small>Commission saved*</small><div style="color:var(--ok)">${tk(wk*.25)}</div></div></div>
  <div class="split" style="margin-top:14px"><div class="panelc"><h3>Daily sales</h3><div class="chart" style="margin-bottom:22px">${by.map((v,k)=>`<div style="height:${Math.max(2,v/mx*100)}%"><i>${v?Math.round(v/1000)+'k':''}</i><span>${days[k].toLocaleDateString('en-GB',{weekday:'short'})}</span></div>`).join('')}</div></div>
  <div class="panelc"><h3 style="margin-bottom:12px">Top items</h3><div class="bars">${top.map(([n,q])=>`<div class="br"><small>${esc(n)}</small><div style="width:${q/tmx*100}%"></div><small class="mut">${q} sold</small></div>`).join('')}</div><h3 style="margin:18px 0 10px">How people order</h3><div class="bars">${[['🏃 Pickup','pickup'],['🛵 Delivery','delivery'],['🍽️ QR table','dinein']].map(([l,k])=>`<div class="br"><small>${l}</small><div style="width:${ch[k]/tot*100}%"></div><small class="mut">${Math.round(ch[k]/tot*100)}%</small></div>`).join('')}</div></div></div><p class="mut" style="font-size:12px;margin-top:10px">Includes sample orders so the demo isn't empty. *At an example 25% commission.</p>`}
 if(adminTab==='qr'){setTimeout(drawQRs,30);return `<h2>Table QR codes</h2><p class="mut" style="margin:8px 0 16px;font-size:14px">Print these and stick one on each table. Guests scan, order from their phone, and the order lands on the kitchen board with the table number. No waiting for a waiter.</p><div class="qrs">${[...Array(12)].map((_,k)=>`<div class="qrc"><div id="qr${k+1}"></div><b>Table ${k+1}</b><small>Scan to order</small></div>`).join('')}</div><p class="mut" style="font-size:12.5px;margin-top:12px">Try it: open <a style="color:var(--acc2)" href="?table=5#/menu">this link</a> to order as table 5.</p>`}
}
function tkt(o){const nx={new:['cooking','Start cooking 🔥'],cooking:['ready',o.mode==='delivery'?'Send out 🛵':'Mark ready ✅'],ready:['done',o.mode==='dinein'?'Served 🍽️':'Completed 👋']}[o.status];
 return `<div class="ticket${o.t>lastSeen&&o.status==='new'?' fresh':''}"><b>#${o.no}</b> · ${o.mode==='pickup'?'🏃 Pickup':o.mode==='delivery'?'🛵 Delivery':'🍽️ Table '+esc(o.table)}<div class="meta">${esc(o.name)}${o.phone?' · '+esc(o.phone):''} · ${ago(o.t)} · via ${esc(o.src||'Website')}${o.addr?'<br>📍 '+esc(o.zone)+': '+esc(o.addr):''}${o.when&&o.when!=='asap'?'<br>⏰ Wanted in '+o.when+' min':''}</div><ul>${o.items.map(l=>`<li>${l.q} × ${esc(l.n)}${l.opts.length?` <small>(${esc(l.opts.join(', '))})</small>`:''}${l.note?` <small>📝 ${esc(l.note)}</small>`:''}</li>`).join('')}</ul>${o.note?`<div class="meta">📝 ${esc(o.note)}</div>`:''}<div class="meta">${tk(o.total)} · ${o.pay==='bkash'?'bKash':o.pay==='card'?'Card':'Cash'}${o.promo?' · '+esc(o.promo):''}</div>${nx?`<div class="acts"><button onclick="oset('${o.no}','${nx[0]}')">${nx[1]}</button>${o.status==='new'?`<button class="alt" onclick="oset('${o.no}','cancelled')">✕</button>`:''}</div>`:''}</div>`}
function ago(t){const m=Math.round((Date.now()-t)/60000);return m<1?'just now':m<60?m+' min ago':Math.round(m/60)+' h ago'}
function oset(no,st){const o=DB.orders.find(x=>x.no===no);if(o){o.status=st;save('orders');route()}}
function bset(id,st){const b=DB.bookings.find(x=>x.id===id);if(b){b.status=st;save('bookings');route();toast(st==='confirmed'?'Confirmed. Guest would get an SMS.':'Declined')}}
function adminMenuRows(q){return `<tr><th>Item</th><th class="hm">Category</th><th>Price</th><th>In stock</th></tr>`+ITEMS.filter(i=>!q||(i.n+i.c).toLowerCase().includes(q)).map(i=>`<tr><td>${esc(i.n)}</td><td class="hm"><small class="mut">${esc(i.c)}</small></td><td><input class="pr" type="number" value="${price(i)}" onchange="setPrice(${i.id},this.value)"></td><td><button class="sw${soldOut(i)?'':' on'}" onclick="toggleStock(${i.id})"></button></td></tr>`).join('')}
function adminMenuFilter(){$('amt').innerHTML=adminMenuRows($('aq').value.trim().toLowerCase())}
function setPrice(id,v){v=Math.max(0,Math.round(+v));(DB.menu[id]=DB.menu[id]||{}).price=v===ITEMS[id].base?undefined:v;save('menu');toast('Price updated on the website')}
function toggleStock(id){const m=DB.menu[id]=DB.menu[id]||{};m.out=!m.out;save('menu');adminMenuFilter();toast(m.out?'Marked sold out':'Back in stock')}
function broadcast(n){$('mbox').innerHTML=`<div class="mbody"><h3>📣 WhatsApp offer to ${n} customers</h3><p class="mut" style="margin:8px 0 12px;font-size:14px">Preview of the message each customer would get:</p><div class="cm b" style="max-width:100%">Hi {name}! 👋 SMAK misses you 😄\nThis weekend only: 10% off your next order with code SMAK10.\nOrder here: {SMAK order link}</div><p class="note">In the live version this sends through the WhatsApp Business API. Not sent in the demo.</p><button class="go" onclick="closeModal();toast('Demo: nothing was sent')">Send (demo)</button></div>`;$('modal').classList.add('on')}
function drawQRs(){if(typeof QRCode==='undefined')return;const base=location.origin+location.pathname;for(let k=1;k<=12;k++){const el=$('qr'+k);if(el&&!el.childNodes.length)new QRCode(el,{text:base+'?table='+k+'#/menu',width:120,height:120})}}

/* ---------- sample data so the dashboard isn't empty ---------- */
function seed(){if(S.get('seeded',false))return;const names=[['Tanvir','01711234501'],['Nabila','01819234502'],['Rafi','01611234503'],['Mithila','01911234504'],['Arif','01711234505'],['Sadia','01821234506'],['Tanvir','01711234501'],['Nabila','01819234502']];const picks=['Peri Peri Chicken Meal','Thai Fried Chicken Meal','BBQ Chicken Baked Pasta','Double Beef','Mixed Hakka Noodles','Fudge Brownie','Oreo Dream','Beef Pepperoni','Naga Wings','Mango Bubble Tea'];
 let n=1001;for(let d=6;d>=0;d--){const cnt=d===0?3:4+((d*3)%4);for(let k=0;k<cnt;k++){const [nm,ph]=names[(d*cnt+k)%names.length];const it=[0,1].map(j=>ITEMS.find(i=>i.n===picks[(d+k*3+j*5)%picks.length])).filter(Boolean);const items=it.map((i,j)=>({n:i.n,q:1+((k+j)%2),unit:i.base,opts:[],note:''}));const s=items.reduce((a,l)=>a+l.unit*l.q,0);const m=['pickup','delivery','dinein','pickup'][(d+k)%4];const dc=m==='delivery'?50:0;
  const t0=new Date();t0.setDate(t0.getDate()-d);t0.setHours(13+((k*3+d)%9),(k*17)%60);const tt=d===0?Date.now()-(k+1)*7*60000:t0.getTime();
  DB.orders.push({no:'S'+n++,t:tt,name:nm,phone:m==='dinein'?'':ph,zone:m==='delivery'?'Chashara / Balur Math':'',addr:m==='delivery'?'Sample address':'',table:m==='dinein'?String(1+k%12):'',mode:m,when:'asap',pay:k%3?'cod':'bkash',note:'',promo:'',items,sub:s,dc,disc:0,total:s+dc,status:d===0?['new','cooking','ready'][k%3]:'done',src:m==='dinein'?'QR table':['Website','Messenger','WhatsApp'][k%3]})}}
 DB.orders.sort((a,b)=>b.t-a.t);save('orders');DB.bookings=[{id:'B201',kind:'table',day:new Date().toDateString(),time:'8:00 PM',guests:'6',occ:'Birthday',name:'Sadia',phone:'01821234506',note:'Cake at 8:30',status:'pending',t:Date.now()},{id:'B202',kind:'party',type:'Office lunch',day:new Date(Date.now()+3*864e5).toDateString(),guests:'25',budget:'৳400–550',name:'Arif',phone:'01711234505',note:'Deliver to Fatullah, 1 PM',status:'pending',t:Date.now()}];save('bookings');S.set('seeded',true)}

/* ---------- router ---------- */
function route(soft){const h=location.hash||'#/';const [,p,arg]=h.split('/');let html;const y=scrollY;
 document.querySelectorAll('.links a').forEach(a=>a.classList.toggle('on',a.getAttribute('href')==='#/'+(p||'')));document.body.classList.remove('nav-open');
 const isAdmin=p==='admin';$('ftr').style.display=isAdmin?'none':'';$('chatfab').style.display=isAdmin?'none':'';if(isAdmin)$('chat').classList.remove('on');
 if(!p)html=pageHome();else if(p==='menu')html=pageMenu(arg&&decodeURIComponent(arg));else if(p==='deals')html=pageDeals();else if(p==='book')html=pageBook();else if(p==='party')html=pageParty();else if(p==='about')html=pageAbout();else if(p==='track')html=pageTrack(arg);else if(isAdmin)html=pageAdmin();else html=pageHome();
 if(soft&&p==='menu'&&$('menuBody')){const q=($('q')||{}).value;$('menuBody').innerHTML=menuBody(q&&q.trim().toLowerCase());badge();return}
 $('app').innerHTML=html;badge();
 if(soft)window.scrollTo(0,y);else{window.scrollTo(0,0);if(p==='menu'&&arg)setTimeout(()=>jump(decodeURIComponent(arg)),60)}
 if(isAdmin&&authed&&adminTab==='orders')lastSeen=Math.max(lastSeen,...DB.orders.map(o=>o.t))}
window.addEventListener('hashchange',()=>route());
window.addEventListener('storage',e=>{if(!e.key||!e.key.startsWith('smak2_'))return;DB.orders=S.get('orders',[]);DB.bookings=S.get('bookings',[]);DB.menu=S.get('menu',{});DB.offers=S.get('offers',DB.offers);const h=location.hash;
 if(h.startsWith('#/admin')&&authed&&(adminTab==='orders'||adminTab==='bookings')){$('adm').innerHTML=adminBody();if(e.key==='smak2_orders')toast('🔔 New order activity')}
 else if(h.startsWith('#/track/'))route(true);else if(e.key==='smak2_menu')route(true)});
if(TABLE){$('tableBar').hidden=false;$('tableBar').textContent='🍽️ You are ordering for table '+TABLE+'. Your food comes straight to your table.'}
seed();applyLang();hoursTag();setInterval(hoursTag,60000);route();
setInterval(()=>{if(location.hash.startsWith('#/admin')&&authed&&adminTab==='orders'){const y=scrollY;$('adm').innerHTML=adminBody();window.scrollTo(0,y)}},30000);
