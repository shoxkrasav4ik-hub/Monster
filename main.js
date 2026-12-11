$(function(){
const money=n=>'$'+n.toFixed(2),stars=r=>'★'.repeat(Math.round(r))+'☆'.repeat(5-Math.round(r));
let cart=[];try{cart=JSON.parse(localStorage.getItem('monsterCart'))||[]}catch(e){}
const save=()=>{try{localStorage.setItem('monsterCart',JSON.stringify(cart))}catch(e){}};
const P=id=>PRODUCTS[id];
$('#loaderClaw,#heroClaw,.claw-sm').html(clawSVG());
$('#heroCan').html(canSVG(P(0),'can-hero'));
// Catalog
const lines=['All',...Object.keys(LINES)];
$('#filters').html(lines.map((l,i)=>`<button class="${i?'':'on'}" data-l="${l}">${l}</button>`).join(''));
function card(p){return `<div class="col-6 col-md-4 col-lg-3 pw" data-l="${p.line}"><div class="pcard" style="--c:${p.color}">${canSVG(p)}<span class="cat">${p.line.toUpperCase()}</span><h5>${p.name}</h5><p>${p.desc}</p>
<div class="meta"><span>${p.caf}mg caffeine</span><span>${p.sug}g sugar</span><span>${p.cal} cal</span></div><div class="stars">${stars(p.rating)} <small>${p.rating}</small></div>
<div class="pact my-2"><span class="price">${money(p.price)}</span><span><button class="btn-m sm ghost vd" data-id="${p.id}">VIEW DETAILS</button></span></div><button class="btn-m sm add" data-id="${p.id}">ADD TO CART</button></div></div>`}
$('#grid').html(PRODUCTS.map(card).join(''));
$('#filters').on('click','button',function(){$('#filters button').removeClass('on');$(this).addClass('on');const l=$(this).data('l');$('.pw').each(function(){$(this).toggle(l==='All'||$(this).data('l')===l)})});
// Carousels
const slide=p=>`<div class="item"><div class="pcard" style="--c:${p.color}">${canSVG(p)}<h5>${p.name}</h5><div class="pact"><span class="price">${money(p.price)}</span><button class="btn-m sm vd" data-id="${p.id}">DETAILS</button></div></div></div>`;
const rsp={0:{items:1},576:{items:2},992:{items:3},1200:{items:4}};
$('#owlFeat').html([0,3,4,9,10,13,19,20,26,27].map(i=>slide(P(i))).join('')).owlCarousel({loop:true,margin:10,nav:true,dots:true,autoplay:true,autoplayTimeout:3500,autoplayHoverPause:true,responsive:rsp,navText:['‹','›']});
$('#owlSpecial').html(PRODUCTS.filter(p=>['Special Editions','Monster Reserve','Monster Nitro'].includes(p.line)).map(slide).join('')).owlCarousel({loop:true,margin:10,nav:true,responsive:rsp,navText:['‹','›']});
// Details
$(document).on('click','.vd',function(){const p=P($(this).data('id')),rel=PRODUCTS.filter(q=>q.line===p.line&&q.id!==p.id).concat(PRODUCTS.filter(q=>q.line!==p.line)).slice(0,5);
$('#pmBody').html(`<button class="mclose" data-bs-dismiss="modal" aria-label="Close">×</button><div class="row g-0"><div class="col-md-4 p-4 text-center" style="background:radial-gradient(circle,${p.color}55,transparent 70%)">${canSVG(p,'can-lg')}</div>
<div class="col-md-8 p-4"><span class="cat" style="color:${p.color}">${p.line.toUpperCase()}</span><h2>${p.name}</h2><div class="stars">${stars(p.rating)} ${p.rating}</div><p>${p.desc}</p>
<h6 class="text-uppercase" style="color:var(--g)">Ingredients</h6><p class="small">${p.ing}</p>
<table class="nut"><tr><td>Caffeine</td><td>${p.caf} mg</td></tr><tr><td>Sugar</td><td>${p.sug} g</td></tr><tr><td>Calories</td><td>${p.cal}</td></tr></table><small class="text-secondary">Approximate per can. See packaging for exact values.</small>
<div class="d-flex align-items-center gap-3 my-3"><span class="price">${money(p.price)}</span><button class="btn-m add" data-id="${p.id}">ADD TO CART</button></div>
<h6 class="text-uppercase" style="color:var(--g)">Related flavors</h6><div class="rel">${rel.map(q=>`<a class="vd" data-id="${q.id}">${canSVG(q)}${q.short}</a>`).join('')}</div></div></div>`);
bootstrap.Modal.getOrCreateInstance('#pm').show()});
$('#legal').on('show.bs.modal',e=>$('#legalT').text($(e.relatedTarget).data('t')));
// Cart
function render(){$('#cartCount').text(cart.reduce((a,c)=>a+c.q,0));
$('#cartItems').html(cart.length?cart.map(c=>{const p=P(c.id);return `<div class="ci">${canSVG(p,'can-mini')}<div><div>${p.name}</div><small>${money(p.price)}</small><div class="qty mt-1"><button data-a="-" data-id="${c.id}">−</button> <span class="mx-2">${c.q}</span> <button data-a="+" data-id="${c.id}">+</button></div></div><button class="rm" data-a="x" data-id="${c.id}">Remove</button></div>`}).join(''):'<p class="text-secondary text-center mt-5">Your cart is empty. Add a flavor to get started.</p>');
$('#cartTotal').text(money(cart.reduce((a,c)=>a+c.q*P(c.id).price,0)));save()}
const open=o=>{$('#cart').toggleClass('open',o);$('#shade').toggleClass('on',o)};
$('#cartBtn').click(()=>open(true));$('#cartClose,#shade').click(()=>open(false));
$(document).on('click','.add',function(){const id=+$(this).data('id'),c=cart.find(x=>x.id===id);c?c.q++:cart.push({id,q:1});render();open(true)});
$('#cartItems').on('click','button[data-a]',function(){const id=+$(this).data('id'),a=$(this).data('a'),c=cart.find(x=>x.id===id);if(a==='+')c.q++;else if(a==='-')c.q--;else c.q=0;cart=cart.filter(x=>x.q>0);render()});
$('#checkout').click(()=>{if(!cart.length)return;alert('Demo checkout: no payment is processed.');cart=[];render();open(false)});
render();
// Timeline & partners & sports
const TL=[['1930s','Hansen\'s beginnings','Hansen\'s Juices starts in Los Angeles in the 1930s, selling fresh juices and later natural sodas.'],['1990','New owners','Hansen Natural is acquired by Rodney Sacks and Hilton Schlosberg, who build it into a beverage group.'],['2002','Monster launches','Monster Energy debuts in April 2002 in a 16 oz can, bigger than most rivals, with a bold claw-mark identity.'],['2000s','Lines multiply','Lo-Carb, Absolutely Zero, Java, Rehab and Ultra widen the range beyond the original green can.'],['2012','New name','Hansen Natural becomes Monster Beverage Corporation, reflecting what drives the business.'],['2015','Coca-Cola deal','Coca-Cola takes a minority stake and Monster becomes the energy brand of its system, handing over NOS and Full Throttle.'],['Today','Global brand','Sold in well over 100 countries and territories, with a portfolio spanning energy, tea, coffee and juice.']];
$('#timeline').html(TL.map(t=>`<div class="tl"><h3>${t[0]}</h3><h4>${t[1]}</h4><p>${t[2]}</p></div>`).join(''));
const PT=[['COCA-COLA','Distribution partnership','2015 agreement: Coca-Cola acquired a minority stake in Monster; Monster took over Coca-Cola\'s NOS and Full Throttle energy brands.','Monster\'s stock jumped sharply on the announcement.'],
['NASCAR','Title sponsor','Monster Energy sponsored the NASCAR Cup Series from 2017 to 2019.','The series was known as the Monster Energy NASCAR Cup Series.'],
['UFC','Official energy drink','Long-running UFC sponsor, with a Monster presence at events and among its athletes.','Terms and dates have varied; check current announcements.'],
['MOTOGP','Team sponsorship','Monster Energy has backed the Yamaha factory team in MotoGP in recent years.','It also supports MotoGP stars through individual deals.'],
['FORMULA 1','Driver partnership','Monster has a long association with Lewis Hamilton, who has had his own Monster edition.','This is a driver relationship, not a claim about every team.'],
['SUPERCROSS & X GAMES','Action sports','Monster Energy has been the title sponsor of AMA Supercross and a visible X Games backer.','Action sports are core to its athlete roster.'],
['ESPORTS & GAMING','Events and creators','Monster has sponsored esports events and creators as part of its youth-culture strategy.','Individual deals change; none are implied to be exclusive.']];
$('#partnerGrid').html(PT.map(t=>`<div class="col-md-6 col-lg-4"><div class="pt reveal"><div class="mark">${t[0]}</div><h5>${t[1]}</h5><p>${t[2]}</p><div class="fact">Fact: ${t[3]}</div></div></div>`).join(''));
const SP=[['MOTOCROSS','Throttle pinned through ruts and jumps.','#1b2a00'],['BMX','Park, street and dirt: tricks at full speed.','#002a1f'],['SKATEBOARDING','Rails, stairs and bowls for every skater.','#1a1a1a'],['SNOWBOARDING','Big air and backcountry lines.','#00202e'],['MOTORSPORT','Two wheels, four wheels, no compromise.','#2a0a00'],['ESPORTS','Reflexes, strategy and the roar of the crowd.','#1d0033']];
$('#owlSports').html(SP.map((s,i)=>`<div class="item p-0"><div class="sport" data-n="0${i+1}" style="background:linear-gradient(135deg,${s[2]},#050505 70%)"><div><h3>${s[0]}</h3><p>${s[1]}</p></div></div></div>`).join('')).owlCarousel({items:1,loop:true,nav:true,autoplay:true,autoplayTimeout:4500,animateOut:'fadeOut',navText:['‹','›']});
});
