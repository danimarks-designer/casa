'use strict';
const KEY='casa.v1', DAYS=['Seg','Ter','Qua','Qui','Sex','Sáb','Dom'];
const L=s=>s.split(';').map((t,i)=>({id:'d'+i,t}));
const SECS=['Frutas e legumes','Talho e peixaria','Laticínios e frios','Padaria e pastelaria','Mercearia','Congelados e bebidas','Limpeza e higiene','Outros / lembretes'];
const CATS=['Supermercado','Restaurantes','Saúde e farmácia','Transportes','Roupa e calçado','Lazer e cultura','Casa e obras','Prendas e extras','Animais','Outras'];
const FIXED=['Renda / prestação','Condomínio','Água','Eletricidade','Gás','Internet, TV e telemóvel','Seguros','Impostos (IMI, IUC)','Escola, creche ou ATL','Empréstimos / crédito'];
const INCOME=['Salário 1','Salário 2','Subsídios e abonos','Outros rendimentos'];
const GROUPS={C:'Carne',P:'Peixe e marisco',V:'Vegetariano e ovos',M:'Massas e arroz',S:'Sopas',A:'Acompanhamentos',D:'Sobremesas'};
const STEPS=['Esvaziar o armário por completo','Limpar prateleiras e gavetas','Triar: ficar, doar ou deitar fora','Agrupar por categoria','Escolher organizadores','O mais usado, à altura dos olhos','Etiquetar caixas e prateleiras'];

function defaults(){
 const opts={C:'Frango assado com batata e salada;Bifes de peru grelhados com arroz;Strogonoff de frango;Almôndegas com esparguete;Febras grelhadas com batata cozida;Arroz de pato;Bifanas com arroz branco;Lasanha de carne;Hambúrgueres caseiros com batata assada;Feijoada à portuguesa;Frango no forno com limão e ervas;Esparguete à bolonhesa;Rojões à minhota;Iscas de fígado com batata cozida;Empadão de carne',
 P:'Bacalhau com natas;Bacalhau à Brás;Salmão no forno com legumes;Pescada cozida com batata e grelos;Dourada grelhada com salada;Atum grelhado com legumes;Cavala assada com batata;Arroz de tamboril;Pataniscas com arroz de feijão;Filetes de pescada com arroz de cenoura;Sardinhas assadas com pimentos;Camarão salteado com alho;Massada de peixe;Bacalhau com grão e ovo cozido;Salada de atum com grão',
 V:'Omelete de espinafres e queijo;Tortilha de batata;Risotto de cogumelos;Esparguete com legumes salteados;Lasanha de legumes;Hambúrgueres de grão com salada;Arroz de feijão com ovo estrelado;Caril de grão e batata-doce;Quiche de legumes;Crepes de espinafres e ricotta;Tofu salteado com legumes;Feijoada de legumes;Massa com tomate e manjericão;Ovos mexidos com cogumelos;Salada de grão, tomate e ovo',
 M:'Esparguete carbonara;Massa com atum e natas;Arroz de frango;Arroz de cenoura;Arroz de tomate;Arroz de feijão;Massa com frango e brócolos;Massa gratinada no forno;Esparguete com camarão;Massa fria de atum;Arroz de legumes;Arroz de salsichas;Macarrão com carne picada;Massa com chouriço e tomate;Massa de forno com espinafres',
 S:'Caldo verde;Sopa de legumes;Sopa de abóbora;Sopa de feijão-verde;Creme de cenoura;Sopa de grão com espinafres;Canja de galinha;Sopa de agrião;Creme de ervilhas;Sopa de peixe;Sopa de couve-flor;Sopa de feijão com couve;Sopa de nabiças;Creme de cogumelos;Sopa juliana',
 A:'Batata cozida;Batata assada;Batata frita no forno;Puré de batata;Arroz branco;Salada mista;Salada de tomate;Legumes salteados;Legumes assados;Brócolos cozidos;Grelos salteados;Feijão-verde cozido;Cenoura salteada;Esparregado;Couscous',
 D:'Fruta da época;Gelatina;Iogurte com fruta;Arroz-doce;Mousse de chocolate;Salada de fruta;Pudim flan;Leite-creme;Bolo de iogurte;Panquecas;Torradas com queijo;Sandes de fiambre e queijo;Papas de aveia;Bolachas e leite;Pão com manteiga e queijo'};
 const options={};for(const g in opts)options[g]=opts[g].split(';').map((t,i)=>({id:g+String(i+1).padStart(2,'0'),t}));
 return {pantry:[],basics:L('Arroz e massa;Azeite e óleo;Sal, açúcar e farinha;Feijão, grão e lentilhas;Conservas;Tomate pelado e polpa;Leite e bebidas vegetais;Café, chá e cacau'),basicsOk:{},pantryNotes:'',
 cupboards:[],
 daily:{'Manhã':L('Abrir janelas e arejar a casa;Fazer as camas;Arrumar a cozinha após o pequeno-almoço;Lavar a loiça ou carregar a máquina;Rever a agenda do dia'),
  'Tarde':L('Limpar bancadas e fogão;Pôr roupa a lavar / estender;Varrer ou aspirar zonas de maior passagem;Preparar o jantar;Arrumar a roupa lavada').map(x=>({...x,id:'t'+x.id})),
  'Noite':L('Lavar a loiça do jantar;Arrumar a sala (10 minutos);Preparar roupa e mochilas de amanhã;Despejar o lixo, se necessário;Rever a agenda de amanhã').map(x=>({...x,id:'n'+x.id}))},
 weekly:[
  ['Casas de banho','Limpar sanita e lavatório;Limpar duche ou banheira;Limpar espelhos;Mudar as toalhas;Lavar o chão'],
  ['Quartos','Mudar os lençóis;Aspirar debaixo da cama;Limpar o pó dos móveis;Arrumar roupa fora do sítio;Aspirar ou varrer'],
  ['Cozinha','Rever o frigorífico;Limpar o micro-ondas;Limpar eletrodomésticos;Desinfetar bancadas;Lavar o chão'],
  ['Sala e zonas comuns','Limpar o pó e os ecrãs;Aspirar sofás e tapetes;Arrumar mesas e revistas;Limpar entrada e corredor;Lavar o chão'],
  ['Roupa','Lavar roupa branca e de cor;Passar a ferro;Dobrar e arrumar;Trocar panos da cozinha;Separar roupa para doar'],
  ['Compras e despensa','Rever a despensa;Planear as refeições;Fazer a lista de compras;Fazer as compras;Arrumar as compras'],
  ['Descanso e planeamento','Preparar a semana;Rever a agenda da família;Adiantar refeições;Regar as plantas;Cinco minutos de pausa']
 ].map(([f,t],i)=>({focus:f,tasks:L(t).map(x=>({...x,id:i+x.id}))})),
 monthly:[['Cozinha','Descongelar o congelador;Limpar o interior do forno;Limpar exaustor e filtros;Limpar armários e puxadores;Filtro da máquina da loiça'],
  ['Casas de banho','Descalcificar torneiras;Limpar o resguardo do duche;Desentupir e limpar ralos;Lavar tapetes e cortinas;Rever produtos fora de validade'],
  ['Quartos','Aspirar os colchões;Candeeiros e interruptores;Rever roupa e calçado a doar;Arrumar as gavetas da roupa;Limpar atrás dos móveis'],
  ['Sala e zonas comuns','Limpar janelas por dentro;Lavar capas de almofadas;Comandos e interruptores;Aspirar estofos a fundo;Limpar estantes e livros'],
  ['Varanda e arrumos','Varrer e lavar a varanda;Arrumar a arrecadação;Cuidar das plantas;Limpar o estendal;Rever caixas e tralha'],
  ['Casa em geral','Sacos e filtros do aspirador;Detetores de fumo e pilhas;Arquivar papéis;Limpar sifões e ralos;Rever produtos de limpeza']
 ].map(([n,t],i)=>({name:n,tasks:L(t).map(x=>({...x,id:i+x.id}))})),
 family:L('Pôr e levantar a mesa;Carregar e descarregar a máquina da loiça;Fazer as camas;Tirar o lixo e a reciclagem;Arrumar o quarto;Cuidar dos animais;Regar as plantas;Pôr a roupa a lavar;Estender, recolher e dobrar a roupa;Fazer as compras;Preparar as refeições;Aspirar ou varrer;Preparar mochilas e roupa do dia seguinte'),
 base:{pa:'Pão ou cereais · fruta · café, chá ou leite',lm:'Fruta ou iogurte',lt:'Fruta, iogurte ou pão com queijo'},
 options,shop:[],goals:[{id:'g1',t:'Fundo emergência'},{id:'g2',t:'Férias'},{id:'g3',t:'PPR / reforma'}],
 weeks:{},months:{},expenses:[],plan:{},times:{}};
}

let S=null,key=null,salt=null,page='home',hiddenAt=0,lastSec='';
let pdfBlank=false,pdfSel=new Set([...Array(12).keys()]);
let week=monday(new Date()),month=iso(new Date()).slice(0,7),day=(new Date().getDay()+6)%7,group='C';
const $=s=>document.querySelector(s);
const esc=v=>String(v??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const uid=()=>Date.now().toString(36)+Math.random().toString(36).slice(2,6);
function iso(d){return d.getFullYear()+'-'+String(d.getMonth()+1).padStart(2,'0')+'-'+String(d.getDate()).padStart(2,'0')}
function parse(s){return new Date(s+'T12:00:00')}
function addDays(s,n){const d=parse(s);d.setDate(d.getDate()+n);return iso(d)}
function monday(d){return addDays(iso(d),-((d.getDay()+6)%7))}
const short=s=>parse(s).toLocaleDateString('pt-PT',{day:'numeric',month:'short'});
const num=v=>{let s=String(v??'').replace(/[\s€]/g,'');if(s.includes(','))s=s.replace(/\./g,'').replace(',','.');return parseFloat(s)||0};
const money=n=>n.toLocaleString('pt-PT',{style:'currency',currency:'EUR'});
function toast(m){const t=$('#toast');t.textContent=m;t.classList.add('on');clearTimeout(t._h);t._h=setTimeout(()=>t.classList.remove('on'),2800)}

/* ---------- cifra e gravação ---------- */
const b64=u=>{let s='';for(let i=0;i<u.length;i+=8192)s+=String.fromCharCode(...u.subarray(i,i+8192));return btoa(s)};
const unb64=s=>Uint8Array.from(atob(s),c=>c.charCodeAt(0));
async function derive(code,s){const base=await crypto.subtle.importKey('raw',new TextEncoder().encode(code),'PBKDF2',false,['deriveKey']);
 return crypto.subtle.deriveKey({name:'PBKDF2',salt:s,iterations:600000,hash:'SHA-256'},base,{name:'AES-GCM',length:256},false,['encrypt','decrypt'])}
async function seal(obj,k,s){const iv=crypto.getRandomValues(new Uint8Array(12));
 const c=await crypto.subtle.encrypt({name:'AES-GCM',iv},k,new TextEncoder().encode(JSON.stringify(obj)));
 return {app:'casa',v:1,enc:true,salt:b64(s),iv:b64(iv),data:b64(new Uint8Array(c))}}
async function open_(box,k){const p=await crypto.subtle.decrypt({name:'AES-GCM',iv:unb64(box.iv)},k,unb64(box.data));return JSON.parse(new TextDecoder().decode(p))}
let chain=Promise.resolve(),dirty=false;
function save(){if(dirty)return chain;dirty=true;
 chain=chain.then(async()=>{dirty=false;if(!S)return;const data=S,k=key,s=salt;
  const box=k?await seal(data,k,s):{app:'casa',v:1,enc:false,data};
  localStorage.setItem(KEY,JSON.stringify(box));
 }).catch(e=>{console.error(e);toast('Não foi possível gravar. Faça uma cópia de segurança.')});
 return chain}
const stored=()=>{try{return JSON.parse(localStorage.getItem(KEY))}catch(e){return null}};

async function share(file){
 if(navigator.canShare?.({files:[file]})){try{await navigator.share({files:[file]});return}catch(err){if(err.name==='AbortError')return}}
 const l=document.createElement('a');l.href=URL.createObjectURL(file);l.download=file.name;document.body.append(l);l.click();l.remove();setTimeout(()=>URL.revokeObjectURL(l.href),60000)}

/* ---------- entrada ---------- */
async function gate(){await chain;S=null;key=null;$('#top').hidden=true;const box=stored();
 if(localStorage.getItem(KEY)&&!box){$('#view').innerHTML='<div class="card">Os dados guardados estão danificados. Não foram apagados.</div>';return}
 if(!box){$('#view').innerHTML=`<h2>Bem-vindo</h2><div class="card"><p>Crie um código para cifrar os seus dados. <b>Se o esquecer, não há forma de os recuperar.</b></p>
  <form data-form="setup"><label class="f">Código (mínimo 6 caracteres)<input name="a" type="password" minlength="6" required autocomplete="new-password"></label>
  <label class="f">Repetir código<input name="b" type="password" required autocomplete="new-password"></label>
  <button class="pri">Criar e entrar</button></form></div><button data-act="nocode">Usar sem código</button>
  <h2>Já tenho uma cópia</h2><div class="card"><input type="file" data-import accept=".json,application/json"></div>`;return}
 if(!box.enc){S=Object.assign(defaults(),box.data);return go('home')}
 $('#view').innerHTML=`<h2>Organização da Casa</h2><div class="card"><form data-form="unlock"><label class="f">Código<input name="a" type="password" required autocomplete="current-password"></label><button class="pri">Entrar</button></form></div>`}

/* ---------- componentes ---------- */
function get(p){return p.split('|').reduce((o,k)=>o?.[k],S)}
function set(p,v){const k=p.split('|'),last=k.pop();let o=S;for(const s of k)o=o[s]??(o[s]={});o[last]=v}
const inp=(p,attrs='')=>`<input type="text" data-bind="${esc(p)}" value="${esc(get(p))}" ${attrs}>`;
const area=p=>`<textarea data-bind="${esc(p)}">${esc(get(p))}</textarea>`;
const box=p=>`<input type="checkbox" data-bind="${esc(p)}" ${get(p)?'checked':''}>`;
const field=(t,h)=>`<label class="f">${esc(t)}${h}</label>`;
const del=(list,id)=>`<button type="button" class="x fix" data-act="del" data-list="${esc(list)}" data-id="${esc(id)}" aria-label="Apagar">✕</button>`;
const adder=(list,ph)=>`<form class="row" data-form="add" data-list="${esc(list)}"><input type="text" name="t" placeholder="${esc(ph)}" required><button class="fix" aria-label="Juntar">+</button></form>`;
const editList=(list,ok,ph)=>get(list).map((x,i)=>`<div class="chk">${ok?box(ok+'|'+x.id):''}${inp(list+'|'+i+'|t')}${del(list,x.id)}</div>`).join('')+adder(list,ph);
const weekNav=()=>`<div class="row"><button class="fix" data-act="week" data-n="-7">‹</button><b style="text-align:center">${short(week)} – ${short(addDays(week,6))}</b><button class="fix" data-act="week" data-n="7">›</button></div><p></p>`;
const monthNav=()=>`<div class="row"><button class="fix" data-act="month" data-n="-1">‹</button><b style="text-align:center">${parse(month+'-15').toLocaleDateString('pt-PT',{month:'long',year:'numeric'})}</b><button class="fix" data-act="month" data-n="1">›</button></div>`;
const dayChips=()=>`<div class="chips">${DAYS.map((d,i)=>`<button class="${i===day?'on':''}" data-act="day" data-n="${i}">${d} ${parse(addDays(week,i)).getDate()}</button>`).join('')}</div>`;
const weekGrid=p=>`<div class="days">${DAYS.map((d,i)=>`<label>${d}${box(p+'|'+i)}</label>`).join('')}</div>`;
const W=()=>'weeks|'+week, M=()=>'months|'+month;
/* um mês novo herda os valores previstos do mês anterior mais recente */
function ensureMonth(){if(S.months[month])return;
 const prev=Object.keys(S.months).filter(m=>m<month).sort().pop(),p=S.months[prev]||{};
 const copy=o=>Object.fromEntries(Object.entries(o||{}).map(([k,v])=>[k,{p:v.p||''}]));
 S.months[month]={inc:copy(p.inc),fix:copy(p.fix),vari:copy(p.vari),varBudget:p.varBudget||''}}
const monthExp=()=>S.expenses.filter(e=>e.date.startsWith(month));
const sumCat=c=>monthExp().filter(e=>e.cat===c).reduce((a,e)=>a+num(e.val),0);
function totals(){const m=S.months[month]||{};const s=(o,list,f)=>list.reduce((a,c)=>a+num(o?.[c]?.[f]),0);
 const spent=monthExp().reduce((a,e)=>a+num(e.val),0);
 const t={incP:s(m.inc,INCOME,'p'),incR:s(m.inc,INCOME,'r'),fixP:s(m.fix,FIXED,'p'),fixR:s(m.fix,FIXED,'r'),varP:s(m.vari,CATS,'p'),varR:spent};
 t.outP=t.fixP+t.varP;t.outR=t.fixR+t.varR;t.bal=t.incR-t.outR;t.pct=t.incR?Math.round(num(m.saved)/t.incR*100):0;return t}
const optName=id=>{for(const g in S.options){const o=S.options[g].find(x=>x.id===id);if(o)return o.t}return ''};
function pick(p,groups,label){const v=get(p)||'';
 return field(label,`<select data-bind="${esc(p)}"><option value="">—</option>${[...groups].map(g=>`<optgroup label="${GROUPS[g]}">${S.options[g].map(o=>`<option value="${esc(o.id)}" ${o.id===v?'selected':''}>${esc(o.id)} · ${esc(o.t)}</option>`).join('')}</optgroup>`).join('')}</select>`)}
function alerts(){const today=iso(new Date()),soon=addDays(today,30);
 return S.pantry.map(x=>{const a=[];if(x.val&&x.val<today)a.push('fora de validade');else if(x.val&&x.val<=soon)a.push('validade a terminar');
  if(x.min!==''&&x.min!=null&&num(x.qty)<num(x.min))a.push('em falta');return{x,a}}).filter(r=>r.a.length)}
function addShop(name,sec){name=String(name||'').trim();if(!name||S.shop.some(s=>!s.ok&&s.t.toLowerCase()===name.toLowerCase()))return 0;S.shop.push({id:uid(),t:name,sec,ok:false});return 1}

/* ---------- páginas ---------- */
const PAGES={
 pantry:['Despensa',()=>`${alerts().length?`<div class="card">${alerts().map(r=>`<div>${esc(r.x.name)} <span class="warn">${r.a.join(' · ')}</span></div>`).join('')}<p><button data-act="missing">Juntar em falta às compras</button></p></div>`:''}
  <button class="pri" data-act="newProduct">+ Produto</button><p></p>
  ${S.pantry.map((x,i)=>{const p='pantry|'+i+'|';return `<details class="card" ${x.name?'':'open'}><summary>${esc(x.name||'Novo produto')} <span class="mut">${x.qty?'× '+esc(x.qty):''} ${x.val?'· '+short(x.val):''}</span></summary>
   ${field('Produto',inp(p+'name'))}${field('Categoria',inp(p+'cat','list="cats"'))}<div class="row">${field('Qtd.',inp(p+'qty','inputmode="decimal"'))}${field('Mínimo',inp(p+'min','inputmode="decimal"'))}</div>
   ${field('Validade',`<input type="date" data-bind="${p}val" value="${esc(x.val)}">`)}${field('Local',inp(p+'loc'))}<button data-act="del" data-list="pantry" data-id="${esc(x.id)}">Apagar produto</button></details>`}).join('')}
  <datalist id="cats">${['Massas e arroz','Conservas','Cereais','Farinhas e açúcar','Óleos e temperos','Bebidas','Snacks'].map(c=>`<option value="${c}">`).join('')}</datalist>
  <h2>Básicos a ter sempre</h2><div class="card">${editList('basics','basicsOk','Novo básico')}</div><h2>Notas</h2>${area('pantryNotes')}`],
 cup:['Armários',()=>`<button class="pri" data-act="newCup">+ Armário</button><p></p>${S.cupboards.map((c,i)=>{const p='cupboards|'+i+'|';return `<details class="card" ${c.name?'':'open'}><summary>${esc(c.name||'Novo armário')}</summary>
   ${field('Armário / divisão',inp(p+'name'))}${field('Data',`<input type="date" data-bind="${p}date" value="${esc(c.date)}">`)}
   ${c.shelves.map((s,j)=>`<h2>${esc(s.n)}</h2>${field('Conteúdo',inp(p+'shelves|'+j+'|content'))}${field('Etiqueta',inp(p+'shelves|'+j+'|label'))}<label class="chk">${box(p+'shelves|'+j+'|done')} Arrumado</label>`).join('')}
   <h2>Passos de arrumação</h2>${STEPS.map((s,j)=>`<label class="chk">${box(p+'steps|'+j)} ${s}</label>`).join('')}
   <h2>Triagem</h2>${field('Ficar',area(p+'keep'))}${field('Doar / vender',area(p+'give'))}${field('Deitar fora',area(p+'bin'))}
   <button data-act="del" data-list="cupboards" data-id="${esc(c.id)}">Apagar armário</button></details>`}).join('')}`],
 daily:['Rotina diária',()=>weekNav()+Object.keys(S.daily).map(g=>`<h2>${g}</h2>${S.daily[g].map((t,i)=>`<div class="card"><div class="row">${inp('daily|'+g+'|'+i+'|t')}${del('daily|'+g,t.id)}</div>${weekGrid(W()+'|daily|'+t.id)}</div>`).join('')}${adder('daily|'+g,'Nova tarefa')}`).join('')+`<h2>Notas</h2>${area(W()+'|dailyNotes')}`],
 weekly:['Rotina semanal',()=>weekNav()+dayChips()+`<div class="card">${field('Foco do dia',inp('weekly|'+day+'|focus'))}${editList('weekly|'+day+'|tasks',W()+'|weekly','Nova tarefa')}</div><h2>Extras da semana</h2><div class="card">${[0,1,2].map(i=>`<div class="chk">${box(W()+'|extraOk|'+i)}${inp(W()+'|extra|'+i)}</div>`).join('')}</div><h2>Notas</h2>${area(W()+'|weeklyNotes')}`],
 monthly:['Rotina mensal',()=>monthNav()+S.monthly.map((r,i)=>`<h2>${esc(r.name)}</h2><div class="card">${editList('monthly|'+i+'|tasks',M()+'|done','Nova tarefa')}</div>`).join('')+`<h2>Foco de cada semana</h2><div class="card">${[1,2,3,4].map(n=>field('Semana '+n,inp(M()+'|focus|'+n))).join('')}</div>`],
 meals:['Refeições',()=>{const p=W()+'|meals|'+day+'|';return weekNav()+field('Quantas pessoas',inp(W()+'|people','inputmode="numeric"'))+dayChips()+`<div class="card">
  ${field('Pequeno-almoço',inp('base|pa'))}${field('Lanche da manhã',inp('base|lm'))}${pick(p+'lunch','CPVM','Almoço · prato')}${pick(p+'side','A','Almoço · acompanhamento')}${field('Lanche da tarde',inp('base|lt'))}${pick(p+'soup','S','Jantar · sopa')}${pick(p+'dinner','CPVM','Jantar · prato')}${pick(p+'dessert','D','Sobremesa')}</div>
  <h2>Preparar com antecedência</h2>${area(W()+'|prep')}<h2>Ingredientes a comprar (um por linha)</h2>${area(W()+'|ingredients')}<p><button data-act="toShop">Enviar para a lista de compras</button></p>`}],
 options:['Opções de refeições',()=>`<div class="chips">${Object.keys(GROUPS).map(g=>`<button class="${g===group?'on':''}" data-act="group" data-n="${g}">${g} · ${GROUPS[g]}</button>`).join('')}</div>
  <div class="card">${S.options[group].map((o,i)=>`<div class="row"><span class="fix mut">${esc(o.id)}</span>${inp('options|'+group+'|'+i+'|t')}${del('options|'+group,o.id)}</div>`).join('')}${adder('options|'+group,'Novo prato')}</div>`],
 shop:['Lista de compras',()=>`<div class="card"><form data-form="shop">${field('Artigo','<input type="text" name="t" required>')}${field('Secção',`<select name="sec">${SECS.map(s=>`<option ${s===lastSec?'selected':''}>${s}</option>`).join('')}</select>`)}<button class="pri">Juntar</button></form></div>
  ${SECS.map(sec=>{const items=S.shop.map((x,i)=>({x,i})).filter(r=>r.x.sec===sec);return items.length?`<h2>${sec}</h2><div class="card">${items.map(({x,i})=>`<div class="chk ${x.ok?'done':''}">${box('shop|'+i+'|ok')}${inp('shop|'+i+'|t')}${del('shop',x.id)}</div>`).join('')}</div>`:''}).join('')}
  <button data-act="clearShop">Remover os já comprados</button><h2>Esta ida às compras</h2><div class="card">${field('Loja',inp('store'))}${field('Orçamento previsto (€)',inp('shopBudget','inputmode="decimal"'))}${field('Total pago (€)',inp('shopPaid','inputmode="decimal"'))}<button data-act="paid">Registar como despesa de hoje</button></div>`],
 budget:['Orçamento mensal',()=>{ensureMonth();const rows=(k,list)=>list.map(c=>`<div class="bud"><span>${c}</span>${inp(M()+'|'+k+'|'+c+'|p','inputmode="decimal" aria-label="Previsto"')}${k==='vari'?`<output>${money(sumCat(c))}</output>`:inp(M()+'|'+k+'|'+c+'|r','inputmode="decimal" aria-label="Real"')}</div>`).join('');
  const head=t=>`<h2>${t}</h2><div class="card"><div class="bud mut"><span></span><span>Previsto</span><span>Real</span></div>`;
  return monthNav()+head('Rendimentos')+rows('inc',INCOME)+'</div>'+head('Despesas fixas')+rows('fix',FIXED)+'</div>'+head('Despesas variáveis')+rows('vari',CATS)+'<p class="mut">O valor real vem do Registo de despesas.</p></div>'+
  `<h2>Poupança e objetivos</h2><div class="card">${S.goals.map((g,i)=>`<div class="row">${inp('goals|'+i+'|t')}${del('goals',g.id)}</div><div class="row">${field('Meta (€)',inp('goals|'+i+'|goal','inputmode="decimal"'))}${field('Poupado (€)',inp('goals|'+i+'|have','inputmode="decimal"'))}</div>`).join('')}${adder('goals','Novo objetivo')}</div>
  <h2>Resumo</h2><div class="card">${field('Poupança do mês (€)',inp(M()+'|saved','inputmode="decimal"'))}<div id="totals">${totalsHTML()}</div></div>`}],
 expenses:['Registo de despesas',()=>{ensureMonth();const list=monthExp().sort((a,b)=>b.date.localeCompare(a.date));
  return monthNav()+`<p></p><div class="card"><form data-form="expense">${field('Data',`<input type="date" name="date" required value="${month===iso(new Date()).slice(0,7)?iso(new Date()):month+'-01'}">`)}${field('Descrição','<input type="text" name="desc" required>')}
  ${field('Categoria',`<select name="cat">${CATS.map(c=>`<option>${c}</option>`).join('')}</select>`)}${field('Pagamento','<select name="pay"><option>Cartão</option><option>Numerário</option><option>MB Way</option><option>Transferência</option></select>')}${field('Valor (€)','<input type="text" name="val" inputmode="decimal" required>')}<button class="pri">Registar</button></form></div>
  ${list.map(e=>`<div class="card row"><div>${esc(e.desc)}<div class="mut">${short(e.date)} · ${esc(e.cat)} · ${esc(e.pay)}</div></div><b class="fix">${money(num(e.val))}</b>${del('expenses',e.id)}</div>`).join('')}
  <h2>Resumo por categoria</h2><div class="card">${CATS.filter(sumCat).map(c=>`<div class="sum"><span>${c}</span><span>${money(sumCat(c))}</span></div>`).join('')}<div class="sum"><b>Total</b><b>${money(totals().varR)}</b></div></div>
  ${field('Orçamento variável (€)',inp(M()+'|varBudget','inputmode="decimal"'))}<h2>Notas e metas do mês</h2>${area(M()+'|notes')}`}],
 family:['Tarefas da família',()=>weekNav()+S.family.map((t,i)=>`<div class="card"><div class="row">${inp('family|'+i+'|t')}${del('family',t.id)}</div>${inp('family|'+i+'|who','placeholder="Responsável"')}${weekGrid(W()+'|family|'+t.id)}</div>`).join('')+adder('family','Nova tarefa')+`<h2>Notas</h2>${area(W()+'|familyNotes')}`],
 agenda:['Agenda da família',()=>weekNav()+dayChips()+`<div class="card">${['Manhã','Tarde','Noite'].map((t,i)=>field(t,area(W()+'|agenda|'+day+'|'+i))).join('')}</div>
  <h2>Compromissos importantes</h2>${area(W()+'|important')}<h2>Aniversários e datas</h2>${area(W()+'|birthdays')}<h2>Lembretes e contas a pagar</h2><div class="card">${[0,1,2,3].map(i=>`<div class="chk">${box(W()+'|remOk|'+i)}${inp(W()+'|rem|'+i)}</div>`).join('')}</div>`],
 pdf:['Exportar PDF',()=>`<div class="card"><label class="chk"><input type="checkbox" data-pdfblank ${pdfBlank?'checked':''}> Folhas em branco, para preencher à mão</label>
  <p class="mut">Desligado, as folhas levam os seus dados da semana e do mês abaixo. O PDF não é cifrado: partilhe-o só com quem quiser.</p>${weekNav()}${monthNav()}</div>
  <div class="card">${SHEETS.map((n,i)=>`<label class="chk"><input type="checkbox" data-sheet="${i}" ${pdfSel.has(i)?'checked':''}> ${String(i+1).padStart(2,'0')} · ${n}</label>`).join('')}<p><button data-act="all">Todas / nenhuma</button></p></div>
  <button class="pri" data-act="makePdf">Criar PDF</button>`],
 settings:['Definições e segurança',()=>`<h2>Cópia de segurança</h2><div class="card"><p class="mut">${key?'O ficheiro fica cifrado com o seu código atual.':'Atenção: sem código, o ficheiro não é cifrado.'} Última: ${S.lastBackup?short(S.lastBackup):'nunca'}.</p><button class="pri" data-act="export">Guardar cópia</button><h2>Restaurar</h2><input type="file" data-import accept=".json,application/json"></div>
  <h2>Código</h2><div class="card"><form data-form="recode">${field('Novo código (mínimo 6 caracteres)','<input name="a" type="password" minlength="6" required autocomplete="new-password">')}${field('Repetir','<input name="b" type="password" required autocomplete="new-password">')}<button>Definir código</button></form>${key?'<p><button data-act="lockNow">Bloquear agora</button></p>':''}</div>
  <h2>Apagar</h2><div class="card"><button data-act="wipe">Apagar todos os dados</button></div>`]
};
function totalsHTML(){const t=totals();return [['Total rendimentos',money(t.incR)+' (previsto '+money(t.incP)+')'],['Total despesas',money(t.outR)+' (previsto '+money(t.outP)+')'],['Saldo do mês',money(t.bal)],['% poupado',t.pct+'%']].map(([a,b])=>`<div class="sum"><span>${a}</span><b>${b}</b></div>`).join('')}
function home(){const now=new Date(),d=(now.getDay()+6)%7,w=S.weeks[monday(now)]||{},ml=w.meals?.[d]||{},ag=w.agenda?.[d]||{};
 const n={pantry:alerts().length?alerts().length+' alerta(s)':S.pantry.length+' produtos',shop:S.shop.filter(s=>!s.ok).length+' por comprar'};
 return `<div class="card"><b>${now.toLocaleDateString('pt-PT',{weekday:'long',day:'numeric',month:'long'})}</b><div>Foco de hoje: ${esc(S.weekly[d].focus)}</div>
  ${ml.lunch?`<div>Almoço: ${esc(optName(ml.lunch))}</div>`:''}${ml.dinner?`<div>Jantar: ${esc(optName(ml.dinner))}</div>`:''}${Object.values(ag).filter(Boolean).map(a=>`<div>• ${esc(a)}</div>`).join('')}</div>
  <div class="grid">${Object.entries(PAGES).filter(([k])=>k!=='settings').map(([k,v])=>`<button class="tile" data-act="go" data-n="${k}"><b>${v[0]}</b><span>${n[k]||''}</span></button>`).join('')}</div>`}
function render(){if(!S)return;$('#top').hidden=false;$('#back').style.visibility=page==='home'?'hidden':'visible';
 $('#title').textContent=page==='home'?'Organização da Casa':PAGES[page][0];
 const open=[...document.querySelectorAll('details')].map(d=>d.open),same=$('#view').dataset.page===page;
 $('#view').innerHTML=page==='home'?home():PAGES[page][1]();$('#view').dataset.page=page;
 if(same){const ds=document.querySelectorAll('details');if(ds.length===open.length)ds.forEach((d,i)=>d.open=open[i])}}
function go(p){page=p;render();scrollTo(0,0)}

/* ---------- eventos ---------- */
document.addEventListener('input',e=>{const el=e.target,p=el.dataset?.bind;if(!S)return;
 if(el.hasAttribute('data-pdfblank')){pdfBlank=el.checked;return}
 if(el.dataset.sheet){el.checked?pdfSel.add(+el.dataset.sheet):pdfSel.delete(+el.dataset.sheet);return}
 if(!p)return;
 set(p,el.type==='checkbox'?el.checked:el.value);
 if(el.type==='checkbox'&&p.startsWith('shop|'))el.closest('.chk').classList.toggle('done',el.checked);
 if($('#totals'))$('#totals').innerHTML=totalsHTML();save()});
document.addEventListener('change',async e=>{const f=e.target.files?.[0];if(!f||!e.target.matches('[data-import]'))return;
 const input=e.target;
 try{const b=JSON.parse(await f.text());if(b.app!=='casa')throw 0;
  let data=b.data,k=null,s=null;
  if(b.enc){const code=await askCode('Código desta cópia');if(code===null)return;s=unb64(b.salt);k=await derive(code,s);data=await open_(b,k)}
  if(!data||!Array.isArray(data.pantry)||!data.weeks)throw 0;
  if(stored()&&!confirm('Substituir todos os dados atuais por esta cópia?'))return;
  S=Object.assign(defaults(),data);key=k;salt=s;await save();go('home');toast('Cópia restaurada')
 }catch(err){toast('Ficheiro inválido ou código errado')}finally{input.value=''}});
function askCode(title){return new Promise(res=>{const d=document.createElement('dialog');d.className='card';
 d.innerHTML=`<form method="dialog">${field(title,'<input type="password" name="c">')}<button value="ok" class="pri">OK</button> <button value="no">Cancelar</button></form>`;
 document.body.append(d);d.addEventListener('close',()=>{res(d.returnValue==='ok'?d.querySelector('input').value:null);d.remove()});d.showModal()})}
document.addEventListener('submit',async e=>{const f=e.target,type=f.dataset.form;if(!type||type==='plan')return;e.preventDefault();const v=Object.fromEntries(new FormData(f));
 if(type==='setup'||type==='recode'){if(v.a!==v.b)return toast('Os códigos não coincidem');
  const s=crypto.getRandomValues(new Uint8Array(16)),k=await derive(v.a,s);salt=s;key=k;if(type==='setup')S=defaults();await save();toast('Código definido');return go('home')}
 if(type==='unlock'){const b=stored();try{const s=unb64(b.salt),k=await derive(v.a,s),data=await open_(b,k);salt=s;key=k;S=Object.assign(defaults(),data);go('home')}catch(err){toast('Código errado');f.reset()}return}
 if(type==='add'){const list=f.dataset.list,arr=get(list);if(!v.t.trim())return;let id=uid();
  if(list.startsWith('options|')){const g=list.split('|')[1];id=g+String(Math.max(0,...arr.map(o=>+o.id.slice(1)||0))+1).padStart(2,'0')}
  arr.push({id,t:v.t.trim()})}
 if(type==='shop'){lastSec=v.sec;if(!addShop(v.t,v.sec))toast('Já está na lista')}
 if(type==='expense'){if(num(v.val)<=0)return toast('Valor inválido');S.expenses.push({id:uid(),...v});month=v.date.slice(0,7);toast('Despesa registada')}
 save();render()});
document.addEventListener('click',async e=>{const b=e.target.closest('button');if(!b)return;
 if(b.id==='back')return go('home');if(b.id==='lock')return go('settings');
 const a=b.dataset.act,n=b.dataset.n;if(!a)return;
 if(a==='nocode'){if(!confirm('Sem código, quem desbloquear o telemóvel consegue ver os dados. Continuar?'))return;key=null;S=defaults();await save();return go('home')}
 if(a==='go')return go(n);
 if(a==='week')week=addDays(week,+n);
 if(a==='month'){const d=parse(month+'-15');d.setMonth(d.getMonth()+ +n);month=iso(d).slice(0,7)}
 if(a==='day')day=+n;if(a==='group')group=n;
 if(a==='del'){if(!confirm('Apagar?'))return;const arr=get(b.dataset.list),i=arr.findIndex(x=>x.id===b.dataset.id);if(i>-1)arr.splice(i,1)}
 if(a==='newProduct')S.pantry.unshift({id:uid(),name:'',cat:'',qty:'',min:'',val:'',loc:''});
 if(a==='newCup')S.cupboards.unshift({id:uid(),name:'',date:iso(new Date()),shelves:['Prateleira 1','Prateleira 2','Prateleira 3','Prateleira 4','Prateleira 5','Gaveta 1','Gaveta 2','Porta / chão'].map(n=>({n}))});
 if(a==='newProduct'||a==='newCup'){save();$('#view').dataset.page='';return render()}
 if(a==='missing'){const c=alerts().filter(r=>r.a.includes('em falta')).reduce((t,r)=>t+addShop(r.x.name,'Mercearia'),0);toast(c+' artigo(s) juntos às compras')}
 if(a==='toShop'){const c=String(get(W()+'|ingredients')||'').split('\n').reduce((t,l)=>t+addShop(l,'Outros / lembretes'),0);toast(c+' artigo(s) juntos às compras')}
 if(a==='clearShop'){if(!confirm('Remover os artigos já comprados?'))return;S.shop=S.shop.filter(x=>!x.ok)}
 if(a==='paid'){if(num(S.shopPaid)<=0)return toast('Escreva primeiro o total pago');S.expenses.push({id:uid(),date:iso(new Date()),desc:'Compras'+(S.store?' · '+S.store:''),cat:'Supermercado',pay:'Cartão',val:S.shopPaid});S.shopPaid='';toast('Despesa registada')}
 if(a==='export'){S.lastBackup=iso(new Date());await save();
  const file=new File([localStorage.getItem(KEY)],'casa-copia-'+iso(new Date())+'.json',{type:'application/json'});
  await share(file);return render()}
 if(a==='all'){pdfSel=new Set(pdfSel.size===12?[]:Array(12).keys());return render()}
 if(a==='makePdf'){if(!pdfSel.size)return toast('Escolha pelo menos uma folha');
  try{const doc=buildPDF([...pdfSel].sort((x,y)=>x-y),pdfBlank);
   return share(new File([doc.output('arraybuffer')],'organizacao-casa-'+iso(new Date())+'.pdf',{type:'application/pdf'}))}
  catch(err){console.error(err);return toast('Não foi possível criar o PDF')}}
 if(a==='lockNow')return gate();
 if(a==='wipe'){if(!confirm('Apagar TODOS os dados deste telemóvel?')||!confirm('Tem a certeza? Não há volta.'))return;await chain;S=null;localStorage.removeItem(KEY);Object.keys(PHOTOS).forEach(k=>photoStore.del(k));return gate()}
 save();render()});
document.addEventListener('visibilitychange',()=>{if(document.hidden)hiddenAt=Date.now();else if(key&&S&&Date.now()-hiddenAt>120000)gate()});

/* ---------- fotografias ---------- */
const P='https://www.pexels.com/photo/';
const PHOTOS={home:['cozy-living-room-interior-with-beige-sofa-and-throw-30350495','minimalist-beige-living-room-with-flowers-32922278','cozy-living-room-with-beige-sofa-and-floor-lamp-33679009'],
 pantry:['clear-glass-jars-on-white-wooden-shelf-4112620','dry-goods-in-glass-containers-on-a-shelf-8580727','glass-jars-on-a-wooden-shelf-in-a-kitchen-6654122'],
 cup:['clothes-on-shelves-19224081','clothes-and-books-in-a-wooden-shelf-11739279','wardrobe-with-clothes-and-shoes-17386986'],
 daily:['a-bedroom-in-the-morning-17371465','cozy-minimalist-bedroom-with-soft-morning-light-31145679','morning-sunlight-streaming-on-bed-linen-31145680'],
 weekly:['natural-soap-and-brush-on-folded-towels-4210373','stack-of-natural-soap-brush-and-towels-4210374','hemp-washcloth-and-cotton-pads-in-braided-jute-basket-6634678'],
 monthly:['set-of-beige-towels-on-hooks-in-bathroom-4238996','stack-of-light-beige-towels-on-white-stool-4210372','beige-bathroom-with-sinks-and-toilet-7546315'],
 meals:['modern-neutral-living-and-dining-interior-design-41491641','a-dining-table-and-chairs-near-the-kitchen-cabinets-8134987','kitchen-interior-with-beige-furniture-7533760'],
 options:['raw-ingredients-and-a-knife-5337828','food-ingredients-on-the-table-5971874','fresh-vegetables-on-a-wooden-cutting-board-38540172'],
 shop:['overhead-shot-of-groceries-in-a-bag-7363077','fresh-produce-with-green-eco-friendly-bag-33366965','grocery-items-on-metal-basket-7879835'],
 budget:['white-notebook-on-the-table-5466798','laptop-and-notepad-beside-a-cup-of-coffee-on-table-8850629','laptop-notebook-office-pen-7594479'],
 expenses:['notebook-beside-a-leather-wallet-8062363','brown-leather-bifold-wallet-on-white-table-8062357','a-person-holding-a-calculator-while-writing-on-a-notepad-5915292'],
 family:['modern-living-room-with-beige-sofas-39590350','elegant-living-room-with-beige-sofa-and-decor-30330469','cozy-minimalist-living-room-with-neutral-decor-35373125'],
 agenda:['flatlay-photo-of-weekly-planner-6690924','photo-of-planner-and-writing-materials-760716','modern-desk-setup-with-weekly-planner-33136468']};
let photoStore={get:id=>{try{return localStorage.getItem('casa.foto.'+id)}catch(e){return null}},set:(id,v)=>localStorage.setItem('casa.foto.'+id,v),del:id=>localStorage.removeItem('casa.foto.'+id)};
function shrink(file){return new Promise((ok,no)=>{const url=URL.createObjectURL(file),img=new Image();
 img.onload=()=>{const k=Math.min(1,900/Math.max(img.width,img.height)),c=document.createElement('canvas');c.width=img.width*k;c.height=img.height*k;c.getContext('2d').drawImage(img,0,0,c.width,c.height);URL.revokeObjectURL(url);ok(c.toDataURL('image/jpeg',.72))};
 img.onerror=()=>{URL.revokeObjectURL(url);no()};img.src=url})}

/* ---------- temporizador ---------- */
const T={total:900,left:900,end:0,label:'Arrumar 15 minutos',audio:null,wake:null};
const clock=s=>String(Math.floor(s/60)).padStart(2,'0')+':'+String(s%60).padStart(2,'0');
const remaining=()=>T.end?Math.max(0,Math.ceil((T.end-Date.now())/1000)):T.left;
const ringOffset=()=>(565.5*(1-remaining()/T.total)).toFixed(1);
function setTimer(min,label){T.total=T.left=Math.round(min*60);T.end=0;if(label)T.label=label;release()}
function release(){T.wake?.release?.().catch(()=>{});T.wake=null}
function startTimer(){if(!T.left)T.left=T.total;T.end=Date.now()+T.left*1000;
 try{T.audio=T.audio||new (window.AudioContext||window.webkitAudioContext)();T.audio.resume()}catch(e){}
 navigator.wakeLock?.request('screen').then(w=>T.wake=w).catch(()=>{})}
function beep(){navigator.vibrate?.([300,150,300]);const a=T.audio;if(!a)return;[0,.6,1.2].forEach(t=>{const o=a.createOscillator(),g=a.createGain();o.frequency.value=528;o.connect(g);g.connect(a.destination);g.gain.setValueAtTime(.25,a.currentTime+t);g.gain.exponentialRampToValueAtTime(.001,a.currentTime+t+.5);o.start(a.currentTime+t);o.stop(a.currentTime+t+.5)})}
setInterval(()=>{if(!T.end)return;const left=remaining();
 if(!left){T.end=0;T.left=0;release();beep();toast('Tempo terminado: '+T.label);if(page==='timer'&&S)render();return}
 const n=$('#time');if(n){n.textContent=clock(left);$('#ring').style.strokeDashoffset=ringOffset()}},500);

/* ---------- plano do dia ---------- */
const selDate=()=>addDays(week,day);
function planItems(){const d=selDate(),w='weeks|'+week,out=[];
 (S.plan[d]||[]).forEach((x,i)=>out.push({id:x.id,t:x.t,sub:'Só neste dia',done:'plan|'+d+'|'+i+'|done',time:'plan|'+d+'|'+i+'|time',own:true}));
 Object.entries(S.daily).forEach(([g,l])=>l.forEach(x=>out.push({id:x.id,t:x.t,sub:g,done:w+'|daily|'+x.id+'|'+day,time:'times|'+x.id})));
 S.weekly[day].tasks.forEach(x=>out.push({id:x.id,t:x.t,sub:S.weekly[day].focus,done:w+'|weekly|'+x.id,time:'times|'+x.id}));
 const rank={'Manhã':'12:00a','Tarde':'18:00a','Noite':'23:00a'};
 return out.map(x=>({...x,k:get(x.time)||rank[x.sub]||'24:00'})).sort((a,b)=>a.k.localeCompare(b.k))}
let editTimes=false,allTasks=false;
home=function(){const d=selDate(),items=planItems(),done=items.filter(x=>get(x.done)).length,pct=items.length?Math.round(done/items.length*100):0;
 const w=S.weeks[week]||{},ml=w.meals?.[day]||{},ag=(w.agenda?.[day]||{}),today=iso(new Date());
 const extras=[ml.lunch&&'Almoço: '+optName(ml.lunch),ml.dinner&&'Jantar: '+optName(ml.dinner),...Object.values(ag)].filter(Boolean);
 return `<div class="row head"><div><div class="mut">${d===today?'Hoje':'Dia escolhido'}</div><h3>${parse(d).toLocaleDateString('pt-PT',{weekday:'long',day:'numeric',month:'long'})}</h3></div></div>
 <div class="strip"><button class="arrow" data-x="shift" data-n="-7" aria-label="Semana anterior">‹</button>${DAYS.map((n,i)=>`<button class="${i===day?'on':''}" data-x="pickday" data-n="${i}">${n}<b>${parse(addDays(week,i)).getDate()}</b></button>`).join('')}<button class="arrow" data-x="shift" data-n="7" aria-label="Semana seguinte">›</button></div>
 ${d!==today?'<p><button data-x="today">Voltar a hoje</button></p>':''}
 <div class="card plan"><div class="row"><h3>Plano do dia</h3><button class="fix" data-x="hours">${editTimes?'Concluído':'Definir horas'}</button></div>
  <div class="mut">${done} de ${items.length} feitas · ${pct}%</div><div class="bar"><i style="width:${pct}%"></i></div>
  ${(allTasks||editTimes?items:items.slice(0,6)).map(x=>`<div class="item ${get(x.done)?'done':''}"><input type="checkbox" data-bind="${esc(x.done)}" ${get(x.done)?'checked':''} aria-label="Feita">
   <div><div class="t">${esc(x.t)}</div><div class="mut">${esc(x.sub)}</div></div>
   ${editTimes?`<input type="time" data-bind="${esc(x.time)}" value="${esc(get(x.time))}">`:`<span class="mut">${esc(get(x.time))}</span>`}
   <button class="x" data-x="time-task" data-t="${esc(x.t)}" aria-label="Temporizar">▷</button>${x.own?`<button class="x" data-x="delplan" data-n="${esc(x.id)}" aria-label="Apagar">✕</button>`:''}</div>`).join('')}
  ${items.length>6&&!editTimes?`<p><button data-x="all">${allTasks?'Ver menos':'Ver as '+items.length+' tarefas'}</button></p>`:''}
  <form class="row" data-form="plan"><input type="text" name="t" placeholder="Nova tarefa para este dia" required><input class="fix" type="time" name="time" aria-label="Hora"><button class="fix" aria-label="Juntar">+</button></form></div>
 ${extras.length?`<div class="card">${extras.map(e=>`<div>${esc(e)}</div>`).join('')}</div>`:''}
 <div class="grid">${Object.entries(PAGES).filter(([k])=>k!=='settings').map(([k,v])=>`<button class="tile" data-act="go" data-n="${k}">${photoStore.get(k)?`<img alt="" src="${photoStore.get(k)}">`:''}<b>${v[0]}</b></button>`).join('')}</div>`};
PAGES.timer=['Temporizador',()=>`<div class="card center"><h3>${esc(T.label)}</h3>
 <div class="dial"><svg viewBox="0 0 200 200" aria-hidden="true"><circle cx="100" cy="100" r="90" class="trk"/><circle id="ring" cx="100" cy="100" r="90" class="val" style="stroke-dashoffset:${ringOffset()}"/></svg><div id="time">${clock(remaining())}</div></div>
 <div class="row"><button class="pri" data-x="toggle">${T.end?'Pausa':'Começar'}</button><button data-x="reset">Repor</button></div>
 <div class="chips">${[5,10,15,25,45].map(m=>`<button data-x="preset" data-n="${m}">${m} min</button>`).join('')}</div>
 <form class="row" data-form="timer"><input type="number" name="m" min="1" max="180" placeholder="Outros minutos" required><button class="fix">Definir</button></form>
 <p class="mut">Mantenha a app aberta: com o telemóvel bloqueado, o aviso sonoro pode não tocar.</p></div>`];
PAGES.photos=['Fotografias',()=>`<p class="mut">Para cada secção: veja as 3 opções no Pexels, guarde no telemóvel a que preferir e junte-a aqui. Ficam só na app e nunca vão para o PDF.</p>
 ${Object.entries(PHOTOS).map(([k,l])=>`<div class="card"><h3>${k==='home'?'Início':PAGES[k][0]}</h3>${photoStore.get(k)?`<img class="banner" alt="" src="${photoStore.get(k)}">`:''}
  <div class="row">${l.map((s,i)=>`<a class="btn" target="_blank" rel="noopener noreferrer" href="${P+s}/">Opção ${i+1}</a>`).join('')}</div>
  <label class="f">Juntar a foto escolhida<input type="file" accept="image/*" data-photo="${k}"></label>${photoStore.get(k)?`<button data-x="delphoto" data-n="${k}">Retirar foto</button>`:''}</div>`).join('')}`];
render=(base=>function(){base();if(!S)return;const src=PHOTOS[page]&&photoStore.get(page);
 if(src){const img=document.createElement('img');img.className='banner';img.alt='';img.src=src;$('#view').prepend(img)}})(render);
document.addEventListener('click',e=>{const b=e.target.closest('button[data-x]');if(!b||!S)return;const x=b.dataset.x,n=b.dataset.n;
 if(x==='pickday')day=+n;if(x==='shift')week=addDays(week,+n);
 if(x==='today'){week=monday(new Date());day=(new Date().getDay()+6)%7}
 if(x==='hours')editTimes=!editTimes;
 if(x==='all')allTasks=!allTasks;
 if(x==='time-task'){setTimer(15,b.dataset.t);return go('timer')}
 if(x==='delplan'){if(!confirm('Apagar?'))return;S.plan[selDate()]=S.plan[selDate()].filter(i=>i.id!==n);save()}
 if(x==='toggle'){if(T.end){T.left=remaining();T.end=0;release()}else startTimer()}
 if(x==='reset')setTimer(T.total/60);if(x==='preset')setTimer(+n,'Arrumar '+n+' minutos');
 if(x==='delphoto')photoStore.del(n);
 render()});
document.addEventListener('submit',e=>{const f=e.target,v=Object.fromEntries(new FormData(f));
 if(f.dataset.form==='timer'){setTimer(Math.min(180,Math.max(1,+v.m||15)),'Temporizador');render()}
 if(f.dataset.form==='plan'){e.stopImmediatePropagation();e.preventDefault();if(!v.t.trim())return;(S.plan[selDate()]??=[]).push({id:uid(),t:v.t.trim(),time:v.time,done:false});save();render()}},true);
document.addEventListener('change',async e=>{const el=e.target;
 if(el.dataset.photo){const f=el.files?.[0];if(!f)return;try{photoStore.set(el.dataset.photo,await shrink(f));render();toast('Fotografia guardada')}catch(err){toast('Não foi possível guardar a fotografia')}return}
 if(el.type==='checkbox'&&el.closest('.plan'))render()});

if(!window.crypto?.subtle){$('#view').textContent='Abra a app através de um endereço https://'}else{gate();navigator.storage?.persist?.();
 if('serviceWorker' in navigator&&location.protocol.startsWith('http'))navigator.serviceWorker.register('sw.js')}
