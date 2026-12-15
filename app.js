'use strict';
const KEY='casa.v1', DAYS=['Seg','Ter','Qua','Qui','Sex','Sáb','Dom'];
const L=s=>s.split(';').map((t,i)=>({id:'d'+i,t}));
const SECS=['Frutas e legumes','Talho e peixaria','Laticínios e frios','Padaria e pastelaria','Mercearia','Congelados e bebidas','Limpeza e higiene','Outros / lembretes'];
const CATS=['Supermercado','Restaurantes','Saúde e farmácia','Transportes','Roupa e calçado','Lazer e cultura','Casa e obras','Prendas e extras','Animais','Outras'];
const FIXED=['Renda / prestação','Condomínio','Água','Eletricidade','Gás','Internet, TV e telemóvel','Seguros','Impostos (IMI, IUC)','Escola, creche ou ATL','Empréstimos / crédito'];
const INCOME=['Salário 1','Salário 2','Subsídios e abonos','Outros rendimentos'];
const GROUPS={C:'Carne',P:'Peixe e marisco',V:'Vegetariano e ovos',M:'Massas e arroz',S:'Sopas',A:'Acompanhamentos',D:'Sobremesas'};
const STEPS=['Esvaziar o armário por completo','Limpar prateleiras e gavetas','Triar: ficar, doar ou deitar fora','Agrupar por categoria','Escolher organizadores','O mais usado, à altura dos olhos','Etiquetar caixas e prateleiras'];

const ING={'Frutas e legumes':'Alface;Tomate;Pepino;Cebola;Alho;Batata;Batata-doce;Cenoura;Curgete;Beringela;Pimento;Brócolos;Couve;Couve-flor;Espinafres;Grelos;Feijão-verde;Abóbora;Alho-francês;Cogumelos;Salsa;Coentros;Hortelã;Manjericão;Limão;Laranja;Maçã;Banana;Pera;Morangos;Uvas;Kiwi',
'Talho e peixaria':'Frango;Peru;Carne picada;Febras de porco;Entremeada;Bifanas;Fígado;Pato;Chouriço;Fiambre;Bacon;Salsichas;Bacalhau;Pescada;Salmão;Dourada;Atum fresco;Sardinhas;Cavala;Camarão;Tamboril',
'Laticínios e ovos':'Leite;Natas;Manteiga;Queijo ralado;Queijo fatiado;Ricotta;Iogurtes naturais;Iogurtes de sabores;Ovos',
'Padaria e pastelaria':'Pão;Pão ralado;Batata palha;Massa quebrada;Bolachas',
'Mercearia':'Arroz;Esparguete;Massa;Macarrão;Couscous;Flocos de aveia;Cereais;Farinha;Açúcar;Fermento;Feijão cozido;Grão cozido;Lentilhas;Atum em lata;Tomate pelado;Polpa de tomate;Milho em lata;Azeitonas;Leite de coco;Gelatina;Chocolate;Café;Chá;Cacau',
'Temperos e molhos':'Sal;Pimenta;Colorau;Cominhos;Orégãos;Louro;Noz-moscada;Canela;Caril;Azeite;Óleo;Vinagre;Vinho branco;Molho de soja;Mostarda;Maionese;Caldo de legumes',
'Congelados e bebidas':'Ervilhas congeladas;Legumes congelados;Peixe congelado;Tofu;Água;Sumo;Vinho'};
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
 weeks:{},months:{},expenses:[],plan:{},times:{},recipes:{},qty:{},unit:{},min:{},people:[{id:'p1',name:'Eu',code:'E',emoji:''}],events:[],birthdays:[],have:{},pcat:Object.fromEntries(Object.entries(ING).map(([c,l],ci)=>[c,l.split(';').map((t,i)=>({id:'i'+ci+'_'+i,t}))]))};
}

let S=null,key=null,salt=null,page='home',hiddenAt=0,lastSec='';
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
 const t={incP:s(m.inc,INCOME,'p'),incR:s(m.inc,INCOME,'r'),fixP:s(m.fix,FIXED,'p'),fixR:FIXED.reduce((a,c)=>a+sumCat(c),0),varP:s(m.vari,CATS,'p'),varR:CATS.reduce((a,c)=>a+sumCat(c),0)};
 t.outP=t.fixP+t.varP;t.outR=t.fixR+t.varR;t.bal=t.incR-t.outR;t.pct=t.incR?Math.round(num(m.saved)/t.incR*100):0;return t}
const optName=id=>{for(const g in S.options){const o=S.options[g].find(x=>x.id===id);if(o)return o.t}return ''};
function pick(p,groups,label){const v=get(p)||'';
 return field(label,`<select data-bind="${esc(p)}"><option value="">—</option>${[...groups].map(g=>`<optgroup label="${GROUPS[g]}">${S.options[g].map(o=>`<option value="${esc(o.id)}" ${o.id===v?'selected':''}>${esc(o.id)} · ${esc(o.t)}</option>`).join('')}</optgroup>`).join('')}</select>`)}
function alerts(){const today=iso(new Date()),soon=addDays(today,30);
 return S.pantry.map(x=>{const a=[];if(x.val&&x.val<today)a.push('fora de validade');else if(x.val&&x.val<=soon)a.push('validade a terminar');
  if(x.min!==''&&x.min!=null&&num(x.qty)<num(x.min))a.push('em falta');return{x,a}}).filter(r=>r.a.length)}
function addShop(name,sec,pid){name=String(name||'').trim();if(!name||S.shop.some(s=>!s.ok&&s.t.toLowerCase()===name.toLowerCase()))return 0;S.shop.push({id:uid(),t:name,sec,ok:false,...(pid?{pid}:{})});return 1}

/* ---------- páginas ---------- */
const PAGES={
 pantry:['Despensa',()=>`${alerts().length?`<div class="card">${alerts().map(r=>`<div>${esc(r.x.name)} <span class="warn">${r.a.join(' · ')}</span></div>`).join('')}<p><button data-act="missing">Juntar em falta às compras</button></p></div>`:''}
  <button class="pri" data-act="newProduct">+ Produto</button><p></p>
  ${S.pantry.map((x,i)=>{const p='pantry|'+i+'|';return `<details class="card" ${x.name?'':'open'}><summary>${esc(x.name||'Novo produto')} <span class="mut">${x.qty?'× '+esc(x.qty):''} ${x.val?'· '+short(x.val):''}</span></summary>
   ${field('Produto',inp(p+'name'))}${field('Categoria',inp(p+'cat','list="cats"'))}<div class="row">${field('Qtd.',inp(p+'qty','inputmode="decimal"'))}${field('Mínimo',inp(p+'min','inputmode="decimal"'))}</div>
   ${field('Validade',`<input type="date" data-bind="${p}val" value="${esc(x.val)}">`)}${field('Local',inp(p+'loc'))}<button data-act="del" data-list="pantry" data-id="${esc(x.id)}">Apagar produto</button></details>`}).join('')}
  <datalist id="cats">${['Massas e arroz','Conservas','Cereais','Farinhas e açúcar','Óleos e temperos','Bebidas','Snacks'].map(c=>`<option value="${c}">`).join('')}</datalist>
  <h2>Notas</h2>${area('pantryNotes')}`],
 daily:['Rotina diária',()=>weekNav()+Object.keys(S.daily).map(g=>`<h2>${g}</h2>${S.daily[g].map((t,i)=>`<div class="card"><div class="row">${inp('daily|'+g+'|'+i+'|t')}${del('daily|'+g,t.id)}</div>${weekGrid(W()+'|daily|'+t.id)}</div>`).join('')}${adder('daily|'+g,'Nova tarefa')}`).join('')+`<h2>Notas</h2>${area(W()+'|dailyNotes')}`],
 monthly:['Rotina mensal',()=>monthNav()+S.monthly.map((r,i)=>`<h2>${esc(r.name)}</h2><div class="card">${editList('monthly|'+i+'|tasks',M()+'|done','Nova tarefa')}</div>`).join('')+`<h2>Foco de cada semana</h2><div class="card">${[1,2,3,4].map(n=>field('Semana '+n,inp(M()+'|focus|'+n))).join('')}</div>`],
 meals:['Refeições',()=>{const p=W()+'|meals|'+day+'|';return weekNav()+field('Quantas pessoas',inp(W()+'|people','inputmode="numeric"'))+dayChips()+`<div class="card">
  ${field('Pequeno-almoço',inp('base|pa'))}${field('Lanche da manhã',inp('base|lm'))}${pick(p+'lunch','CPVM','Almoço · prato')}${pick(p+'side','A','Almoço · acompanhamento')}${field('Lanche da tarde',inp('base|lt'))}${pick(p+'soup','S','Jantar · sopa')}${pick(p+'dinner','CPVM','Jantar · prato')}${pick(p+'dessert','D','Sobremesa')}</div>
  <h2>Preparar com antecedência</h2>${area(W()+'|prep')}<h2>Ingredientes a comprar (um por linha)</h2>${area(W()+'|ingredients')}<p><button data-act="toShop">Enviar para a lista de compras</button></p>`}],
 options:['Opções de refeições',()=>`<div class="chips">${Object.keys(GROUPS).map(g=>`<button class="${g===group?'on':''}" data-act="group" data-n="${g}">${g} · ${GROUPS[g]}</button>`).join('')}</div>
  <div class="card">${S.options[group].map((o,i)=>`<div class="row"><span class="fix mut">${esc(o.id)}</span>${inp('options|'+group+'|'+i+'|t')}${del('options|'+group,o.id)}</div>`).join('')}${adder('options|'+group,'Novo prato')}</div>`],
 shop:['Lista de compras',()=>`<div class="card"><form data-form="shop">${field('Artigo','<input type="text" name="t" required>')}${field('Secção',`<select name="sec">${SECS.map(s=>`<option ${s===lastSec?'selected':''}>${s}</option>`).join('')}</select>`)}<button class="pri">Juntar</button></form></div>
  ${SECS.map(sec=>{const items=S.shop.map((x,i)=>({x,i})).filter(r=>r.x.sec===sec);return items.length?`<h2>${sec}</h2><div class="card">${items.map(({x,i})=>`<div class="chk ${x.ok?'done':''}">${box('shop|'+i+'|ok')}${inp('shop|'+i+'|t')}${del('shop',x.id)}</div>`).join('')}</div>`:''}).join('')}
  <button data-act="clearShop">Remover os já comprados</button><h2>Esta ida às compras</h2><div class="card">${field('Loja',inp('store'))}${field('Orçamento previsto (€)',inp('shopBudget','inputmode="decimal"'))}${field('Total pago (€)',inp('shopPaid','inputmode="decimal"'))}<button data-act="paid">Registar como despesa de hoje</button></div>`],
 budget:['Orçamento mensal',()=>{ensureMonth();const rows=(k,list)=>list.map(c=>`<div class="bud"><span>${c}</span>${inp(M()+'|'+k+'|'+c+'|p','inputmode="decimal" aria-label="Previsto"')}${k!=='inc'?`<output>${money(sumCat(c))}</output>`:inp(M()+'|'+k+'|'+c+'|r','inputmode="decimal" aria-label="Real"')}</div>`).join('');
  const head=t=>`<h2>${t}</h2><div class="card"><div class="bud mut"><span></span><span>Previsto</span><span>Real</span></div>`;
  return monthNav()+head('Rendimentos')+rows('inc',INCOME)+'</div>'+head('Despesas fixas')+rows('fix',FIXED)+'</div>'+head('Despesas variáveis')+rows('vari',CATS)+'<p class="mut">Despesas: o valor real vem do Registo de despesas, fixas e variáveis. Rendimentos: escreva à mão.</p></div>'+
  `<h2>Poupança e objetivos</h2><div class="card">${S.goals.map((g,i)=>`<div class="row">${inp('goals|'+i+'|t')}${del('goals',g.id)}</div><div class="row">${field('Meta (€)',inp('goals|'+i+'|goal','inputmode="decimal"'))}${field('Poupado (€)',inp('goals|'+i+'|have','inputmode="decimal"'))}</div>`).join('')}${adder('goals','Novo objetivo')}</div>
  <h2>Resumo</h2><div class="card">${field('Poupança do mês (€)',inp(M()+'|saved','inputmode="decimal"'))}<div id="totals">${totalsHTML()}</div></div>`}],
 expenses:['Registo de despesas',()=>{ensureMonth();const list=monthExp().sort((a,b)=>b.date.localeCompare(a.date));
  return monthNav()+`<p></p><div class="card"><form data-form="expense">${field('Data',`<input type="date" name="date" required value="${month===iso(new Date()).slice(0,7)?iso(new Date()):month+'-01'}">`)}${field('Descrição','<input type="text" name="desc" required>')}
  ${field('Categoria',`<select name="cat"><optgroup label="Variáveis">${CATS.map(c=>`<option>${c}</option>`).join('')}</optgroup><optgroup label="Fixas">${FIXED.map(c=>`<option>${c}</option>`).join('')}</optgroup></select>`)}${field('Pagamento','<select name="pay"><option>Cartão</option><option>Numerário</option><option>MB Way</option><option>Transferência</option></select>')}${field('Valor (€)','<input type="text" name="val" inputmode="decimal" required>')}<button class="pri">Registar</button></form></div>
  ${list.map(e=>`<div class="card row"><div>${esc(e.desc)}<div class="mut">${short(e.date)} · ${esc(e.cat)} · ${esc(e.pay)}</div></div><b class="fix">${money(num(e.val))}</b>${del('expenses',e.id)}</div>`).join('')}
  <h2>Resumo por categoria</h2><div class="card">${[...CATS,...FIXED].filter(sumCat).map(c=>`<div class="sum"><span>${c}</span><span>${money(sumCat(c))}</span></div>`).join('')}<div class="sum"><b>Total</b><b>${money(totals().outR)}</b></div></div>
  ${field('Orçamento variável (€)',inp(M()+'|varBudget','inputmode="decimal"'))}<h2>Notas e metas do mês</h2>${area(M()+'|notes')}`}],
 settings:['Definições e segurança',()=>`<h2>Cópia de segurança</h2><div class="card"><p class="mut">${key?'O ficheiro fica cifrado com o seu código atual.':'Atenção: sem código, o ficheiro não é cifrado.'} Última: ${S.lastBackup?short(S.lastBackup):'nunca'}.</p><button class="pri" data-act="export">Guardar cópia</button><h2>Restaurar</h2><input type="file" data-import accept=".json,application/json"></div>
  <h2>Código</h2><div class="card"><form data-form="recode">${field('Novo código (mínimo 6 caracteres)','<input name="a" type="password" minlength="6" required autocomplete="new-password">')}${field('Repetir','<input name="b" type="password" required autocomplete="new-password">')}<button>Definir código</button></form>${key?'<p><button data-act="lockNow">Bloquear agora</button></p>':''}</div>
  <h2>Apagar</h2><div class="card"><button data-act="wipe">Apagar todos os dados</button></div>`]
};
function totalsHTML(){const t=totals();return [['Total rendimentos',money(t.incR)+' (previsto '+money(t.incP)+')'],['Total despesas',money(t.outR)+' (previsto '+money(t.outP)+')'],['Saldo do mês',money(t.bal)],['% poupado',t.pct+'%']].map(([a,b])=>`<div class="sum"><span>${a}</span><b>${b}</b></div>`).join('')}
function go(p){page=p;render();scrollTo(0,0)}

/* ---------- eventos ---------- */
document.addEventListener('input',e=>{const el=e.target,p=el.dataset?.bind;if(!S)return;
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
document.addEventListener('submit',async e=>{const f=e.target,type=f.dataset.form;if(!type||['plan','ing','person','event','bday','wtask'].includes(type))return;e.preventDefault();const v=Object.fromEntries(new FormData(f));
 if(type==='setup'||type==='recode'){if(v.a!==v.b)return toast('Os códigos não coincidem');
  const s=crypto.getRandomValues(new Uint8Array(16)),k=await derive(v.a,s);salt=s;key=k;if(type==='setup')S=defaults();await save();toast('Código definido');return go('home')}
 if(type==='unlock'){const b=stored();try{const s=unb64(b.salt),k=await derive(v.a,s),data=await open_(b,k);salt=s;key=k;S=Object.assign(defaults(),data);go('home')}catch(err){toast('Código errado');f.reset()}return}
 if(type==='add'){const list=f.dataset.list,arr=get(list);if(!v.t.trim())return;let id=uid();
  if(list.startsWith('options|')){const g=list.split('|')[1];id=g+String(Math.max(0,...arr.map(o=>+o.id.slice(1)||0))+1).padStart(2,'0')}
  arr.push({id,t:v.t.trim()});if(list.startsWith('options|'))delete S.recipes[id]}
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
 if(a==='lockNow')return gate();
 if(a==='wipe'){if(!confirm('Apagar TODOS os dados deste telemóvel?')||!confirm('Tem a certeza? Não há volta.'))return;await chain;S=null;localStorage.removeItem(KEY);Object.keys(PHOTOS).forEach(k=>photoStore.del(k));return gate()}
 save();render()});
document.addEventListener('visibilitychange',()=>{if(document.hidden)hiddenAt=Date.now();else if(key&&S&&Date.now()-hiddenAt>120000)gate()});

/* ---------- fotografias ---------- */
const P='https://www.pexels.com/photo/';
const PHOTOS={home:['cozy-living-room-interior-with-beige-sofa-and-throw-30350495','minimalist-beige-living-room-with-flowers-32922278','cozy-living-room-with-beige-sofa-and-floor-lamp-33679009'],
 pantry:['clear-glass-jars-on-white-wooden-shelf-4112620','dry-goods-in-glass-containers-on-a-shelf-8580727','glass-jars-on-a-wooden-shelf-in-a-kitchen-6654122'],
 daily:['a-bedroom-in-the-morning-17371465','cozy-minimalist-bedroom-with-soft-morning-light-31145679','morning-sunlight-streaming-on-bed-linen-31145680'],
 weekly:['natural-soap-and-brush-on-folded-towels-4210373','stack-of-natural-soap-brush-and-towels-4210374','hemp-washcloth-and-cotton-pads-in-braided-jute-basket-6634678'],
 monthly:['set-of-beige-towels-on-hooks-in-bathroom-4238996','stack-of-light-beige-towels-on-white-stool-4210372','beige-bathroom-with-sinks-and-toilet-7546315'],
 meals:['modern-neutral-living-and-dining-interior-design-41491641','a-dining-table-and-chairs-near-the-kitchen-cabinets-8134987','kitchen-interior-with-beige-furniture-7533760'],
 options:['raw-ingredients-and-a-knife-5337828','food-ingredients-on-the-table-5971874','fresh-vegetables-on-a-wooden-cutting-board-38540172'],
 shop:['overhead-shot-of-groceries-in-a-bag-7363077','fresh-produce-with-green-eco-friendly-bag-33366965','grocery-items-on-metal-basket-7879835'],
 budget:['white-notebook-on-the-table-5466798','laptop-and-notepad-beside-a-cup-of-coffee-on-table-8850629','laptop-notebook-office-pen-7594479'],
 expenses:['notebook-beside-a-leather-wallet-8062363','brown-leather-bifold-wallet-on-white-table-8062357','a-person-holding-a-calculator-while-writing-on-a-notepad-5915292'],
 family:['modern-living-room-with-beige-sofas-39590350','elegant-living-room-with-beige-sofa-and-decor-30330469','cozy-minimalist-living-room-with-neutral-decor-35373125']};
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
 if(!left){T.end=0;T.left=0;release();beep();toast('Tempo terminado: '+T.label);const t=$('#toggle');if(t){t.textContent='Começar';$('#time').textContent=clock(0)}return}
 const n=$('#time');if(n){n.textContent=clock(left);$('#ring').style.strokeDashoffset=ringOffset()}},500);

/* ---------- plano do dia ---------- */
const selDate=()=>addDays(week,day);
/* ---------- separadores ---------- */
const TABS={home:['Início',['home']],tasks:['Tarefas',['family','daily','weekly','monthly']],agenda:['Agenda',['agenda']],money:['Finanças',['budget','expenses','shop']],kitchen:['Cozinha',['meals','options','pantry']]};
const SUBNAMES={family:'Família',daily:'Diária',weekly:'Semanal',monthly:'Mensal',budget:'Orçamento',expenses:'Despesas',shop:'Compras',meals:'Semana',options:'Receitas',pantry:'Despensa'};
const SHEET_OF={agenda:0,family:2,daily:3,weekly:4,monthly:5,meals:6,options:7,shop:9,pantry:10,budget:11,expenses:12};
const TAB_SHEETS={home:[1],agenda:[0],tasks:[2,3,4,5],money:[11,12,9],kitchen:[6,7,8,10]};
const lastSub={agenda:'agenda',tasks:'family',money:'budget',kitchen:'meals'};
const tabOf=p=>Object.keys(TABS).find(t=>TABS[t][1].includes(p));
let lastTab='home',openDish='';

/* ---------- receitas ---------- */
const DEFAULT_NAMES=Object.fromEntries(Object.values(defaults().options).flat().map(o=>[o.id,o.t]));
function recipeOf(o){const base=RECIPES[o.id]&&o.t===DEFAULT_NAMES[o.id]?{ing:RECIPES[o.id][0].split(';').join('\n'),steps:RECIPES[o.id][1].split('|').join('\n')}:{ing:'',steps:''};return {...base,...S.recipes?.[o.id]}}
const findDish=id=>Object.values(S.options).flat().find(o=>o.id===id);
const toShopList=ids=>ids.reduce((n,id)=>{const o=findDish(id);return o?n+recipeOf(o).ing.split('\n').reduce((a,l)=>a+addShop(l,'Outros / lembretes'),0):n},0);
PAGES.options=['Receitas',()=>`<div class="chips">${Object.keys(GROUPS).map(g=>`<button class="${g===group?'on':''}" data-act="group" data-n="${g}">${GROUPS[g]}</button>`).join('')}</div>
 ${S.options[group].map((o,i)=>{const r=recipeOf(o);return `<details class="card" id="dish-${esc(o.id)}" ${o.id===openDish?'open':''}><summary>${esc(o.t)} <span class="mut">${esc(o.id)}</span></summary>
  ${field('Nome do prato',inp('options|'+group+'|'+i+'|t'))}
  <label class="f">Ingredientes para 4 pessoas (um por linha)<textarea rows="6" data-bind="recipes|${esc(o.id)}|ing">${esc(r.ing)}</textarea></label>
  <label class="f">Preparação (um passo por linha)<textarea rows="8" data-bind="recipes|${esc(o.id)}|steps">${esc(r.steps)}</textarea></label>
  <p><button class="pri" data-x="ingredients" data-n="${esc(o.id)}">Juntar ingredientes às compras</button></p><button data-act="del" data-list="options|${group}" data-id="${esc(o.id)}">Apagar prato</button></details>`}).join('')}
 <div class="card">${adder('options|'+group,'Novo prato')}</div>`];
const mealsBase=PAGES.meals[1];
PAGES.meals=['Semana',()=>{const ml=S.weeks[week]?.meals?.[day]||{},ids=['lunch','side','soup','dinner','dessert'].map(k=>ml[k]).filter(id=>id&&findDish(id));
 return mealsBase()+(ids.length?`<div class="card"><h3>Receitas deste dia</h3>${ids.map(id=>`<p><button data-x="recipe" data-n="${esc(id)}">${esc(findDish(id).t)}</button></p>`).join('')}<button class="pri" data-x="dayshop">Juntar ingredientes às compras</button></div>`:'')}];

/* ---------- página principal ---------- */
let editTimes=false,allTasks=false;
function timerCard(){return `<div class="card center" id="timercard"><h3>Temporizador</h3><div class="mut">${esc(T.label)}</div>
 <div class="dial"><svg viewBox="0 0 200 200" aria-hidden="true"><circle cx="100" cy="100" r="90" class="trk"/><circle id="ring" cx="100" cy="100" r="90" class="val" style="stroke-dashoffset:${ringOffset()}"/></svg><div id="time">${clock(remaining())}</div></div>
 <div class="row"><button class="pri" id="toggle" data-x="toggle">${T.end?'Pausa':'Começar'}</button><button data-x="reset">Repor</button></div>
 <div class="chips">${[5,10,15,25,45].map(m=>`<button data-x="preset" data-n="${m}">${m} min</button>`).join('')}</div>
 <form class="row" data-form="timer"><input type="number" name="m" min="1" max="180" placeholder="Outros minutos" required><button class="fix">Definir</button></form></div>`}
function planCard(){const items=planItems(),done=items.filter(x=>get(x.done)).length,pct=items.length?Math.round(done/items.length*100):0;
 return `<div class="card plan"><div class="row"><h3>Tarefas do dia</h3><button class="fix" data-x="hours">${editTimes?'Concluído':'Definir horas'}</button></div>
  <div class="mut">${done} de ${items.length} feitas · ${pct}%</div><div class="bar"><i style="width:${pct}%"></i></div>
  ${(allTasks||editTimes?items:items.slice(0,5)).map(x=>`<div class="item ${get(x.done)?'done':''}"><input type="checkbox" data-bind="${esc(x.done)}" ${get(x.done)?'checked':''} aria-label="Feita">
   <div><div class="t">${esc(x.t)}${x.who?whoBadge(x.who):''}</div><div class="mut">${esc(x.sub)}</div></div>
   ${editTimes?`<input type="time" data-bind="${esc(x.time)}" value="${esc(get(x.time))}">`:`<span class="mut">${esc(get(x.time))}</span>`}
   <button class="x" data-x="time-task" data-t="${esc(x.t)}" aria-label="Temporizar">▷</button>${x.own?`<button class="x" data-x="delplan" data-n="${esc(x.id)}" aria-label="Apagar">✕</button>`:''}</div>`).join('')}
  ${items.length>5&&!editTimes?`<p><button data-x="all">${allTasks?'Ver menos':'Ver as '+items.length+' tarefas'}</button></p>`:''}
  <form class="row newplan" data-form="plan"><input type="text" name="t" placeholder="Nova tarefa para este dia" required><input class="fix" type="time" name="time" aria-label="Hora">${S.people.length>1?`<select name="who" aria-label="Responsável"><option value="">Sem responsável</option>${S.people.map(p=>`<option value="${esc(p.id)}">${esc(markOf(p))} ${esc(p.name)}</option>`).join('')}</select>`:''}<button class="fix" aria-label="Juntar">+</button></form></div>`}
function home(){const d=selDate(),today=iso(new Date()),h=new Date().getHours(),photo=photoStore.get('home'),ml=S.weeks[week]?.meals?.[day]||{},al=alerts().length;
 return `<div class="hero" ${photo?`style="background-image:linear-gradient(to top,rgba(63,58,85,.7),rgba(63,58,85,.08)),url('${photo}')"`:''}>
  <div>${h<12?'Bom dia':h<20?'Boa tarde':'Boa noite'}</div><h3>${parse(d).toLocaleDateString('pt-PT',{weekday:'long',day:'numeric',month:'long'})}</h3></div>
 <div class="strip"><button class="arrow" data-x="shift" data-n="-7" aria-label="Semana anterior">‹</button>${DAYS.map((n,i)=>`<button class="${i===day?'on':''}" data-x="pickday" data-n="${i}">${n}<b>${parse(addDays(week,i)).getDate()}</b></button>`).join('')}<button class="arrow" data-x="shift" data-n="7" aria-label="Semana seguinte">›</button></div>
 ${d!==today?'<p><button data-x="today">Voltar a hoje</button></p>':''}
 ${planCard()}
 ${agendaToday()}
 ${ml.lunch||ml.dinner?`<div class="card"><h3>À mesa</h3>${ml.lunch?`<div>Almoço: ${esc(optName(ml.lunch))}</div>`:''}${ml.dinner?`<div>Jantar: ${esc(optName(ml.dinner))}</div>`:''}</div>`:''}
 ${al?`<div class="card"><span class="warn">${al} alerta(s) na despensa</span> <button data-act="go" data-n="pantry">Ver</button></div>`:''}
 ${timerCard()}`}

/* ---------- imagens (nas definições) ---------- */
const photoName=k=>k==='home'?'Início':SUBNAMES[k];
function imagesSection(){return `<h2>Imagens</h2><details class="card"><summary>Fotografias de cada secção</summary><p class="mut">Veja as 3 opções no Pexels, guarde no telemóvel a que preferir e junte-a aqui. Ficam só na app e nunca vão para o PDF.</p>
 ${Object.entries(PHOTOS).map(([k,l])=>`<h3>${photoName(k)}</h3>${photoStore.get(k)?`<img class="banner" alt="" src="${photoStore.get(k)}">`:''}
  <div class="row">${l.map((s,i)=>`<a class="btn" target="_blank" rel="noopener noreferrer" href="${P+s}/">Opção ${i+1}</a>`).join('')}</div>
  <label class="f">Juntar a foto escolhida<input type="file" accept="image/*" data-photo="${k}"></label>${photoStore.get(k)?`<p><button data-x="delphoto" data-n="${k}">Retirar foto</button></p>`:''}`).join('')}</details>`}
const settingsBase=PAGES.settings[1];
PAGES.settings=['Definições',()=>imagesSection()+settingsBase()];

/* ---------- desenho da página ---------- */
function render(){if(!S)return;const tab=tabOf(page);if(tab){lastTab=tab;if(tab!=='home')lastSub[tab]=page}
 $('#top').hidden=false;$('#back').style.visibility=tab?'hidden':'visible';$('#pdfbtn').style.visibility=tab?'visible':'hidden';
 $('#title').textContent=tab?(tab==='home'?'A nossa casa':TABS[tab][0]):'Definições';
 document.body.dataset.tab=tab||lastTab||'home';document.querySelectorAll('#nav button').forEach(b=>b.classList.toggle('on',b.dataset.tab===(tab||lastTab)));
 const view=$('#view'),same=view.dataset.page===page,open=[...view.querySelectorAll('details')].map(d=>d.open);
 const sub=tab&&TABS[tab][1].length>1?`<div class="seg">${TABS[tab][1].map(p=>`<button class="${p===page?'on':''}" data-act="go" data-n="${p}">${SUBNAMES[p]}</button>`).join('')}</div>`:'';
 const src=page!=='home'&&PHOTOS[page]&&photoStore.get(page);
 view.innerHTML=sub+(src?`<img class="banner" alt="" src="${src}">`:'')+(page==='home'?home():PAGES[page][1]());view.dataset.page=page;
 if(same){const ds=view.querySelectorAll('details');if(ds.length===open.length)ds.forEach((d,i)=>d.open=open[i])}}

/* ---------- exportar PDF ---------- */
function openExport(){const tab=tabOf(page);if(!tab)return;const list=TAB_SHEETS[tab],cur=SHEET_OF[page];
 const d=document.createElement('dialog');d.className='card';
 d.innerHTML=`<h3>Exportar PDF</h3><p class="mut">A4 vertical. ${tab==='money'?'Mês: '+parse(month+'-15').toLocaleDateString('pt-PT',{month:'long',year:'numeric'}):'Semana de '+short(week)+' a '+short(addDays(week,6))}.</p>
  ${list.map(i=>`<label class="chk"><input type="checkbox" value="${i}" ${tab==='home'||i===cur?'checked':''}> ${SHEETS[i]}</label>`).join('')}
  <h2>Como quer a folha?</h2><label class="chk"><input type="radio" name="mode" value="filled" checked> Preenchida com os meus dados</label><label class="chk"><input type="radio" name="mode" value="blank"> Folha limpa, para escrever à mão</label>
  <div class="row" style="margin-top:12px"><button type="button" class="pri" id="make">Criar PDF</button><button type="button" id="cancel">Cancelar</button></div>`;
 document.body.append(d);d.addEventListener('close',()=>d.remove());
 d.querySelector('#cancel').onclick=()=>d.close();
 d.querySelector('#make').onclick=()=>{const ids=[...d.querySelectorAll('input[type=checkbox]:checked')].map(c=>+c.value);if(!ids.length)return toast('Escolha pelo menos uma folha');
  const blank=d.querySelector('[name=mode]:checked').value==='blank';d.close();
  try{const doc=buildPDF(ids,blank);share(new File([doc.output('arraybuffer')],'casa-'+tab+'-'+iso(new Date())+'.pdf',{type:'application/pdf'}))}catch(err){console.error(err);toast('Não foi possível criar o PDF')}};
 d.showModal()}

/* ---------- eventos ---------- */
/* guardar a receita antes de mudar o nome do prato */
document.addEventListener('input',e=>{const p=e.target.dataset?.bind;if(!S||!p?.startsWith('options|'))return;const o=get(p.slice(0,-2));if(o&&!S.recipes[o.id])S.recipes[o.id]=recipeOf(o)},true);
document.addEventListener('click',e=>{const b=e.target.closest('button');if(!b||!S)return;
 if(b.dataset.tab){const t=b.dataset.tab;return go(t==='home'?'home':lastSub[t])}
 if(b.id==='pdfbtn')return openExport();
 const x=b.dataset.x,n=b.dataset.n;if(!x)return;
 if(x==='pickday')day=+n;if(x==='shift')week=addDays(week,+n);
 if(x==='today'){week=monday(new Date());day=(new Date().getDay()+6)%7}
 if(x==='hours')editTimes=!editTimes;if(x==='all')allTasks=!allTasks;
 if(x==='time-task'){setTimer(15,b.dataset.t);render();return $('#timercard').scrollIntoView({behavior:'smooth'})}
 if(x==='delplan'){if(!confirm('Apagar?'))return;S.plan[selDate()]=S.plan[selDate()].filter(i=>i.id!==n);save()}
 if(x==='toggle'){if(T.end){T.left=remaining();T.end=0;release()}else startTimer()}
 if(x==='reset')setTimer(T.total/60);if(x==='preset')setTimer(+n,'Arrumar '+n+' minutos');
 if(x==='delphoto')photoStore.del(n);
 if(x==='ingredients'){toast(toShopList([n])+' ingrediente(s) juntos às compras');save();return}
 if(x==='dayshop'){const ml=S.weeks[week]?.meals?.[day]||{};toast(toShopList(Object.values(ml).filter(Boolean))+' ingrediente(s) juntos às compras');save();return}
 if(x==='recipe'){openDish=n;group=n[0];go('options');$('#dish-'+n)?.scrollIntoView();openDish='';return}
 render()});
document.addEventListener('submit',e=>{const f=e.target,v=Object.fromEntries(new FormData(f));
 if(f.dataset.form==='timer'){e.preventDefault();setTimer(Math.min(180,Math.max(1,+v.m||15)),'Temporizador');render()}
 if(f.dataset.form==='plan'){e.preventDefault();if(!v.t.trim())return;(S.plan[selDate()]??=[]).push({id:uid(),t:v.t.trim(),time:v.time,who:v.who||'',done:false});save();render()}});
document.addEventListener('change',async e=>{const el=e.target;
 if(el.dataset.photo){const f=el.files?.[0];if(!f)return;try{photoStore.set(el.dataset.photo,await shrink(f));render();toast('Fotografia guardada')}catch(err){toast('Não foi possível guardar a fotografia')}return}
 if(el.type==='checkbox'&&el.closest('.plan'))render();
 if(el.tagName==='SELECT'&&page==='meals')render()});

/* ---------- pessoas, agenda, despensa, tarefas semanais ---------- */
const DAYFULL=['Segunda','Terça','Quarta','Quinta','Sexta','Sábado','Domingo'];
const SEC_OF={'Temperos e molhos':'Mercearia','Laticínios e ovos':'Laticínios e frios'};
const EMOJIS=['🙂','👩','👨','👧','👦','🧓','🐶','🌿','⭐','🍀'];
let calMonth=iso(new Date()).slice(0,7);
const personOf=id=>S.people.find(p=>p.id===id);
const markOf=p=>p?(p.emoji||p.code):'';
const whoBadge=id=>{const p=personOf(id);return p?` <span class="who" title="${esc(p.name)}">${esc(markOf(p))}</span>`:''};
const whoSel=(path,label)=>`<label class="f">${label}<select data-bind="${esc(path)}" data-rr><option value="">Sem responsável</option>${S.people.map(p=>`<option value="${esc(p.id)}" ${get(path)===p.id?'selected':''}>${esc(markOf(p))} ${esc(p.name)}</option>`).join('')}</select></label>`;
function wdayOf(id,oi){const v=get('weeks|'+week+'|wday|'+id);return v===undefined||v===null||v===''?oi:+v}
const eventsOn=d=>S.events.filter(e=>e.date===d).sort((a,b)=>(a.time||'').localeCompare(b.time||''));
const bdaysOn=d=>S.birthdays.filter(b=>b.md===d.slice(5));
function nextOcc(md){const t=parse(iso(new Date()));let d=parse(t.getFullYear()+'-'+md);if(d<t)d=parse((t.getFullYear()+1)+'-'+md);return d}
function pendingFor(pid,date){const mon=monday(parse(date)),di=(parse(date).getDay()+6)%7,out=[];
 S.family.forEach(t=>{if(t.who===pid&&!S.weeks[mon]?.family?.[t.id]?.[di])out.push(t.t)});
 (S.plan[date]||[]).forEach(x=>{if(x.who===pid&&!x.done)out.push(x.t)});
 eventsOn(date).forEach(e=>{if(e.who===pid)out.push((e.time?e.time+' ':'')+e.t)});return out}
function planItems(){const d=selDate(),w='weeks|'+week,out=[];
 (S.plan[d]||[]).forEach((x,i)=>out.push({id:x.id,t:x.t,sub:'Só neste dia',who:x.who,done:'plan|'+d+'|'+i+'|done',time:'plan|'+d+'|'+i+'|time',own:true}));
 Object.entries(S.daily).forEach(([g,l])=>l.forEach(x=>out.push({id:x.id,t:x.t,sub:g,done:w+'|daily|'+x.id+'|'+day,time:'times|'+x.id})));
 S.weekly.forEach((g,oi)=>g.tasks.forEach(x=>{if(wdayOf(x.id,oi)===day)out.push({id:x.id,t:x.t,sub:g.focus,done:w+'|weekly|'+x.id,time:'times|'+x.id})}));
 S.family.forEach(x=>{if(personOf(x.who))out.push({id:'f'+x.id,t:x.t,sub:'Família',who:x.who,done:w+'|family|'+x.id+'|'+day,time:'times|f'+x.id})});
 const rank={'Manhã':'12:00a','Tarde':'18:00a','Noite':'23:00a'};
 return out.map(x=>({...x,k:get(x.time)||rank[x.sub]||'24:00'})).sort((a,b)=>a.k.localeCompare(b.k))}

PAGES.weekly=['Rotina semanal',()=>{
 const all=S.weekly.flatMap((g,oi)=>g.tasks.map((t,ti)=>({t,oi,ti,d:wdayOf(t.id,oi)})));
 const opts=cur=>DAYS.map((s,i)=>`<option value="${i}" ${i===cur?'selected':''}>${s}</option>`).join('');
 return weekNav()+`<p class="mut">Escolha o melhor dia da semana para cada tarefa. Ela aparece nas tarefas desse dia, no Início.</p>`+
 DAYFULL.map((n,di)=>{const l=all.filter(x=>x.d===di);return `<h2>${n} ${parse(addDays(week,di)).getDate()}</h2><div class="card">${l.length?l.map(x=>`<div class="chk">${box(W()+'|weekly|'+x.t.id)}${inp('weekly|'+x.oi+'|tasks|'+x.ti+'|t')}<select class="daysel" data-bind="${W()}|wday|${x.t.id}" data-rr aria-label="Dia">${opts(x.d)}</select>${del('weekly|'+x.oi+'|tasks',x.t.id)}</div>`).join(''):'<span class="mut">Sem tarefas neste dia</span>'}</div>`}).join('')+
 `<h2>Nova tarefa semanal</h2><div class="card"><form class="row" data-form="wtask"><input type="text" name="t" placeholder="Tarefa" required><select name="d" class="fix daysel" aria-label="Dia">${opts(day)}</select><button class="fix" aria-label="Juntar">+</button></form></div>
 <h2>Extras da semana</h2><div class="card">${[0,1,2].map(i=>`<div class="chk">${box(W()+'|extraOk|'+i)}${inp(W()+'|extra|'+i)}</div>`).join('')}</div><h2>Notas</h2>${area(W()+'|weeklyNotes')}`}];
PAGES.family=['Tarefas da família',()=>weekNav()+`<p class="mut">Escolha quem fica com cada tarefa. Aparece na agenda e no plano do dia dessa pessoa.</p>`+S.family.map((t,i)=>`<div class="card"><div class="row">${inp('family|'+i+'|t')}${del('family',t.id)}</div>${whoSel('family|'+i+'|who','Responsável')}${weekGrid(W()+'|family|'+t.id)}</div>`).join('')+adder('family','Nova tarefa')+`<h2>Notas</h2>${area(W()+'|familyNotes')}`];

/* despensa: ingredientes */
const haveIt=id=>S.have[id]===true;
function ingSection(){return `<h2>Ingredientes em casa</h2><p class="mut">Marque o que tem. Ao desmarcar, o ingrediente vai para a lista de compras e volta a ficar marcado quando o comprar.</p>`+
 Object.entries(S.pcat).map(([cat,list])=>`<details class="card"><summary>${esc(cat)} <span class="mut">${list.filter(i=>haveIt(i.id)).length}/${list.length}</span></summary>${list.map(i=>`<div class="chk ${S.have[i.id]===false?'miss':''}"><input type="checkbox" data-ing="${esc(i.id)}" ${haveIt(i.id)?'checked':''} aria-label="${esc(i.t)}"><span class="grow">${esc(i.t)}${stockBadge(i.id,i.t)}</span>${haveIt(i.id)?stockInputs(i.id,i.t):''}<button class="x" data-x="deling" data-cat="${esc(cat)}" data-n="${esc(i.id)}" aria-label="Apagar">✕</button></div>`).join('')}<form class="row" data-form="ing" data-cat="${esc(cat)}"><input type="text" name="t" placeholder="Novo ingrediente" required><button class="fix" aria-label="Juntar">+</button></form></details>`).join('')}
const pantryBase=PAGES.pantry[1];
PAGES.pantry=['Despensa',()=>ingSection()+'<h2>Validades e quantidades</h2>'+pantryBase()];

/* agenda */
function agendaToday(){const d=selDate(),ev=eventsOn(d),bd=bdaysOn(d);if(!ev.length&&!bd.length)return '';
 return `<div class="card"><h3>Na agenda</h3>${bd.map(b=>`<div>Aniversário: ${esc(b.name)}${b.year?' ('+(+d.slice(0,4)-b.year)+' anos)':''}</div>`).join('')}${ev.map(e=>`<div>${esc(e.time)} ${esc(e.t)}${whoBadge(e.who)}</div>`).join('')}<p><button data-act="go" data-n="agenda">Abrir agenda</button></p></div>`}
PAGES.agenda=['Agenda da família',()=>{const sel=selDate(),today=iso(new Date()),start=monday(parse(calMonth+'-01')),ev=eventsOn(sel),bd=bdaysOn(sel);
 const grid=Array.from({length:42},(_,i)=>addDays(start,i)).map(d=>`<button class="cal ${d.slice(0,7)===calMonth?'':'out'} ${d===sel?'on':''} ${d===today?'today':''}" data-x="calpick" data-n="${d}" aria-label="${d}">${+d.slice(8)}<span>${bdaysOn(d).length?'<u class="b"></u>':''}${eventsOn(d).length?'<u class="e"></u>':''}</span></button>`).join('');
 const pend=S.people.map(p=>{const l=pendingFor(p.id,sel);return `<div class="who-row"><span class="who">${esc(markOf(p))}</span> <b>${esc(p.name)}</b><div class="mut">${l.length?esc(l.join(' · ')):'Nada por fazer'}</div></div>`}).join('');
 const bl=S.birthdays.map(b=>({b,n:nextOcc(b.md)})).sort((a,b)=>a.n-b.n);const t0=parse(today);
 const whoOpts=`<option value="">Sem responsável</option>${S.people.map(p=>`<option value="${esc(p.id)}">${esc(markOf(p))} ${esc(p.name)}</option>`).join('')}`;
 return `<div class="row"><button class="fix" data-x="calshift" data-n="-1" aria-label="Mês anterior">‹</button><b style="text-align:center">${parse(calMonth+'-15').toLocaleDateString('pt-PT',{month:'long',year:'numeric'})}</b><button class="fix" data-x="calshift" data-n="1" aria-label="Mês seguinte">›</button></div><p></p>
 <div class="card"><div class="calhead">${DAYS.map(n=>`<span>${n}</span>`).join('')}</div><div class="calgrid">${grid}</div><div class="mut legend"><u class="b"></u> aniversário <u class="e"></u> evento</div></div>
 <div class="card"><h3>${parse(sel).toLocaleDateString('pt-PT',{weekday:'long',day:'numeric',month:'long'})}</h3>
  ${bd.map(b=>`<div class="who-row">Aniversário: <b>${esc(b.name)}</b>${b.year?' ('+(+sel.slice(0,4)-b.year)+' anos)':''}</div>`).join('')}
  ${ev.map(e=>`<div class="who-row row"><div>${esc(e.time)} ${esc(e.t)}${whoBadge(e.who)}</div><button class="x fix" data-x="delev" data-n="${esc(e.id)}" aria-label="Apagar">✕</button></div>`).join('')}
  ${!bd.length&&!ev.length?'<p class="mut">Sem eventos neste dia.</p>':''}
  <h2>Quem tem o quê</h2>${pend}
  <h2>Novo evento</h2><form data-form="event">${field('Título','<input type="text" name="t" required>')}<div class="row">${field('Data',`<input type="date" name="date" value="${sel}" required>`)}${field('Hora','<input type="time" name="time">')}</div>${field('Responsável',`<select name="who">${whoOpts}</select>`)}<button class="pri">Juntar à agenda</button></form></div>
 <h2>Aniversários (todos os anos)</h2><div class="card">${bl.map(({b,n})=>{const k=Math.round((n-t0)/864e5);return `<div class="who-row row"><div><b>${esc(b.name)}</b> · ${b.md.slice(3)}/${b.md.slice(0,2)}${b.year?' · faz '+(n.getFullYear()-b.year)+' anos':''}<div class="mut">${k===0?'Hoje':k===1?'Amanhã':'Daqui a '+k+' dias'}</div></div><button class="x fix" data-x="delbday" data-n="${esc(b.id)}" aria-label="Apagar">✕</button></div>`}).join('')||'<p class="mut">Ainda sem aniversários.</p>'}
  <form data-form="bday">${field('Nome','<input type="text" name="t" required>')}${field('Data de nascimento (ou do aniversário)','<input type="date" name="date" required>')}<label class="chk"><input type="checkbox" name="age"> Mostrar a idade</label><button class="pri">Juntar aniversário</button></form></div>
 <details class="card"><summary>Notas e lembretes da semana</summary>${['Manhã','Tarde','Noite'].map((t,i)=>field(t+' · '+parse(sel).toLocaleDateString('pt-PT',{weekday:'long'}),area(W()+'|agenda|'+day+'|'+i))).join('')}
  <div class="mut">Lembretes e contas a pagar</div>${[0,1,2,3].map(i=>`<div class="chk">${box(W()+'|remOk|'+i)}${inp(W()+'|rem|'+i)}</div>`).join('')}</details>`}];

/* perfis (definições) */
function peopleSection(){return `<h2>Perfis</h2><p class="mut">Cada pessoa tem um emoji ou um código, que aparece nas tarefas e na agenda. No PDF aparece o código.</p>`+
 S.people.map((p,i)=>`<details class="card" ${S.people.length===1?'open':''}><summary>${esc(markOf(p))} ${esc(p.name)}</summary><div class="row">${field('Nome',inp('people|'+i+'|name'))}</div>
  <div class="row">${field('Código (até 3 letras)',inp('people|'+i+'|code','maxlength="3"'))}${field('Emoji: escreva ou cole qualquer um',inp('people|'+i+'|emoji','maxlength="16" placeholder="Toque aqui e use o teclado de emojis"'))}</div>
  <div class="chips">${EMOJIS.map(e=>`<button class="fix" data-x="emoji" data-n="${i}|${e}">${e}</button>`).join('')}<button data-x="noemoji" data-n="${i}">Sem emoji</button></div>
  ${S.people.length>1?`<button data-x="delperson" data-n="${esc(p.id)}">Apagar pessoa</button>`:''}</details>`).join('')+
 `<div class="card"><form class="row" data-form="person"><input type="text" name="t" placeholder="Nova pessoa" required><button class="fix" aria-label="Juntar">+</button></form></div>`}
PAGES.settings=['Definições',()=>peopleSection()+imagesSection()+settingsBase()];

/* eventos novos */
document.addEventListener('change',e=>{const el=e.target;if(!S)return;
 if(el.dataset.ing){const id=el.dataset.ing,cat=Object.keys(S.pcat).find(c=>S.pcat[c].some(i=>i.id===id)),it=S.pcat[cat].find(i=>i.id===id);
  if(el.checked){S.have[id]=true;S.shop=S.shop.filter(x=>!(x.pid===id&&!x.ok))}else{S.have[id]=false;addShop(it.t,SEC_OF[cat]||cat,id);toast(it.t+' foi para as compras')}
  save();return render()}
 const m=el.dataset.bind?.match(/^shop\|(\d+)\|ok$/);if(m){const it=S.shop[+m[1]];if(it?.pid){S.have[it.pid]=el.checked;save()}}
 if(el.dataset.rr!==undefined)render()});
document.addEventListener('submit',e=>{const f=e.target,t=f.dataset.form,v=Object.fromEntries(new FormData(f));
 if(!['ing','person','event','bday','wtask'].includes(t))return;e.preventDefault();const s=(v.t||'').trim();if(!s)return;
 if(t==='ing')S.pcat[f.dataset.cat].push({id:uid(),t:s});
 if(t==='person'){if(S.people.length>=8)return toast('Máximo de 8 pessoas');S.people.push({id:uid(),name:s,code:s.slice(0,1).toUpperCase(),emoji:''})}
 if(t==='event')S.events.push({id:uid(),date:v.date||selDate(),time:v.time||'',t:s,who:v.who||''});
 if(t==='bday'){if(!v.date)return toast('Escolha a data');S.birthdays.push({id:uid(),name:s,md:v.date.slice(5),year:v.age?v.date.slice(0,4):''})}
 if(t==='wtask')S.weekly[+v.d].tasks.push({id:uid(),t:s});
 save();render()});
document.addEventListener('click',e=>{const b=e.target.closest('button');if(!b||!S)return;const x=b.dataset.x,n=b.dataset.n;
 if(x==='calshift'){const d=parse(calMonth+'-15');d.setMonth(d.getMonth()+ +n);calMonth=iso(d).slice(0,7)}
 else if(x==='calpick'){const d=parse(n);week=monday(d);day=(d.getDay()+6)%7;calMonth=n.slice(0,7)}
 else if(x==='delev'){S.events=S.events.filter(v=>v.id!==n)}
 else if(x==='delbday'){if(!confirm('Apagar?'))return;S.birthdays=S.birthdays.filter(v=>v.id!==n)}
 else if(x==='deling'){S.pcat[b.dataset.cat]=S.pcat[b.dataset.cat].filter(i=>i.id!==n);S.shop=S.shop.filter(s=>!(s.pid===n&&!s.ok))}
 else if(x==='emoji'){const [i,em]=n.split('|');S.people[+i].emoji=em}
 else if(x==='noemoji'){S.people[+n].emoji=''}
 else if(x==='delperson'){if(!confirm('Apagar esta pessoa? As tarefas dela ficam sem responsável.'))return;S.people=S.people.filter(p=>p.id!==n);S.family.forEach(t=>{if(t.who===n)t.who=''})}
 else return;
 save();render()});


/* ---------- quantidades e sugestões ---------- */
const GRAMS=/^(arroz|massa|esparguete|macarrão|couscous|flocos|cereais|farinha|açúcar|feijão cozido|grão cozido|lentilhas|carne picada|frango|peru|febras|entremeada|bifanas|fígado|pato|bacalhau|pescada|salmão|dourada|atum fresco|sardinhas|cavala|camarão|tamboril|batata|cenoura|cebola|abóbora|cogumelos|espinafres|brócolos|couve|queijo ralado|manteiga|ricotta|chocolate|café|chá|cacau|pão ralado|bolachas|legumes|ervilhas|peixe|tofu|fiambre|bacon|chouriço)/i;
const unitOf=(id,name)=>S.unit[id]||(GRAMS.test(name)?'g':'un');
const minOf=(id,name)=>S.min[id]!==undefined&&S.min[id]!==''?num(S.min[id]):(unitOf(id,name)==='g'?250:1);
const isLow=(id,name)=>haveIt(id)&&S.qty[id]!==undefined&&S.qty[id]!==''&&num(S.qty[id])<=minOf(id,name);
const stockBadge=(id,name)=>isLow(id,name)?' <span class="who low">pouco</span>':'';
const stockInputs=(id,name)=>`<input class="qty" inputmode="decimal" placeholder="Qtd." data-bind="qty|${esc(id)}" data-rr value="${esc(S.qty[id]??'')}" aria-label="Quantidade"><select class="unit" data-bind="unit|${esc(id)}" data-rr aria-label="Unidade"><option value="un" ${unitOf(id,name)==='un'?'selected':''}>un.</option><option value="g" ${unitOf(id,name)==='g'?'selected':''}>g</option></select><input class="qty" inputmode="decimal" placeholder="Mín." data-bind="min|${esc(id)}" data-rr value="${esc(S.min[id]??'')}" aria-label="Quantidade mínima" title="Abaixo ou igual a este valor aparece Pouco">`;
const norm=t=>String(t).toLowerCase().normalize('NFD').replace(/[̀-ͯ]/g,'');
const stem=t=>norm(t).replace(/s$/,'');
const GCOOK={C:'lunch',P:'lunch',V:'lunch',M:'lunch',S:'soup',A:'side',D:'dessert'};
function suggestions(){
 const have=Object.values(S.pcat).flat().filter(i=>haveIt(i.id)).map(i=>stem(i.t));if(!have.length)return [];
 const out=[];
 Object.keys(GROUPS).forEach(g=>(S.options[g]||[]).forEach(o=>{
  const lines=recipeOf(o).ing.split('\n').map(l=>l.trim()).filter(l=>l&&!/^[áa]gua\b/i.test(l));if(lines.length<2)return;
  const ok=[],miss=[];lines.forEach(l=>{const n=norm(l);(have.some(h=>h.length>2&&n.includes(h))?ok:miss).push(l)});
  if(ok.length>=2&&ok.length/lines.length>=.6)out.push({o,g,ok,miss,n:lines.length,score:ok.length/lines.length})}));
 return out.sort((a,b)=>b.score-a.score||a.miss.length-b.miss.length).slice(0,8)}
function suggestCard(){const l=suggestions();
 const sel=['lunch','dinner'];
 return `<div class="card"><h3>Com o que tenho em casa</h3>${l.length?l.map(x=>`<div class="who-row"><b>${esc(x.o.t)}</b> <span class="mut">${x.ok.length}/${x.n} ingredientes</span>${x.miss.length?`<div class="mut">Falta: ${esc(x.miss.join(', '))}</div>`:'<div class="mut">Tem tudo</div>'}<div class="chips"><button data-x="recipe" data-n="${esc(x.o.id)}">Ver receita</button>${['C','P','V','M'].includes(x.g)?`<button data-x="usemeal" data-n="${esc(x.o.id)}|lunch">Almoço</button><button data-x="usemeal" data-n="${esc(x.o.id)}|dinner">Jantar</button>`:`<button data-x="usemeal" data-n="${esc(x.o.id)}|${GCOOK[x.g]}">Usar neste dia</button>`}${x.miss.length?`<button data-x="missshop" data-n="${esc(x.o.id)}">Juntar o que falta</button>`:''}</div></div>`).join(''):'<p class="mut">Marque ingredientes na Despensa (Cozinha → Despensa) e aparecem aqui receitas que pode fazer.</p>'}</div>`}
const meals2=PAGES.meals[1];
PAGES.meals=['Semana',()=>meals2()+suggestCard()];
document.addEventListener('click',e=>{const b=e.target.closest('button');if(!b||!S)return;const x=b.dataset.x,n=b.dataset.n;
 if(x==='usemeal'){const [id,slot]=n.split('|');set('weeks|'+week+'|meals|'+day+'|'+slot,id);toast('Adicionado ao plano deste dia')}
 else if(x==='missshop'){const sg=suggestions().find(z=>z.o.id===n);toast((sg?sg.miss.reduce((a,l)=>a+addShop(l,'Outros / lembretes'),0):0)+' ingrediente(s) juntos às compras')}
 else return;
 save();render()});
if(!window.crypto?.subtle){$('#view').textContent='Abra a app através de um endereço https://'}else{gate();navigator.storage?.persist?.();
 if('serviceWorker' in navigator&&location.protocol.startsWith('http'))navigator.serviceWorker.register('sw.js')}
