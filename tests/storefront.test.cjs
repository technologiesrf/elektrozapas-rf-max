// Run from the repository root with node --test tests/storefront.test.cjs
const {test}=require('node:test');
const assert=require('node:assert/strict');
const {readFileSync}=require('node:fs');
const {Script}=require('node:vm');
const read=file=>readFileSync(file,'utf8');
for(const file of ['index.html','kit-preview.html']){
 const html=read(file);
 const visible=html.replace(/<(script|style)\b[^>]*>[\s\S]*?<\/\1>/gi,' ').replace(/<[^>]*>/g,' ').replace(/\s+/g,' ');
 test(file+' — единое предложение и понятный язык',()=>{
  for(const term of ['UBETTER','170 000 ₽ с установкой','Стаханове и Ирмино','Всё в одном устройстве','Подходит и для дома, и для квартиры','5 кВт','5,12 кВт·ч','Купить','Стоимость зарядки','350 Вт','700 Вт','4,2 кВт·ч','12 ч','6 ч'])assert.ok(visible.includes(term),term);
  assert.doesNotMatch(visible,/\bLOGO\b|комплект|подойдёт ли|среднем расходе \d+ Вт|в одной комнате|обсудить мой дом|дома тепло и светло|бесшум|около 12 часов без сети|(?:149|159|169) 000 ₽/i);
  assert.doesNotMatch(html,/<(?:h1|h2|summary)\b[^>]*>(?:[^<]|<br>)*\?/i);
 });
 test(file+' — контакты, ссылки и скрипты',()=>{
  const ids=Array.from(html.matchAll(/\sid="([^"]+)"/g),m=>m[1]);
  assert.equal(new Set(ids).size,ids.length);
  for(const m of html.matchAll(/href="#([^"]+)"/g))assert.ok(ids.includes(m[1])||html.includes('data-design="'+m[1]+'"'),m[1]);
  assert.ok(html.includes('tel:+79259052943'));
  assert.ok(html.includes('prefers-reduced-motion'));
  for(const m of html.matchAll(/<script>([\s\S]*?)<\/script>/g))new Script(m[1]);
 });
}
test('Переход к заказу и разные события контакта',()=>{
 const home=read('index.html');
 assert.ok(read('kit-preview.html').includes('?max=order'));
 for(const marker of ['?max=order','ez_form_open','ez_phone_click','ez_max_sent','leadForm','leadConsent'])assert.ok(home.includes(marker),marker);
 assert.ok(read('orders.js').includes('ez:sent'));
});
