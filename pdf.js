'use strict';
const SHEETS=['Agenda da família','Plano do dia','Tarefas da família','Rotina diária','Rotina semanal','Rotina mensal','Refeições da semana','Opções de refeições','Receitas da semana','Lista de compras','Despensa','Orçamento mensal','Registo de despesas'];
const SUBS=['A semana de todos num só sítio','Um passo de cada vez','Toda a gente ajuda','Pequenos hábitos, todos os dias','Um foco por dia, nada acumula','Limpezas mais profundas, repartidas','O que se come cá em casa','Escreva o código no planeamento semanal','Para 4 pessoas','Pela ordem em que percorre a loja','Inventário e validades','O que entra, o que sai e o que fica','Controlo diário e resumo'];

function buildPDF(ids,blank){
 const doc=new jspdf.jsPDF({orientation:'portrait',unit:'mm',format:'a4'});
 for(const [f,k,st] of [['titulo','titulo','normal'],['texto','texto','normal'],['textob','texto','bold']]){doc.addFileToVFS(f+'.ttf',PDFFONTS[f]);doc.addFont(f+'.ttf',k,st)}
 const D=blank?{...S,pantry:[],shop:[],expenses:[],weeks:{},months:{},basicsOk:{},pantryNotes:'',store:'',shopBudget:'',shopPaid:'',goals:S.goals.map(g=>({t:g.t})),family:S.family.map(f=>({id:f.id,t:f.t}))}:S;
 const w=D.weeks[week]||{},m=D.months[month]||{};
 const BROWN=[74,52,40],CLAY=[169,113,90],SOFT=[237,227,216],LINE=[205,188,170],INK=[47,36,29],MUT=[109,90,76];
 const X=12,WIDTH=186;
 const clean=v=>String(v??'').replace(/ /g,' ').replace(/[^\x20-\x7e\xa0-\xff€–—‘’“”•…\n]/g,'');
 const text=(t,x,y,o={})=>{doc.setFont(o.title?'titulo':'texto',o.bold?'bold':'normal');doc.setFontSize(o.size||9);doc.setTextColor(...(o.color||INK));doc.text(clean(t),x,y,o.opt)};
 const wrap=(t,width,size=9)=>{doc.setFont('texto','normal');doc.setFontSize(size);return doc.splitTextToSize(clean(t),width)};
 const check=(x,y,on)=>{doc.setDrawColor(...CLAY);doc.setLineWidth(.3);doc.roundedRect(x,y,3.3,3.3,.7,.7);if(on){doc.setDrawColor(...BROWN);doc.setLineWidth(.6);doc.line(x+.7,y+1.7,x+1.4,y+2.5);doc.line(x+1.4,y+2.5,x+2.7,y+.8)}};
 const rule=(x,y,width)=>{doc.setDrawColor(...LINE);doc.setLineWidth(.2);doc.line(x,y,x+width,y)};
 const heading=(t,x,y,width)=>{doc.setFillColor(...SOFT);doc.roundedRect(x,y,width,7,2,2,'F');text(t,x+3,y+5.2,{title:true,size:13,color:BROWN})};
 const items=(list,x,y,width,step=5.8)=>list.forEach((it,i)=>{const yy=y+i*step;check(x,yy,it.on);if(it.t)text(wrap(it.t,width-6,8.5)[0],x+5,yy+2.8,{size:8.5});else rule(x+5,yy+3.2,width-6)});
 const notes=(title,value,x,y,width,height)=>{heading(title,x,y,width);doc.setDrawColor(...LINE);doc.setLineWidth(.2);doc.roundedRect(x,y+8,width,height,2,2);
  const lines=wrap(value,width-5).slice(0,Math.max(0,Math.floor((height-2)/4.3)));lines.forEach((l,i)=>text(l,x+2.5,y+13+i*4.3));
  if(!value)for(let yy=y+16;yy<y+8+height-2;yy+=7)rule(x+3,yy,width-6)};
 /* células true/false desenham um quadrado de verificação */
 const table=o=>doc.autoTable({theme:'grid',margin:{left:o.x??X,right:210-(o.x??X)-(o.width??WIDTH),top:34,bottom:10},tableWidth:o.width??WIDTH,startY:o.y??34,head:o.head,
  body:o.body.map(r=>r.map(c=>typeof c==='string'?clean(c):c)),columnStyles:o.cols||{},rowPageBreak:'avoid',
  styles:{font:'texto',fontStyle:'normal',fontSize:o.size||8.5,cellPadding:o.pad??1.4,textColor:INK,lineColor:LINE,lineWidth:.2,minCellHeight:o.h||6,valign:'middle',overflow:'linebreak'},
  headStyles:{fillColor:BROWN,textColor:255,fontStyle:'bold'},
  didParseCell:d=>{if(d.section==='body'&&typeof d.cell.raw==='boolean')d.cell.text=['']},
  didDrawCell:d=>{if(d.section==='body'&&typeof d.cell.raw==='boolean')check(d.cell.x+d.cell.width/2-1.65,d.cell.y+d.cell.height/2-1.65,d.cell.raw)}});
 const pad=(rows,n,empty)=>{while(rows.length<n)rows.push(empty());return rows};
 let first=true;
 function page(i,label){if(!first)doc.addPage();first=false;
  /* arco decorativo */
  doc.setDrawColor(...CLAY);doc.setLineWidth(.5);doc.line(X+1,24,X+1,15);doc.line(X+11,24,X+11,15);doc.lines([[0,-6.6,10,-6.6,10,0]],X+1,15);doc.circle(X+6,16,1.8);doc.line(X-1,24,X+13,24);
  text(SHEETS[i],X+17,18,{title:true,size:23,color:BROWN});text(SUBS[i],X+17,23.5,{size:9,color:MUT});
  if(label)text(label,198,29.5,{size:9,color:MUT,opt:{align:'right'}});rule(X,31,WIDTH)}
 const NAMES=['Segunda','Terça','Quarta','Quinta','Sexta','Sábado','Domingo'];
 const weekL=blank?'Semana de ______________':'Semana de '+short(week)+' a '+short(addDays(week,6));
 const monthL=blank?'Mês ____________  Ano ______':parse(month+'-15').toLocaleDateString('pt-PT',{month:'long',year:'numeric'});
 const val=v=>v?money(num(v)):'';
 const days=p=>DAYS.map((_,i)=>!!p?.[i]);
 const dayW=Object.fromEntries(DAYS.map((_,i)=>[i+1,{cellWidth:12}]));
 const monthExpenses=D.expenses.filter(e=>e.date.startsWith(month)).sort((a,b)=>a.date.localeCompare(b.date));

 const draw=[
 ()=>{page(0,weekL);
  const L=i=>{const d=addDays(week,i),o=[];if(!blank){bdaysOn(d).forEach(z=>o.push('Aniv.: '+z.name));eventsOn(d).forEach(z=>o.push((z.time?z.time+' ':'')+z.t+(z.who?' ['+(S.people.find(q=>q.id===z.who)?.code||'')+']':'')))}return o.join('\n')};
  const T=i=>blank?'':S.people.map(q=>{const l=pendingFor(q.id,addDays(week,i));return l.length?'['+q.code+'] '+l.join(', '):''}).filter(Boolean).join('\n');
  const N=i=>blank?'':[0,1,2].map(j=>w.agenda?.[i]?.[j]||'').filter(Boolean).join(' / ');
  table({head:[['Dia','Eventos e aniversários','Tarefas por pessoa','Notas']],h:21,size:8,cols:{0:{cellWidth:22,fontStyle:'bold'},1:{cellWidth:56},2:{cellWidth:62},3:{cellWidth:46}},body:NAMES.map((d,i)=>[blank?d:d+' '+parse(addDays(week,i)).getDate(),L(i),T(i),N(i)])});
  let y=doc.lastAutoTable.finalY+5;if(y>230){doc.addPage();y=20}
  heading('Códigos',X,y,WIDTH);text(S.people.map(q=>q.code+' = '+q.name).join('     '),X+3,y+13,{size:9});
  heading('Lembretes e contas a pagar',X,y+20,WIDTH);items([0,1,2,3].map(i=>({t:w.rem?.[i]||'',on:w.remOk?.[i]})),X+2,y+30,180,7)},
 ()=>{page(1,blank?'Data ______________':parse(selDate()).toLocaleDateString('pt-PT',{weekday:'long',day:'numeric',month:'long'}));
  const rows=blank?pad([],22,()=>[false,'','','']):planItems().map(x=>[!!get(x.done),get(x.time)||'',x.t,x.sub+(x.who?' ['+(S.people.find(q=>q.id===x.who)?.code||'')+']':'')]);
  table({head:[['Feita','Hora','Tarefa','Área']],h:blank?9:7,cols:{0:{cellWidth:14},1:{cellWidth:18},2:{cellWidth:110},3:{cellWidth:44}},body:rows});
  let y=doc.lastAutoTable.finalY+5;if(y>250){doc.addPage();y=20}notes('Notas','',X,y,WIDTH,Math.min(40,277-y))},
 ()=>{page(2,weekL);
  table({head:[['Tarefa','Responsável',...DAYS]],h:10,cols:{0:{cellWidth:70},1:{cellWidth:32},...Object.fromEntries(DAYS.map((_,i)=>[i+2,{cellWidth:12}]))},body:pad(D.family.map(t=>[t.t,(q=>q?q.code+' '+q.name:'')(S.people.find(z=>z.id===t.who)),...days(w.family?.[t.id])]),16,()=>['','',...days()])});
  let y=doc.lastAutoTable.finalY+5;if(y>250){doc.addPage();y=20}notes('Notas',w.familyNotes||'',X,y,WIDTH,Math.min(40,277-y))},
 ()=>{page(3,weekL);const body=[];Object.keys(D.daily).forEach(g=>{body.push([{content:g,colSpan:8,styles:{fillColor:SOFT,fontStyle:'bold'}}]);D.daily[g].forEach(t=>body.push([t.t,...days(w.daily?.[t.id])]))});
  table({head:[['Tarefa',...DAYS]],body,h:8.5,cols:{0:{cellWidth:102},...dayW}});
  let y=doc.lastAutoTable.finalY+5;if(y>250){doc.addPage();y=20}notes('Notas',w.dailyNotes||'',X,y,WIDTH,Math.min(40,277-y))},
 ()=>{page(4,weekL);const byDay=DAYS.map(()=>[]);D.weekly.forEach((g,oi)=>g.tasks.forEach(t=>byDay[blank?oi:wdayOf(t.id,oi)].push(t)));
  byDay.forEach((list,i)=>{const x=X+(i%2)*95,y=34+Math.floor(i/2)*63;heading(NAMES[i]+(blank?'':' '+parse(addDays(week,i)).getDate()),x,y,91);
    items(list.map(t=>({t:t.t,on:w.weekly?.[t.id]})),x+2,y+10,87,Math.min(6.4,50/Math.max(1,list.length)))});
  heading('Extras e notas',X+95,223,91);items([0,1,2].map(i=>({t:w.extra?.[i]||'',on:w.extraOk?.[i]})),X+97,233,87,7);
  wrap(w.weeklyNotes||'',87).slice(0,6).forEach((l,i)=>text(l,X+97,258+i*4.3))},
 ()=>{page(5,monthL);D.monthly.forEach((room,i)=>{const x=X+(i%2)*95,y=34+Math.floor(i/2)*70;heading(room.name,x,y,91);
    items(room.tasks.map(t=>({t:t.t,on:m.done?.[t.id]})),x+2,y+11,87,Math.min(7.5,56/Math.max(1,room.tasks.length)))});
  [1,2,3,4].forEach((n,i)=>notes('Semana '+n,m.focus?.[n]||'',X+i*47,247,45,30))},
 ()=>{page(6,weekL+(w.people?' · '+w.people+' pessoas':''));
  const chosen=(i,k)=>{const id=w.meals?.[i]?.[k];return id?id+' '+optName(id):''};
  text('Pequeno-almoço: '+D.base.pa,X,38,{size:8.5,color:MUT});text('Lanches: '+D.base.lm+' · '+D.base.lt,X,43,{size:8.5,color:MUT});
  table({y:47,head:[['Dia','Almoço','Acompanhamento','Sopa','Jantar','Sobremesa']],h:20,cols:{0:{cellWidth:24,fontStyle:'bold'},1:{cellWidth:36},2:{cellWidth:30},3:{cellWidth:30},4:{cellWidth:36},5:{cellWidth:30}},
   body:NAMES.map((d,i)=>[blank?d:d+' '+parse(addDays(week,i)).getDate(),...['lunch','side','soup','dinner','dessert'].map(k=>chosen(i,k))])});
  let y=doc.lastAutoTable.finalY+5;if(y>240){doc.addPage();y=20}
  notes('Preparar com antecedência',w.prep||'',X,y,91,Math.min(70,277-y));notes('Ingredientes a comprar',w.ingredients||'',X+95,y,91,Math.min(70,277-y))},
 ()=>{[['C','P','V','M'],['S','A','D']].forEach(set=>{page(7);set.forEach((g,c)=>{const x=X+(c%2)*95,y=34+Math.floor(c/2)*127,list=D.options[g];heading(GROUPS[g]+' · '+g,x,y,91);
    const step=Math.min(7.2,112/Math.max(1,list.length));list.forEach((o,i)=>{const yy=y+13+i*step;text(o.id,x+2,yy,{bold:true,size:8,color:CLAY});text(wrap(o.t,77,8.5)[0]||'',x+12,yy,{size:8.5})})})})},
 ()=>{const ids=[];if(!blank)for(let i=0;i<7;i++)for(const k of ['lunch','side','soup','dinner','dessert']){const id=w.meals?.[i]?.[k];if(id&&!ids.includes(id))ids.push(id)}
  page(8,weekL);
  if(blank){[0,1].forEach(n=>{const y=34+n*124;heading('Receita',X,y,WIDTH);notes('Ingredientes','',X,y+11,60,98);notes('Preparação','',X+64,y+11,122,98)});return}
  if(!ids.length){text('Ainda não há pratos escolhidos para esta semana. Escolha-os em Cozinha > Semana.',X,42);return}
  let y=36;ids.forEach(id=>{const o=Object.values(D.options).flat().find(x=>x.id===id);if(!o)return;const r=recipeOf(o);
   const ing=wrap(r.ing.split('\n').filter(Boolean).join(' · ')||'Sem ingredientes registados',WIDTH-4);
   const steps=r.steps.split('\n').filter(Boolean).map((s,i)=>wrap((i+1)+'. '+s,WIDTH-4));
   const h=10+ing.length*4.3+3+steps.reduce((a,s)=>a+s.length*4.3,0)+6;if(y+h>287&&y>36){doc.addPage();y=16}
   heading(id+' · '+o.t,X,y,WIDTH);y+=12;ing.forEach(l=>{text(l,X+2,y,{color:MUT});y+=4.3});y+=2;
   steps.forEach(s=>s.forEach(l=>{if(y>287){doc.addPage();y=16}text(l,X+2,y);y+=4.3}));y+=6})},
 ()=>{page(9,blank?'Data ______  Loja ____________':[D.store,D.shopBudget?'Orçamento '+val(D.shopBudget):''].filter(Boolean).join(' · '));
  const per=SECS.map(s=>D.shop.filter(x=>x.sec===s));
  SECS.forEach((s,i)=>{const x=X+(i%2)*95,y=34+Math.floor(i/2)*59;heading(s,x,y,91);items(pad(per[i].slice(0,8).map(a=>({t:a.t,on:a.ok})),8,()=>({t:''})),x+2,y+10,87)});
  text('Total estimado (€) ____________      Total pago (€) '+(D.shopPaid?val(D.shopPaid):'____________'),X,278,{size:10});
  const rest=per.flatMap((l,i)=>l.slice(8).map(a=>[SECS[i],a.t,!!a.ok]));if(rest.length){page(9,'Continuação');table({head:[['Secção','Artigo','Comprado']],body:rest})}},
 ()=>{page(10,blank?'Revisto em ______________':'Revisto em '+short(iso(new Date())));
  table({head:[['Produto','Categoria','Qtd.','Validade','Mín.','Local','Comprar']],h:8,cols:{0:{cellWidth:52},1:{cellWidth:36},2:{cellWidth:14},3:{cellWidth:26},4:{cellWidth:14},5:{cellWidth:28},6:{cellWidth:16}},
   body:pad(D.pantry.map(x=>[x.name||'',x.cat||'',x.qty||'',x.val?parse(x.val).toLocaleDateString('pt-PT'):'',x.min||'',x.loc||'',x.min!==''&&x.min!=null&&num(x.qty)<num(x.min)]),18,()=>['','','','','','',false])});
  let y=doc.lastAutoTable.finalY+5;if(y>225){doc.addPage();y=20}
  heading('Básicos a ter sempre',X,y,115);D.basics.forEach((b,i)=>items([{t:b.t,on:D.basicsOk[b.id]}],X+2+(i%2)*57,y+10+Math.floor(i/2)*6.5,54));
  notes('Notas',D.pantryNotes,X+119,y,67,30)},
 ()=>{page(11,monthL);const sum=(o,list,f)=>list.reduce((a,c)=>a+num(o?.[c]?.[f]),0);const cv=c=>monthExpenses.filter(e=>e.cat===c).reduce((a,e)=>a+num(e.val),0);
  const real=list=>list===CATS?c=>cv(c):c=>0;
  const col=(title,list,o,x,y)=>{heading(title,x,y,91);const isVar=list!==INCOME;const rv=c=>isVar?(cv(c)?money(cv(c)):''):val(o?.[c]?.r);
   table({x,y:y+8,width:91,h:6,pad:1,head:[['','Previsto','Real']],cols:{0:{cellWidth:47},1:{cellWidth:22,halign:'right'},2:{cellWidth:22,halign:'right'}},
    body:[...list.map(c=>[c,val(o?.[c]?.p),rv(c)]),['TOTAL',blank?'':money(sum(o,list,'p')),blank?'':money(isVar?list.reduce((a,c)=>a+cv(c),0):sum(o,list,'r'))]]});return doc.lastAutoTable.finalY};
  const a=col('Rendimentos',INCOME,m.inc,X,34);col('Despesas fixas',FIXED,m.fix,X,a+5);
  const b=col('Despesas variáveis',CATS,m.vari,X+95,34);
  heading('Poupança e objetivos',X+95,b+5,91);table({x:X+95,y:b+13,width:91,h:6,pad:1,head:[['Objetivo','Meta','Poupado']],body:D.goals.map(g=>[g.t,val(g.goal),val(g.have)])});
  const t=blank?null:totals();
  [['Rendimentos',t?money(t.incR):''],['Despesas',t?money(t.outR):''],['Saldo do mês',t?money(t.bal):''],['Poupança',val(m.saved)],['% poupado',t?t.pct+'%':'']].forEach(([n,v],i)=>{const x=X+i*37.5;heading(n,x,215,36);doc.setDrawColor(...LINE);doc.roundedRect(x,223,36,14,2,2);text(v,x+18,232,{bold:true,size:11,opt:{align:'center'}})})},
 ()=>{page(12,monthL+(m.varBudget?' · Orçamento variável '+val(m.varBudget):''));
  table({h:7,head:[['Data','Descrição','Categoria','Pagamento','Valor']],cols:{0:{cellWidth:22},1:{cellWidth:74},2:{cellWidth:40},3:{cellWidth:27},4:{cellWidth:23,halign:'right'}},
   body:pad(monthExpenses.map(e=>[parse(e.date).toLocaleDateString('pt-PT'),e.desc,e.cat,e.pay,money(num(e.val))]),21,()=>['','','','',''])});
  let y=doc.lastAutoTable.finalY+5;if(y>205){doc.addPage();y=20}
  const sums=(blank?CATS:[...CATS,...FIXED]).map(c=>[c,monthExpenses.filter(e=>e.cat===c).reduce((a,e)=>a+num(e.val),0)]).filter(z=>blank||z[1]);
  heading('Resumo por categoria',X,y,91);table({x:X,y:y+8,width:91,h:5.2,pad:.8,head:[['Categoria','Total']],cols:{1:{cellWidth:28,halign:'right'}},body:[...sums.map(([c,v])=>[c,v?money(v):'']),['TOTAL',blank?'':money(sums.reduce((a,s)=>a+s[1],0))]]});
  notes('Notas e metas do mês',m.notes||'',X+95,y,91,60)}];
 ids.forEach(i=>draw[i]());
 return doc}
