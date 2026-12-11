/* Per-can values are approximate (16 fl oz unless noted). Replace `img` with an official can photo URL when you have licensed assets. */
const LINES={
'Original Green':{caf:160,sug:54,cal:210,base:'Carbonated Water, Sucrose, Glucose, Citric Acid, Taurine, Panax Ginseng Extract, L-Carnitine, Caffeine, Guarana, B-Vitamins'},
'Monster Ultra':{caf:150,sug:0,cal:10,base:'Carbonated Water, Erythritol, Citric Acid, Taurine, Sucralose, Acesulfame K, Panax Ginseng, L-Carnitine, Caffeine, B-Vitamins'},
'Monster Ultra Zero':{caf:140,sug:0,cal:0,base:'Carbonated Water, Citric Acid, Taurine, Sucralose, Acesulfame K, Sodium Citrate, Caffeine, Guarana, Inositol, B-Vitamins'},
'Monster Juice':{caf:152,sug:54,cal:210,base:'Carbonated Water, Fruit Juice Concentrate, Sucrose, Glucose, Taurine, Panax Ginseng, L-Carnitine, Caffeine, Guarana, B-Vitamins'},
'Monster Reserve':{caf:150,sug:50,cal:190,base:'Carbonated Water, Cane Sugar, Citric Acid, Taurine, Panax Ginseng, L-Carnitine, Caffeine, Guarana, B-Vitamins'},
'Monster Rehab':{caf:160,sug:22,cal:90,base:'Filtered Water, Black Tea Extract, Dextrose, Electrolytes (Sodium, Potassium), Citric Acid, Taurine, Caffeine, B-Vitamins'},
'Monster Java':{caf:170,sug:26,cal:190,base:'Brewed Coffee, Milk, Sugar, Cream, Taurine, Panax Ginseng, L-Carnitine, Caffeine, B-Vitamins'},
'Monster Nitro':{caf:160,sug:47,cal:200,base:'Carbonated Water (Nitrogen Infused), Sucrose, Citric Acid, Taurine, Panax Ginseng, L-Carnitine, Caffeine, Guarana, B-Vitamins'},
'Monster Assault':{caf:160,sug:54,cal:210,base:'Carbonated Water, Sucrose, Glucose, Citric Acid, Taurine, Panax Ginseng, L-Carnitine, Caffeine, Guarana, Inositol'},
'Monster Import':{caf:160,sug:42,cal:170,base:'Carbonated Water, Sugar, Citric Acid, Taurine, Panax Ginseng, L-Carnitine, Caffeine, Guarana, B-Vitamins'},
'Monster Mule':{caf:150,sug:40,cal:160,base:'Carbonated Water, Cane Sugar, Ginger Extract, Citric Acid, Taurine, Caffeine, Guarana, B-Vitamins'},
'Special Editions':{caf:150,sug:0,cal:10,base:'Carbonated Water, Erythritol, Citric Acid, Taurine, Sucralose, Panax Ginseng, Caffeine, B-Vitamins'}};
// [line, name, color, description, signature ingredient, rating, price]
const RAW=[
['Original Green','Monster Energy Original','#95D600','The legendary green can: crisp citrus-tinged fizz with a smooth, sweet bite.','Natural Citrus Flavors',4.8,3.49],
['Original Green','Monster Lo-Carb','#6fae2a','The original attitude with a lighter sweetness for a cleaner finish.','Sucralose & Natural Citrus',4.4,3.49,160,6,20],
['Original Green','Monster Absolutely Zero','#cfd3d6','No sugar, no calories, an extra-crisp citrus snap.','Acesulfame K & Lemon Oil',4.3,3.49,140,0,0],
['Monster Ultra','Monster Ultra Red','#e11d2e','Light, crisp and juicy red berry in a zero-sugar can.','Red Berry Flavor, Anthocyanin Color',4.6,3.59],
['Monster Ultra','Monster Ultra Blue','#2b7fff','Bright blueberry with a cool, clean, sparkling finish.','Blueberry Flavor, Spirulina Color',4.5,3.59],
['Monster Ultra','Monster Ultra Violet','#8a3ffc','Smooth grape with a subtle sweetness and zero sugar.','Concord Grape Flavor',4.7,3.59],
['Monster Ultra Zero','Monster Ultra White','#f2f2f2','Clean, icy citrus with a refreshing zero-sugar crunch.','Citrus Zest, Natural Menthol Note',4.5,3.59],
['Monster Ultra Zero','Monster Ultra Paradise','#14c8b4','Kiwi-lime paradise: tart, tropical and light.','Kiwi & Lime Flavor',4.6,3.59],
['Monster Ultra Zero','Monster Ultra Fiesta','#ffb703','Ripe mango with a playful, sunny tropical twist.','Mango Puree Flavor',4.5,3.59],
['Monster Juice','Monster Mango Loco','#ff9f1c','Juicy mango and a touch of tangy fruit punch.','Mango & Pear Juice Concentrate',4.7,3.69],
['Monster Juice','Monster Pipeline Punch','#ff4d8d','A Hawaiian-style blend of passionfruit, orange and guava.','Passion Fruit & Guava Juice',4.6,3.69],
['Monster Juice','Monster Khaotic','#ff6b00','Orange-forward juice with a wild citrus kick.','Orange & Tangerine Juice',4.5,3.69],
['Monster Juice','Monster Aussie Lemonade','#f4e04d','Tart, sweet Aussie-style lemonade with energy.','Lemon Juice Concentrate',4.4,3.69],
['Monster Reserve','Monster Reserve Watermelon','#ff3b5c','Cool, juicy watermelon made with premium ingredients.','Watermelon Flavor',4.5,3.79],
['Monster Reserve','Monster Reserve Kiwi Strawberry','#78d64b','Sweet strawberry meets zesty kiwi in a smooth blend.','Kiwi & Strawberry Flavor',4.4,3.79],
['Monster Reserve','Monster Reserve White Pineapple','#f6e7a1','Pale, mellow pineapple with a bright tropical finish.','White Pineapple Flavor',4.6,3.79],
['Monster Rehab','Monster Rehab Peach Tea','#ffa86b','Sweet peach over iced tea with electrolytes for recovery.','Peach Flavor, Sodium & Potassium',4.5,3.59],
['Monster Rehab','Monster Rehab Raspberry Tea','#c2185b','Tart raspberry brightens a smooth black tea.','Raspberry Flavor',4.3,3.59],
['Monster Rehab','Monster Rehab Strawberry Lemonade','#ff7a8a','Strawberry and lemonade, non-carbonated and easy to drink.','Strawberry & Lemon Juice',4.4,3.59],
['Monster Java','Monster Java Mean Bean','#6b3f23','Rich coffee with cream and a bold roast edge.','Roasted Coffee Extract',4.5,3.99],
['Monster Java','Monster Java Loca Moca','#4a2c1a','Chocolate-mocha coffee that drinks like dessert.','Cocoa & Mocha Flavor',4.6,3.99],
['Monster Java','Monster Java Salted Caramel','#c98b3e','Buttery caramel with a sea-salt twist over coffee.','Caramel Flavor & Sea Salt',4.5,3.99],
['Monster Nitro','Monster Nitro Super Dry','#e8e8e8','Nitrogen-infused creamy texture with a dry citrus edge.','Citrus Peel & Nitrogen',4.3,3.89],
['Monster Nitro','Monster Nitro Cosmic Peach','#ff8f6b','Smooth peach swirl with a velvety nitro pour.','Peach Puree Flavor & Nitrogen',4.4,3.89],
['Monster Assault','Monster Assault','#556b2f','Military-green energy with a bold, spiced fruit edge.','Dark Fruit & Spice Flavor',4.2,3.49],
['Monster Import','Monster Import','#c0c0c0','Light, European-style sparkling energy.','Elderflower & Citrus Flavor',4.1,3.99],
['Monster Mule','Monster Mule Ginger Brew','#d4a017','Spicy ginger beer character with bold energy.','Ginger Root Extract',4.4,3.89],
['Monster Mule','Monster Mule Strawberry','#e63950','Strawberry sweetness softens a sharp ginger kick.','Strawberry & Ginger',4.3,3.89],
['Special Editions','Monster Lewis Hamilton Zero Sugar','#00d2be','A zero-sugar edition tied to the seven-time F1 champion.','Tropical Citrus Flavor',4.6,3.99],
['Special Editions','Monster The Doctor','#ffd400','Citrus tea-lemonade inspired by MotoGP legend Valentino Rossi.','Lemon & Black Tea Flavor',4.5,3.99],
['Special Editions','Monster Zero-Sugar Gold','#d4af37','A golden pineapple-citrus limited run.','Pineapple & Citrus Flavor',4.4,3.99]];
const PRODUCTS=RAW.map((r,i)=>{const L=LINES[r[0]];return{id:i,line:r[0],name:r[1],color:r[2],desc:r[3],key:r[4],rating:r[5],price:r[6],
 caf:r[7]??L.caf,sug:r[8]??L.sug,cal:r[9]??L.cal,ing:r[4]+', '+L.base,short:r[1].replace(/^Monster (Energy )?/,'')}});
function canSVG(p,cls){const c=p.color,t=p.short.toUpperCase().slice(0,16);
return `<svg class="${cls||'can'}" viewBox="0 0 100 200" role="img" aria-label="${p.name} can"><defs><linearGradient id="g${p.id}${cls||''}" x1="0" x2="1"><stop offset="0" stop-color="#000"/><stop offset=".3" stop-color="#222"/><stop offset=".6" stop-color="#0a0a0a"/><stop offset="1" stop-color="#000"/></linearGradient></defs>
<rect x="14" y="10" width="72" height="14" rx="6" fill="#9aa0a6"/><rect x="10" y="20" width="80" height="165" rx="10" fill="url(#g${p.id}${cls||''})" stroke="${c}" stroke-width="1.5"/>
<rect x="10" y="150" width="80" height="22" fill="${c}"/><path d="M30 40l8-4 4 52-9 4zM46 34l8-3 3 62-9 3zM62 36l9-3-1 56-9 3z" fill="${c}"/>
<text x="50" y="112" text-anchor="middle" font-family="Anton,Impact,sans-serif" font-size="9" fill="#fff">${t}</text><text x="50" y="164" text-anchor="middle" font-family="Anton,Impact,sans-serif" font-size="8" fill="#000">ENERGY</text>
<rect x="14" y="182" width="72" height="8" rx="4" fill="#9aa0a6"/><rect x="16" y="22" width="5" height="160" fill="#fff" opacity=".12"/></svg>`}
function clawSVG(){return '<svg viewBox="0 0 90 110"><path d="M8 8l22-6 4 78-18 20zM36 4l22-3 2 86-20 14zM64 2l22-2-1 80-18 26z" fill="#95D600"/></svg>'}
