'use strict';
// Тарифы и калькулятор. Все расчёты в целых рублях; последний платёж компенсирует округление.
const plans = {start:{name:'START',price:108500},business:{name:'BUSINESS',price:246000},ecosystem:{name:'ECOSYSTEM',price:468500}};
const money = n => new Intl.NumberFormat('ru-RU').format(n)+' ₽';
const $ = id => document.getElementById(id);
const select=$('plan-select'), deposit=$('deposit');
let current;
function calculate(){
  const plan=plans[select.value], count=Number(document.querySelector('input[name=term]:checked').value), pct=Number(deposit.value);
  const first=Math.round(plan.price*pct/100), rest=plan.price-first, regular=Math.floor(rest/(count-1)), last=rest-regular*(count-2);
  current={plan,count,pct,first,regular,last};
  $('deposit-pct').textContent=pct+'%'; $('first-pay').textContent=money(first); $('monthly-pay').textContent=money(regular); $('total-pay').textContent=money(plan.price);
  $('monthly-label').textContent=last===regular?`СЛЕДУЮЩИЕ ${count-1} ПЛАТЕЖЕЙ`:`СЛЕДУЮЩИЕ ${count-2} ПЛАТЕЖЕЙ`;
  if(count-2===1&&last!==regular) $('monthly-label').textContent='ВТОРОЙ ПЛАТЁЖ';
  $('last-pay').textContent=last===regular?'Равными частями':'Последний платёж: '+money(last);
  const bar=$('payment-bar');bar.replaceChildren();[first,...Array(count-2).fill(regular),last].forEach(value=>{const el=document.createElement('i');el.style.flex=String(value);bar.append(el)});
  $('copy-status').textContent='';
}
$('calculator').addEventListener('submit',e=>e.preventDefault());
select.addEventListener('change',calculate);deposit.addEventListener('input',calculate);document.querySelectorAll('input[name=term]').forEach(el=>el.addEventListener('change',calculate));
document.querySelectorAll('.choose').forEach(el=>el.addEventListener('click',()=>{select.value=el.dataset.plan;calculate()}));
$('copy-calc').addEventListener('click',async()=>{const {plan,count,first,regular,last}=current;const text=`ШиДи — ${plan.name}\nСтоимость: ${money(plan.price)}\nКоличество платежей: ${count}\nПервый платёж: ${money(first)}\n${count-2} последующих: по ${money(regular)}\nПоследний: ${money(last)}\nПереплата: 0 ₽\nПример графика; окончательные условия фиксируются договором.`;try{if(navigator.clipboard&&window.isSecureContext){await navigator.clipboard.writeText(text)}else{const t=document.createElement('textarea');t.value=text;t.style.position='fixed';t.style.opacity='0';document.body.append(t);t.select();const ok=document.execCommand('copy');t.remove();if(!ok)throw Error('copy failed')} $('copy-status').textContent='Расчёт скопирован.'}catch(e){$('copy-status').textContent='Не удалось скопировать. Вы можете выделить и скопировать суммы вручную.'}});
calculate();
const toggle=document.querySelector('.menu-toggle'), nav=$('navigation');function closeMenu(){toggle.setAttribute('aria-expanded','false');nav.classList.remove('open');toggle.querySelector('span').textContent='+'}toggle.addEventListener('click',()=>{const open=toggle.getAttribute('aria-expanded')==='true';if(open)closeMenu();else{toggle.setAttribute('aria-expanded','true');nav.classList.add('open');toggle.querySelector('span').textContent='−'}});nav.querySelectorAll('a').forEach(a=>a.addEventListener('click',closeMenu));document.addEventListener('keydown',e=>{if(e.key==='Escape')closeMenu()});
// Анимации не скрывают содержимое без JS; учитывают системную настройку reduced motion.
if('IntersectionObserver' in window&&!matchMedia('(prefers-reduced-motion: reduce)').matches){document.documentElement.classList.add('js');const reveal=new IntersectionObserver(entries=>entries.forEach(e=>{if(e.isIntersecting){e.target.classList.add('visible');reveal.unobserve(e.target)}}),{threshold:.07,rootMargin:'0px 0px -110px 0px'});document.querySelectorAll('.reveal').forEach(el=>reveal.observe(el));const counter=new IntersectionObserver(entries=>entries.forEach(e=>{if(!e.isIntersecting)return;counter.unobserve(e.target);const el=e.target,target=Number(el.dataset.count),prefix=el.dataset.prefix||'',start=performance.now();function tick(now){const t=Math.min(1,(now-start)/850),v=Math.round(target*(1-Math.pow(1-t,3)));el.textContent=prefix+new Intl.NumberFormat('ru-RU').format(v);if(t<1)requestAnimationFrame(tick)}requestAnimationFrame(tick)}),{threshold:.4,rootMargin:'0px 0px -110px 0px'});document.querySelectorAll('[data-count]').forEach(el=>counter.observe(el));}

// Кнопка возврата к началу страницы.
const backToTop = document.getElementById('back-to-top');
function updateBackToTop() {
  backToTop.hidden = window.scrollY < 400;
}
window.addEventListener('scroll', updateBackToTop, {passive:true});
backToTop.addEventListener('click', () => {
  window.scrollTo({top:0, behavior:matchMedia('(prefers-reduced-motion: reduce)').matches?'instant':'smooth'});
});
updateBackToTop();
