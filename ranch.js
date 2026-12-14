'use strict';
const $=s=>document.querySelector(s), $$=s=>Array.from(document.querySelectorAll(s));
const paths={
 star:'M12 2l3 6.4 7 1-5 5 1.2 7L12 18l-6.2 3.4 1.2-7-5-5 7-1z',
 bookmark:'M5 3h14v18l-7-4.7L5 21z',bag:'M4 7h16l1 14H3zM8 9V6a4 4 0 1 1 8 0v3',search:'M17 17l5 5M19 10.5A8.5 8.5 0 1 1 2 10.5a8.5 8.5 0 1 1 17 0',
 tune:'M3 6h4m4 0h10M3 18h10m4 0h4M7 6a2 2 0 1 1 4 0 2 2 0 1 1-4 0M13 18a2 2 0 1 1 4 0 2 2 0 1 1-4 0',
 down:'M5 9l7 7 7-7',grid:'M3 3h7v7H3zM14 3h7v7h-7zM3 14h7v7H3zM14 14h7v7h-7z',list:'M3 5h1m4 0h13M3 12h1m4 0h13M3 19h1m4 0h13',
 all:'M3 3h7v7H3zM14 3h7v7h-7zM3 14h7v7H3zM14 14h7v7h-7z',bed:'M2 19V5m0 9h20v5M5 14V9h4v5m3 0V8h7q3 0 3 3v3',
 hanger:'M9.5 6a2.5 2.5 0 1 1 3.5 2.3q-1 .4-1 2v1L2 17q-1.4 2 1 2h18q2.4 0 1-2l-10-5.7',
 bath:'M2 11h20M3 11q0 8 5 8h8q5 0 5-8M5 11V5q0-4 4-2l1 1M8 6l4-4M7 19l-1 2m11-2 1 2',
 wine:'M7 2h10l1 7a6 6 0 0 1-12 0zM6 8h12m-6 7v7m-4 0h8',door:'M3 21h18m-16 0V3h14v18M15 12v1',
 pen:'M3 20l1-5L17 2l5 5L9 20l-6 1v-1m11-15 5 5M12 21h10',
 sun:'M12 2v2m0 16v2M2 12h2m16 0h2M5 5l1.5 1.5m11 11L19 19M5 19l1.5-1.5m11-11L19 5M17 12a5 5 0 1 1-10 0 5 5 0 1 1 10 0',
 game:'M5 3h14q2 0 2 2v14q0 2-2 2H5q-2 0-2-2V5q0-2 2-2zM7 7.3h.5m9 0h.5m-5 4.7h.5m-5.5 5h.5m9 0h.5',
 arrow:'M4 12h16m-6-6 6 6-6 6',out:'M5 19 19 5M6 5h13v13',plus:'M5 12h14M12 5v14',minus:'M5 12h14',close:'M5 5l14 14M5 19 19 5',
 check:'M4 12l5 5L20 6',back:'M20 12H4m6-6-6 6 6 6',
 tag:'M3 3h9l10 10-9 9L3 12zM9 8a1 1 0 1 1-2 0 1 1 0 1 1 2 0',
 external:'M14 3h7v7m0-7L11 13M9 5H4q-1 0-1 1v14q0 1 1 1h14q1 0 1-1v-5',
 download:'M12 3v12m-5-5 5 5 5-5M4 16v5h16v-5'
};
const ic=k=>`<svg viewBox="0 0 24 24" aria-hidden="true" fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="1.65"><path d="${paths[k]}"/></svg>`;
const esc=v=>String(v).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const money=n=>n.toLocaleString('en-US',{style:'currency',currency:'USD'});
const names=xs=>[...new Set(xs)].sort((a,b)=>a.localeCompare(b));
const byId=Object.fromEntries(stock.map(x=>[x.id,x]));
const roomIcons={'All supplies':'all','Bedroom':'bed','Closet':'hanger','Bath':'bath','Bar & table':'wine','Entry & porch':'door','Welcome desk':'pen','Pool & river':'sun','Games & lawn':'game'};
const methods={Laser:'Laser engraving',Embroidery:'Embroidery','UV DTF':'UV DTF',Stamp:'Stamping',Patch:'Seal patch',Supplier:'Supplier branded',Stencil:'Stencil'};
const uniq=(xs,key)=>names(xs.map(x=>x[key]));
const groups=uniq(stock,'group'),suppliers=uniq(stock,'seller'), alternatives=x=>stock.filter(y=>y.group===x.group);
const empty=()=>({room:'All supplies',group:'',seller:'',method:'',pick:false,tx:false,single:false,under:false});
const checks={pick:'Ranch picks',tx:'Texas connection',single:'Buy just one',under:'Under $25 each'};
const $d=$('#drawer'), storageKey='plr:supply-room:2', moneyAt=x=>x.price/x.pack, minimum=x=>x.min*x.pack;
let page='catalog',view='grid',filter=empty(),saved=new Set(),order={},budget=0,activeKit=null,timer,canSave=true;
function count(val){return Math.max(1,Math.min(9999,Math.ceil(Number(val)||1)))}
function restore(){
 try{
 const data=JSON.parse(localStorage.getItem(storageKey)||'{}');
 saved=new Set((data.saved||[]).filter(id=>byId[id]));
 for(let [id,n] of Object.entries(data.order||{}))if(byId[id])order[id]=count(n);
 if(data.view==='list')view='list';
 budget=Math.max(0,Number(data.budget)||0);
 }catch{canSave=false}
}
function persist(){try{localStorage.setItem(storageKey,JSON.stringify({saved:[...saved],order,view,budget}))}catch{canSave=false}}
function toast(s){const b=$('#toast');b.textContent=s;b.classList.add('show');clearTimeout(timer);timer=setTimeout(()=>b.classList.remove('show'),2600)}
function quote(x,want){
 const packs=Math.max(x.min,Math.ceil(count(want)/x.pack)),qty=packs*x.pack;
 let rate=x.price;
 for(const [at,price] of x.tiers||[])if(packs>=at&&(!x.lots||packs%x.lots===0))rate=price;
 return {packs,qty,rate,total:Math.round(rate*100*packs)/100};
}
const sum=o=>Object.entries(o).reduce((n,[id,qty])=>n+quote(byId[id],qty).total,0);
function price(x){return `<div class="price"><b>${money(moneyAt(x))}</b> / ${x.unit||'unit'} <small>Min. ${minimum(x)}</small></div>`}
function image(x,cls='',lazy=true){
 const style=x.cover?'cover':x.contain?'contain':'';
 return `<button type="button" class="photo ${style} ${cls}" data-open="${x.id}" aria-label="View ${esc(x.name)}"><img ${lazy?'loading="lazy"':''} src="${esc(x.image)}" alt="${esc(x.name)}"></button>`
}
function saveBtn(x){return `<button class="save" aria-label="${saved.has(x.id)?'Unsave':'Save'} ${esc(x.name)}" aria-pressed="${saved.has(x.id)}" data-save="${x.id}">${ic('bookmark')}</button>`}
const shop=(x,label='Shop')=>`<a class="link" href="${esc(x.url)}" target="_blank" rel="noopener noreferrer" aria-label="${label} at ${esc(x.seller)}">${label} ${ic('out')}</a>`;
function addSmall(x){return `<button class="plus ${order[x.id]?'in':''}" data-add="${x.id}" title="${order[x.id]?'View order list':'Add minimum to order list'}" aria-label="${order[x.id]?'View order list':'Add '+esc(x.name)+' to order list'}">${ic(order[x.id]?'check':'plus')}</button>`}
function card(x,i){
 const n=alternatives(x).length;
 return `<article class="card" data-card="${x.id}">${image(x,'',i>5)}
 ${x.pick&&i<3?'<span class="pill">'+ic('star')+' Ranch pick</span>':''}${saveBtn(x)}
 <div class="body"><div><div class="tiny">${esc(x.group)}${x.tx?'<span class="tex">· Texas</span>':''}</div>
 <h3><button data-open="${x.id}">${esc(x.name)}</button></h3><div class="seller">${esc(x.seller)}</div></div>
 ${price(x)}
 <div class="meta">${ic('tag')} ${methods[x.method]}${x.pack>1?'<span>'+money(x.price)+' / '+x.pack+'</span>':x.pick&&i>=3?'<span>★ Ranch pick</span>':''}</div>
 <div class="buy"><button data-open="${x.id}">${n>1?'Compare '+n:'Details'} ${ic('arrow')}</button><div class="row">${shop(x)}${addSmall(x)}</div></div></div></article>`;
}
function header(){
 $('#bag').innerHTML=ic('bag')+'<span class="t">Order list</span><span class="count">'+Object.keys(order).length+'</span>';
 $('#bag').setAttribute('aria-label','Order list, '+Object.keys(order).length+' products');
 $('#saved').innerHTML=ic('bookmark')+'<span class="t">Saved</span>'+(saved.size?'<span class="count">'+saved.size+'</span>':'');
 $('#saved').setAttribute('aria-label','Saved, '+saved.size+' products');
 $$('[data-page]').forEach(b=>b.dataset.page===page?b.setAttribute('aria-current','page'):b.removeAttribute('aria-current'));
 $$('[data-view]').forEach(b=>{const on=b.dataset.view===view;b.classList.toggle('on',on);b.setAttribute('aria-pressed',on)});
}
function checklist(f){return Object.entries(checks).map(([key,str])=>`<label class="check"><input type="checkbox" name="${key}" ${f[key]?'checked':''}>${str}</label>`).join('')}
function side(){
 let visible=page==='saved'?stock.filter(x=>saved.has(x.id)):stock;
 let pos=$('#side').scrollLeft;
 $('#side').innerHTML='<div class="label sidebar">Browse by area</div>'+Object.entries(roomIcons).map(([r,icon])=>{
 const n=visible.filter(x=>r==='All supplies'||x.room===r).length;
 return `<button class="sidebtn ${filter.room===r?'on':''}" data-room="${esc(r)}" aria-pressed="${filter.room===r}">${ic(icon)}${esc(r)}<span>${n}</span></button>`
 }).join('')+`<div class="sidebar"><hr><div class="label">Quick filters</div>${checklist(filter)}<hr><div class="sidefoot"><button class="samplebtn" data-do="kitStart">Try six products<span>${money(sum(plans[0].lines))} ${ic("arrow")}</span></button>Listings checked<br><b>Dec 13, 2026</b><button data-do="notes">Sourcing notes ${ic('arrow')}</button></div></div>`;
 $('#side').scrollLeft=pos;
}
const norm=s=>s.toLowerCase().replace(/[^a-z0-9]+/g,' ');
const match=(x,f,term)=> (page!=='saved'||saved.has(x.id))&&(f.room==='All supplies'||x.room===f.room)&&(!f.group||x.group===f.group)&&(!f.method||x.method===f.method)&&(!f.seller||x.seller===f.seller)&&(!f.tx||x.tx)&&(!f.single||minimum(x)===1)&&(!f.pick||x.pick)&&(!f.under||moneyAt(x)<25)&&norm(term).split(' ').every(w=>norm([x.name,x.group,x.room,x.seller,x.spec,methods[x.method],x.tx?'Texas':'',x.alias||'',x.mark,x.note].join(' ')).includes(w));
function render(){
 header();const browse=page==='catalog'||page==='saved';
 $('#browse').hidden=!browse;$('#extra').hidden=browse;
 $('h1').textContent=({catalog:'The Supply Room',saved:'Saved supplies',kits:'Guest kits',suppliers:'Suppliers'})[page];
 $('#summary').innerHTML=page==='kits'?'<span>4 bedrooms</span><span>9 beds</span><span>15 guests</span>':page==='saved'?'<span>'+saved.size+' saved on this device</span>':`<span><b>${groups.length}</b> items</span><span><b>${stock.length}</b> options</span><span><b>${suppliers.length}</b> suppliers</span>`;
 if(!browse){if(page==='kits')kitsPage();else directory();return}
 side();results();
}
function results(){
 const q=$('#q').value.trim(),f=filter,sort=$('#sort').value;
 let xs=stock.filter(x=>match(x,f,q));
 const sorts={lo:(a,b)=>moneyAt(a)-moneyAt(b),hi:(a,b)=>moneyAt(b)-moneyAt(a),low:(a,b)=>quote(a,1).total-quote(b,1).total,az:(a,b)=>a.name.localeCompare(b.name)};
 if(sorts[sort])xs.sort(sorts[sort]);
 const keys=Object.keys(f).filter(k=>k!=='room'&&f[k]);
 $('#filters').innerHTML=ic('tune')+'Filters'+(keys.length?' ('+keys.length+')':'');
 $('#filters').classList.toggle('filtered',!!keys.length);
 $('#active').innerHTML=keys.map(k=>`<button class="chip" data-unset="${k}">${esc(checks[k]||(k==='method'?methods[f[k]]:f[k]))} ${ic('close')}</button>`).join('')+(keys.length||q?'<button class="link" data-do="reset">Clear all</button>':'');
 const title=f.seller||f.group||(q?'Search results':f.room==='All supplies'&&page==='saved'?'Your shortlist':f.room);
 const none=page==='saved'&&!saved.size;
 $('#results').innerHTML=`<div class="ct"><div><h2>${esc(title)}</h2><small aria-live="polite">${xs.length} option${xs.length===1?'':'s'}</small></div>${page==='saved'&&xs.length?'<button class="link" data-do="exportSaved">Export CSV '+ic('download')+'</button>':'<button class="link" data-do="items">Item index '+ic('down')+'</button>'}</div>`+
 (xs.length?`<div class="${view}">${xs.map(card).join('')}</div>`:`<div class="empty"><h2>${none?'Save a favorite':'No matching supplies'}</h2><p>${none?'Use the bookmark on a product to keep it here.':'Try another search or clear your filters.'}</p><button class="line" data-do="${none?'catalog':'reset'}">${none?'Browse catalog':'Clear filters'}</button></div>`);
}
function reset(){filter=empty();$('#q').value='';$('#sort').value='';$('#side').scrollLeft=0}
function go(next){dismiss();page=next;reset();render();window.scrollTo(0,0)}
function shell(title,body,foot='',back=''){
 $d.innerHTML=`<div class="dtop">${back?'<button aria-label="Back" data-back="'+back+'">'+ic('back')+'</button>':''}<h2 id="dtitle">${esc(title)}</h2><button aria-label="Close" class="close" data-do="close">${ic('close')}</button></div><div class="inside">${body}</div>`+(foot?`<div class="dfoot">${foot}</div>`:'');
 if(!$d.open)$d.showModal();
 $d.querySelector('.close').focus({preventScroll:true});
}
function dismiss(){if($d.open)$d.close()}
const select=(key,label,values,all)=>`<label class="control">${label}<select name="${key}"><option value="">${all}</option>${values.map(v=>`<option value="${esc(v)}" ${filter[key]===v?'selected':''}>${esc(key==='method'?methods[v]:v)}</option>`).join('')}</select></label>`;
function filters(){
 shell('Filters',`<form id="filterform">${select('room','Area',Object.keys(roomIcons).slice(1),'All supplies')}${select('group','Item',groups,'All items')}${select('method','Branding',Object.keys(methods),'Any method')}${select('seller','Supplier',suppliers,'All suppliers')}<hr>${checklist(filter)}<hr><p class="fine">Texas includes local makers and Texas suppliers. Supplier branding uses your artwork. Other methods are suggestions for in-house finishing.</p></form>`,'<button class="line" data-do="reset">Clear all</button><button class="solid" data-do="apply" id="apply">Show options</button>');
 updateFilters();
}
function selected(){
 let f=empty(),form=new FormData($('#filterform'));
 for(const k in f)if(form.has(k)&&form.get(k))f[k]=checks[k]?true:form.get(k);
 return f
}
function updateFilters(){const f=selected(),n=stock.filter(x=>match(x,f,$('#q').value)).length;$('#apply').textContent='Show '+n+' option'+(n===1?'':'s')}
function items(){shell('Item index',Object.keys(roomIcons).slice(1).map(room=>`<div class="label">${esc(room)}</div><div class="tags">${uniq(stock.filter(x=>x.room===room),'group').map(g=>`<button class="line" data-group="${esc(g)}">${esc(g)}</button>`).join('')}</div>`).join(''))}
function steps(id,n,max=9999){
 return `<div class="step"><button data-step="-1" data-id="${id}" aria-label="Decrease quantity" ${n<=1?'disabled':''}>${ic('minus')}</button><input aria-label="Requested quantity" type="number" value="${n}" min="1" max="${max}" inputmode="numeric" data-qty="${id}"><button data-step="1" data-id="${id}" aria-label="Increase quantity" ${n>=max?'disabled':''}>${ic('plus')}</button></div>`;
}
function explain(x,n){
 const q=quote(x,n);
 return `${x.pack>1?q.packs+' × '+x.pack+'-pack at '+money(q.rate):q.qty+' × '+money(q.rate)}${q.qty>n?' · '+(q.qty-n)+' extra':''}`;
}
function mini(x,n,mode){
 let q=quote(x,n),ord=mode==='order';
 return `<div class="mini" data-mini="${x.id}">${image(x)}
 <div><h3><button data-open="${x.id}">${esc(x.name)}</button></h3>
 <div class="seller">${esc(x.seller)} · Min. ${minimum(x)}</div>
 ${ord?`<div class="quantity">${steps(x.id,n)}<b>${money(q.total)}</b></div>`:''}
 <div class="fine">${explain(x,n)}</div>
 <div class="row">${!ord?'<b>'+money(q.total)+'</b>':''}${shop(x,'Shop')}${ord?'<button class="remove" aria-label="Remove '+esc(x.name)+'" data-remove="'+x.id+'">'+ic('close')+'</button>':`<button class="link" data-open="${x.id}">View ${ic('arrow')}</button>`}</div>
 </div></div>`;
}
let detailId, requested, returnTo='';
function detail(x,n,from=''){
 detailId=x.id;requested=count(n??order[x.id]??minimum(x));returnTo=from;
 const opts=alternatives(x).filter(y=>x!==y);
 shell(x.group,`<div class="detailPic">${image(x,'',false)}</div>
 <div class="tiny">${esc(x.seller)}${x.tx?' · Texas':''}</div><div class="row"><h3>${esc(x.name)}</h3>${saveBtn(x)}</div>
 <p>${esc(x.spec)}</p>${price(x)}
 <div class="summarybox"><div class="row"><b>Quantity needed</b>${steps('detail',requested)}</div>
 <div class="tags"><button class="link" data-count="${minimum(x)}">Minimum</button> · <button class="link" data-count="${x.want}">Ranch quantity (${x.want})</button></div>
 <div class="row"><span id="calc"></span><strong id="subtotal"></strong></div>${opts.length?'<button class="link comparejump" data-do="jump">Compare '+opts.length+' alternative'+(opts.length>1?'s':'')+' '+ic('down')+'</button>':''}</div>
 <p>${esc(x.note)}</p>
 <div class="label">${methods[x.method]} · ranch seal</div><p>${esc(x.mark)}</p>
 <div class="label">Order details</div><p>${esc(x.evidence)}</p>${x.sample?'<p>Photo shows a supplier example. Order the blank or submit ranch artwork as specified above.</p>':''}
 <p class="fine">Checked Dec 13, 2026. Estimates exclude freight, tax and in-house finishing.</p>
 ${opts.length?'<hr><h3>Alternatives for <span id="needed"></span></h3><div id="alts"></div>':''}`,`<a href="${esc(x.url)}" class="line" target="_blank" rel="noopener noreferrer">Shop supplier ${ic('out')}</a><button class="solid" data-do="addDetail">${ic('bag')} ${order[x.id]?'Update list':'Add to list'}</button>`,from);
 calc();
}
function calc(){
 const x=byId[detailId],q=quote(x,requested);
 $('#calc').textContent=explain(x,requested);
 $('#subtotal').textContent=money(q.total);
 if($('#alts')){
 $('#needed').textContent=requested;
 $('#alts').innerHTML=alternatives(x).filter(y=>x!==y).map(y=>mini(y,requested,'alt')).join('');
 }
}

const plans=[
 ['Try these first','Sample order','27','Before stocking the whole house, engrave one hanger, wash the throw and try the pen on the guest book. The sample packs will fill one closet and furnish one coffee table.',{c0:1,c8:1,t10:1,d0:1,t4:1,c5:1}],
 ['Coffee on the porch','Morning · Two guests','thumb/large-028e672c-af35-417f-b659-72f95de2054d','Two Texas mugs, a wooden tray and four leather coasters. Press the seal into the leather. Set the extra coasters on the porch tables.',{t10:2,t4:2,r4:1}],
 ['Down to the Guadalupe','Afternoon · Four bedrooms','river-days','Hang a tote in each room with a roll-top bag for damp things. Choose No Logo on the river bags. Fold a bandana over the strap for each guest to keep.',{v1:4,o8:4,o3:15}],
 ['Last light on the green','Putting green · Four players','IMG_9774-Large','Give each player a brass marker. Engrave the seal on one side and a different number on each reverse. Leave a green towel on the putter rack.',{o12:4,o11:2}],
 ['After the hayride','Porch · One entrance','hayride-Edit-scaled-1','Place the boot jack next to the copper-finish tray. Hang the shoehorn nearby for the next morning. Stamp the loose leather piece before assembly.',{c5:1,e2:1,c3:1}],
 ['A note from Boerne','Welcome desk · Four rooms','large-aafabfcc-8012-4bcc-9e81-2e05a382dee0','Set a brass pen and a postcard in each room. Print the gate, the pool and the river on different cards, all with the same small seal. Leave postage beside them.',{d0:4,d6:4,d4:4}],
 ['A cool night at the ranch','Evening · Four rooms','thumb/large-c1a0b454-4bd7-4c04-9d5b-75e84778663d','Fold a charcoal cotton throw over a chair in each bedroom with the embroidered corner showing. Place a carafe and a leather tray for rings and watches by the bed.',{c8:4,b10:4,x0:4}],
 ['One more hand','Game room · Two tables','large-71de652e-928f-42c4-8817-d9865481b941','Commission two decks with different-color backs and engrave the lid of a hardwood domino box. Keep both games near the pool table.',{g0:2,g3:1}],
 ['Rain at the gate','Entry · Four loaners','large-9551d6d4-47fa-4bf8-8614-295e39386c9c','Four wooden crooks fit the four upright slots. Add a small number beside the seal on each handle so a missing umbrella is easy to spot at turnover.',{e4:1,e7:4}]
].map(([title,where,pic,copy,lines])=>({title,where,pic,copy,lines}));
function kitsPage(){
 $('#extra').innerHTML=`<div class="row"><h2>Outfit a guest stay</h2><button class="link" data-do="notes">How pricing works ${ic('arrow')}</button></div><div class="kits">${plans.map((k,i)=>`<article class="kit"><button class="photo" data-kit="${i}" aria-label="See ${esc(k.title)}"><img loading="lazy" src="https://pocolocoranch.com/assets/img/${k.pic.startsWith('thumb/')?'':'large/'}${k.pic}.webp" alt=""></button><div class="body"><div class="tiny">${esc(k.where)}</div><h3>${esc(k.title)}</h3><p class="muted">${esc(k.copy)}</p><div class="row"><strong class="strong">${money(sum(k.lines))}</strong><button class="link" data-kit="${i}">View ${Object.keys(k.lines).length} products ${ic('arrow')}</button></div></div></article>`).join('')}</div>`;
}
function openKit(i){
 activeKit=i;const k=plans[i];
 shell(k.title,`<p>${esc(k.copy)}</p>${Object.entries(k.lines).map(([id,n])=>mini(byId[id],n,'kit')).join('')}<div class="summarybox">Full packs and minimums included. Tax, shipping, in-house finishing and unlisted supplies are extra. Adding a kit increases any existing quantities.</div>`,`<div class="row">Kit subtotal <strong class="strong">${money(sum(k.lines))}</strong></div><button class="solid" data-do="addKit">${ic('bag')} Add kit to list</button>`);
}
function directory(){
 const dealers=suppliers.map(s=>({name:s,xs:stock.filter(x=>x.seller===s)}));
 $('#extra').innerHTML=`<div class="row"><h2>Shop by supplier</h2><label class="check"><input type="checkbox" id="txseller">Texas connection</label></div><p class="muted">Select a supplier to compare its products, or open a listing directly. Texas includes makers and suppliers.</p><div class="directory">${dealers.map(d=>`<article data-tx="${d.xs.some(x=>x.tx)}"><h3><button data-seller="${esc(d.name)}">${esc(d.name)} ${ic('arrow')}</button></h3>${d.xs.some(x=>x.tx)?'<div class="tiny">Texas connection</div>':''}${d.xs.map(x=>`<div><a href="${esc(x.url)}" target="_blank" rel="noopener noreferrer">${esc(x.name)} · ${money(moneyAt(x))} ${ic('out')}</a></div>`).join('')}</article>`).join('')}</div>`;
}
function notes(){shell('Sourcing notes',`<h3>One house, 15 guests</h3>
 <p>Suggested quantities use <a href="https://pocolocoranch.com/" target="_blank" rel="noopener">Poco Loco’s</a> four bedrooms, nine beds and four full bathrooms. You can change them on any product or in the order list.</p>
 <div class="label">Why these choices</div><p>A ranch pick is the first choice for an item. We favored pieces guests touch, plain surfaces that accept the seal, and practical replacements. Texas marks a supplier in the state or an item made here.</p>
 <p>One inspiration was the <a href="https://www.forbestravelguide.com/hotels/the-alps-switzerland/badrutts-palace-hotel" target="_blank" rel="noopener">covered hot-water bottle at Badrutt’s Palace</a>. The ranch version is a cotton throw with a stitched corner seal, folded where guests settle in for the night.</p>
 <div class="label">Prices and minimums</div><p>Supplier listings reviewed December 13, 2026. Prices are in US dollars. The catalog shows the per-piece equivalent at the smallest order. The list uses full pack prices and rounds up to whole packs. A set sold together, such as a shower trio, counts as one set.</p>
 <p>Selected quantity discounts are included. Recheck the listing for other breaks, availability, proof charges, tax and freight. Kits include only the items shown in their lists.</p>
 <div class="label">Using the ranch seal</div><p>Some supplier photos show sample artwork. Submit the ranch seal in its place. Photos are from the seller, manufacturer or another retailer of the same model. Check the finish and variant before ordering. Branding methods are recommendations. Test a sample through a cleaning cycle first.</p>
 <div class="label">Your list</div><p>Saved items and orders stay in this browser. Export the list for a portable copy. Purchases take place separately on each supplier’s site.</p>`,'<a class="line" href="photos.html" target="_blank">Photo index ↗</a><button class="solid" data-do="close">Done</button>')}
function change(){
 persist();header();
 $$('.card').forEach(c=>{const x=byId[c.dataset.card];c.querySelector('.plus').outerHTML=addSmall(x)});
}
function addProduct(id,n){
 order[id]=count(n);change();dismiss();
 toast('On your list · '+byId[id].name+' · '+money(quote(byId[id],order[id]).total));
}
function openOrder(scroll=0){
 const xs=stock.filter(x=>order[x.id]),total=sum(order);
 const summary=xs.length?`<div class="row"><b>${xs.length} products · ${uniq(xs,'seller').length} suppliers</b><button class="link" data-do="clear">Clear list</button></div>
 <div class="summarybox"><label class="row">Merchandise budget ($)<input type="number" step=".01" value="${budget||''}" placeholder="Optional" id="budget" min="0" inputmode="decimal"></label><div id="balance"></div></div>
 <div class="fine">Enter the number you need. Each line rounds up to the supplier’s pack size and minimum. Shop links open the listing.</div>
 ${uniq(xs,'seller').map(s=>{const sub=xs.filter(x=>x.seller===s);return `<div class="ordergroup row">${esc(s)}<span>${money(sub.reduce((v,x)=>v+quote(x,order[x.id]).total,0))}</span></div>${sub.map(x=>mini(x,order[x.id],'order')).join('')}`}).join('')}
 <div class="fine" style="margin-top:16px">${canSave?'Saved in this browser.':'Storage unavailable. Export before closing.'} Prices before tax, shipping and in-house finishing. Verify totals with each seller.</div>`:
 '<div class="empty"><h3>Your order list is empty</h3><p>Use the plus button for a minimum order, or open a product to choose a quantity.</p><button class="line" data-do="kitStart">Explore the sample order</button></div>';
 shell('Order list',summary,xs.length?`<div class="row">Merchandise subtotal <strong class="strong">${money(total)}</strong></div><button class="line" data-do="print">Print</button><button class="solid" data-do="export">${ic('download')} Export CSV</button>`:'<button class="solid" data-do="catalog">Browse catalog</button>');
 if(xs.length)balance();$d.querySelector('.inside').scrollTop=scroll;
}
function balance(){
 const delta=budget-sum(order);
 $('#balance').textContent=budget?money(Math.abs(delta))+(delta<0?' over budget':' left in budget'):'';
}
function download(xs,mode){
 const lines=[['Supplier','Item','Product','Specification','Requested','Packs to buy','Units per pack','Min. units','Total units','USD per pack','Line USD','Branding','Seal placement','Order details','Product URL','Checked']];
 xs.sort((a,b)=>a.seller.localeCompare(b.seller)).forEach(x=>{
 const n=mode==='order'?order[x.id]:minimum(x),q=quote(x,n);
 lines.push([x.seller,x.group,x.name,x.spec,n,q.packs,x.pack,minimum(x),q.qty,q.rate.toFixed(2),q.total.toFixed(2),methods[x.method],x.mark,x.evidence,x.url,'2026-12-13']);
 });
 if(mode==='order')lines.push(['Merchandise subtotal','','','','','','','','','',sum(order).toFixed(2)]);
 const csv=lines.map(r=>r.map(s=>'"'+String(s).replace(/"/g,'""')+'"').join(',')).join('\r\n');
 const a=document.createElement('a');a.download='Poco-Loco-'+mode+'.csv';a.href=URL.createObjectURL(new Blob(['\uFEFF',csv],{type:'text/csv;charset=utf-8;'}));document.body.append(a);a.click();a.remove();setTimeout(()=>URL.revokeObjectURL(a.href),30000)
}
function qty(id,n){
 n=count(n);
 if(id==='detail'){
 requested=n;const el=$('[data-qty=detail]');el.value=n;el.previousElementSibling.disabled=n<=1;el.nextElementSibling.disabled=n>=9999;calc();
 }else{order[id]=n;const top=$d.querySelector('.inside').scrollTop;change();openOrder(top)}
}
function onCmd(cmd){
 const actions={
 jump:()=>$('#alts').previousElementSibling.scrollIntoView({block:'start'}),close:dismiss,order:()=>openOrder(),filters,items,notes,top:()=>window.scrollTo(0,0),catalog:()=>go('catalog'),kitStart:()=>openKit(0),
 reset:()=>{dismiss();reset();render()},apply:()=>{filter=selected();dismiss();render()},
 addDetail:()=>addProduct(detailId,requested),
 addKit:()=>{for(const [id,n] of Object.entries(plans[activeKit].lines))order[id]=count((order[id]||0)+n);change();openOrder()},
 clear:()=>shell('Clear order list?','<p>Remove all products from this order? Your bookmarks and budget will stay in place.</p>','<button class="line" data-do="order">Cancel</button><button class="solid" data-do="clearYes">Clear list</button>'),
 clearYes:()=>{order={};change();openOrder()},
 export:()=>download(stock.filter(x=>order[x.id]),'order'),
 exportSaved:()=>download(stock.filter(x=>saved.has(x.id)&&match(x,filter,$('#q').value)),'saved'),
 print:()=>window.print()
 };actions[cmd]?.()
}
document.addEventListener('click',ev=>{
 if(ev.target===$d){const box=$d.getBoundingClientRect();if(ev.clientX<box.left||ev.clientY<box.top)dismiss();return}
 const b=ev.target.closest('button');if(!b)return;
 const d=b.dataset;
 if(d.do)return onCmd(d.do);
 if(d.page)return go(d.page);
 if(d.view){view=d.view;persist();header();results();return}
 if(d.room){filter.room=d.room;filter.group='';render();const el=$('#side .on');if(innerWidth<=830)el.scrollIntoView({block:'nearest',inline:'nearest'});return}
 if(d.group||d.seller){dismiss();reset();if(d.seller){page='catalog';filter.seller=d.seller}else filter.group=d.group;render();window.scrollTo(0,0);return}
 if(d.unset){filter[d.unset]=empty()[d.unset];render();return}
 if(d.save){
 const x=byId[d.save];if(saved.has(x.id))saved.delete(x.id);else saved.add(x.id);
 persist();header();$$('[data-save="'+x.id+'"]').forEach(el=>el.outerHTML=saveBtn(x));
 if(page==='saved')render();return
 }
 if(d.add){if(order[d.add])openOrder();else addProduct(d.add,minimum(byId[d.add]));return}
 if(d.open){
 if(b.closest('.detailPic'))return zoom(byId[d.open]);
 if(b.closest('[data-mini]')){
 if($('#alts'))return detail(byId[d.open],requested,returnTo);
 if($('#budget'))return detail(byId[d.open],order[d.open],'order');
 return detail(byId[d.open],plans[activeKit].lines[d.open],'kit');
 }
 return detail(byId[d.open]);
 }
 if(d.back){if(d.back==='order')openOrder();else if(d.back==='kit')openKit(activeKit);else detail(byId[detailId],requested,returnTo);return}
 if(d.step){qty(d.id,(d.id==='detail'?requested:order[d.id])+Number(d.step));return}
 if(d.count){qty('detail',Number(d.count));return}
 if(d.remove){const top=$d.querySelector('.inside').scrollTop;delete order[d.remove];change();openOrder(top);return}
 if(d.kit!==undefined)return openKit(Number(d.kit));
});
function zoom(x){shell('Product photo',`<img class="zoomed" src="${esc(x.image)}" alt="${esc(x.name)}"><h3>${esc(x.name)}</h3><p>${esc(x.spec)}</p>`,`<button class="line" data-back="product">Back to details</button>${shop(x,'Shop supplier')}`,'product')}
document.addEventListener('input',ev=>{
 let el=ev.target;
 if(el.id==='q')results();
 if(el.id==='budget'){budget=Math.max(0,Number(el.value)||0);balance();persist()}
 if(el.dataset.qty==='detail'&&el.value)qty('detail',el.value);
});
document.addEventListener('change',ev=>{
 const el=ev.target;
 if(el.id==='sort')results();
 else if(el.closest('#filterform'))updateFilters();
 else if(el.closest('#side')){filter[el.name]=el.checked;render()}
 else if(el.dataset.qty){
   if(el.dataset.qty==='detail')qty('detail',el.value);
   else{const n=count(el.value); if(n!==order[el.dataset.qty]) qty(el.dataset.qty,n); else el.value=n}
 }
 else if(el.id==='txseller')$$('.directory article').forEach(a=>a.hidden=el.checked&&a.dataset.tx==='false');
});
document.addEventListener('error',ev=>{
 const el=ev.target;if(el.tagName!=='IMG')return;
 const parent=el.closest('.photo');if(!parent)return;
 const x=byId[parent.dataset.open];if(x?.sourceImage&&el.getAttribute('src')!==x.sourceImage){el.src=x.sourceImage;return}
 if(parent.dataset.kit){const item=byId[Object.keys(plans[parent.dataset.kit].lines)[0]];if(el.getAttribute('src')!==item.image){el.src=item.image;return}}
 parent.innerHTML='<span class="fail">View details</span>';
},true);
document.addEventListener('keydown',ev=>{if(ev.key==='/'&&!$d.open&&['catalog','saved'].includes(page)&&!ev.target.matches('input,select')){ev.preventDefault();$('#q').focus()}});
$$('i[data-icon]').forEach(e=>e.outerHTML=ic(e.dataset.icon));
restore();render();
if(location.hash==='#bandanas'){filter.group='Bandanas';results()}
if(location.hash==='#sample')openKit(0);
if(location.hash==='#order')openOrder();
if(location.hash==='#kits')go('kits');
if(location.hash==='#suppliers')go('suppliers');
if(!canSave)toast('Browser storage unavailable. Export your list before leaving.');
