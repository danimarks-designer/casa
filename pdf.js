'use strict';
const SHEETS=['Despensa','Armários','Rotina diária','Rotina semanal','Rotina mensal','Refeições da semana','Opções de refeições','Lista de compras','Orçamento mensal','Registo de despesas','Tarefas da família','Agenda da família'];
const SUBS=['Inventário e controlo de validades','Mapa do que está onde, prateleira a prateleira','Pequenos hábitos, todos os dias','Um foco por dia: nada acumula','Limpezas mais profundas, repartidas pelo mês','Base fixa e pratos escolhidos da lista','Escreva o código no planeamento semanal','Por secção, pela ordem em que percorre a loja','Previsto vs. real: o que entra, o que sai e o que fica','Controlo diário e resumo por categoria','Toda a gente ajuda','A semana de todos num só sítio'];

function buildPDF(ids,blank){
 const doc=new jspdf.jsPDF({orientation:'landscape',unit:'mm',format:'a4'});
 const D=blank?{...S,pantry:[],cupboards:[],shop:[],expenses:[],weeks:{},months:{},basicsOk:{},pantryNotes:'',store:'',shopBudget:'',shopPaid:'',goals:S.goals.map(g=>({t:g.t})),family:S.family.map(f=>({id:f.id,t:f.t}))}:S;
 const w=D.weeks[week]||{},m=D.months[month]||{};
 const GREEN=[74,52,40],SOFT=[237,227,216],W0=297,X=12,WIDTH=273;
 const clean=v=>String(v??'').replace(/ /g,' ').replace(/[^\x20-\x7e\xa0-\xff€–—‘’“”•…\n]/g,'');
 const text=(t,x,y,o={})=>{doc.setFont('helvetica',o.bold?'bold':'normal');doc.setFontSize(o.size||9);doc.setTextColor(...(o.color||[35,48,42]));doc.text(clean(t),x,y,o.opt)};
 const fit=(t,width,size=9)=>{doc.setFontSize(size);return doc.splitTextToSize(clean(t),width)[0]||''};
 const check=(x,y,on)=>{doc.setDrawColor(...GREEN);doc.setLineWidth(.3);doc.rect(x,y,3.2,3.2);if(on){doc.setLineWidth(.6);doc.line(x+.6,y+1.7,x+1.4,y+2.5);doc.line(x+1.4,y+2.5,x+2.7,y+.7)}};
 const heading=(t,x,y,width)=>{doc.setFillColor(...SOFT);doc.roundedRect(x,y,width,6,1.5,1.5,'F');text(t,x+2,y+4.2,{bold:true,color:GREEN})};
 const items=(list,x,y,width,step=5.6)=>list.forEach((it,i)=>{const yy=y+i*step;check(x,yy,it.on);text(fit(it.t,width-6),x+5,yy+2.8);if(!it.t){doc.setDrawColor(210);doc.setLineWidth(.2);doc.line(x+5,yy+3,x+width,yy+3)}});
 const notes=(title,value,x,y,width,height)=>{heading(title,x,y,width);doc.setDrawColor(200);doc.setLineWidth(.2);doc.roundedRect(x,y+7,width,height,1.5,1.5);
  doc.setFontSize(9);const lines=doc.splitTextToSize(clean(value),width-4).slice(0,Math.floor((height-2)/4));lines.forEach((l,i)=>text(l,x+2,y+11.5+i*4))};
 /* as células true/false desenham um quadrado de verificação */
 const table=(o)=>doc.autoTable({theme:'grid',margin:{left:o.x??X,right:W0-(o.x??X)-(o.width??WIDTH),top:28,bottom:8},tableWidth:o.width??WIDTH,startY:o.y??28,head:o.head,
  body:o.body.map(r=>r.map(c=>typeof c==='string'||typeof c==='number'?clean(c):c?.box!==undefined?{...c,content:clean(c.content)}:c)),columnStyles:o.cols||{},rowPageBreak:'avoid',
  styles:{font:'helvetica',fontSize:o.size||8.5,cellPadding:o.pad??1.4,textColor:[35,48,42],lineColor:[205,200,190],lineWidth:.2,minCellHeight:o.h||6,valign:'middle',overflow:'linebreak'},
  headStyles:{fillColor:GREEN,textColor:255,fontStyle:'bold'},
  didParseCell:d=>{if(d.section!=='body')return;if(typeof d.cell.raw==='boolean')d.cell.text=[''];else if(d.cell.raw?.box!==undefined)d.cell.styles.cellPadding={top:1.4,bottom:1.4,right:1,left:5.5}},
  didDrawCell:d=>{if(d.section==='body'&&d.cell.raw?.box!==undefined)check(d.cell.x+1.2,d.cell.y+d.cell.height/2-1.6,d.cell.raw.box);
   if(d.section==='body'&&typeof d.cell.raw==='boolean')check(d.cell.x+d.cell.width/2-1.6,d.cell.y+d.cell.height/2-1.6,d.cell.raw)}});
 const pad=(rows,n,empty)=>{while(rows.length<n)rows.push(empty());return rows};
 let first=true;
 function page(i,label){if(!first)doc.addPage();first=false;
  doc.setFillColor(...GREEN);doc.roundedRect(X,8,14,14,3,3,'F');text(String(i+1).padStart(2,'0'),X+7,17,{bold:true,size:12,color:[255,255,255],opt:{align:'center'}});
  text(SHEETS[i],X+18,15,{bold:true,size:17,color:GREEN});text(SUBS[i],X+18,20.5,{size:9,color:[107,117,111]});
  if(label)text(label,W0-X,15,{size:10,opt:{align:'right'}})}
 const weekL='Semana de '+(blank?'____________':short(week)+' a '+short(addDays(week,6)));
 const monthL=blank?'Mês ________  Ano ______':parse(month+'-15').toLocaleDateString('pt-PT',{month:'long',year:'numeric'});
 const val=v=>v?money(num(v)):'';
 const days=p=>DAYS.map((_,i)=>!!p?.[i]);

 const draw=[
 ()=>{page(0,blank?'Data da revisão ________':'Revisto em '+short(iso(new Date())));
  table({head:[['Produto','Categoria','Qtd.','Validade','Mín.','Local','Comprar']],cols:{0:{cellWidth:70},1:{cellWidth:50},2:{cellWidth:20},3:{cellWidth:35},4:{cellWidth:20},6:{cellWidth:20}},
   body:pad(D.pantry.map(x=>[x.name||'',x.cat||'',x.qty||'',x.val?parse(x.val).toLocaleDateString('pt-PT'):'',x.min||'',x.loc||'',x.min!==''&&x.min!=null&&num(x.qty)<num(x.min)]),11,()=>['','','','','','',false])});
  let y=doc.lastAutoTable.finalY+4;if(y>160){doc.addPage();y=15}
  heading('Básicos a ter sempre',X,y,170);D.basics.forEach((b,i)=>items([{t:b.t,on:D.basicsOk[b.id]}],X+2+(i%2)*85,y+9+Math.floor(i/2)*5.6,80));
  notes('Notas',D.pantryNotes,X+176,y,97,26)},
 ()=>{(D.cupboards.length?D.cupboards:[{shelves:['Prateleira 1','Prateleira 2','Prateleira 3','Prateleira 4','Prateleira 5','Gaveta 1','Gaveta 2','Porta / chão'].map(n=>({n}))}]).forEach(c=>{
   page(1,c.name?c.name+(c.date?' · '+short(c.date):''):'Armário / divisão ________________');
   table({head:[['Prateleira / gaveta','Conteúdo','Etiqueta','Arrumado']],width:185,cols:{0:{cellWidth:38},2:{cellWidth:40},3:{cellWidth:20}},h:9,body:c.shelves.map(s=>[s.n,s.content||'',s.label||'',!!s.done])});
   const y=doc.lastAutoTable.finalY+5;
   heading('Passos de arrumação',202,28,83);items(STEPS.map((t,i)=>({t,on:c.steps?.[i]})),204,37,80,7);
   [['Ficar','keep'],['Doar / vender','give'],['Deitar fora','bin']].forEach(([t,k],i)=>notes(t,c[k]||'',X+i*92,Math.max(y,120),89,55))})},
 ()=>{page(2,weekL);const body=[];Object.keys(D.daily).forEach(g=>{body.push([{content:g,colSpan:9,styles:{fillColor:SOFT,fontStyle:'bold'}}]);D.daily[g].forEach(t=>body.push([t.t,...days(w.daily?.[t.id]),'']))});
  table({head:[['Tarefa',...DAYS,'Notas']],body,h:5.6,pad:1,cols:{0:{cellWidth:90},...Object.fromEntries(DAYS.map((_,i)=>[i+1,{cellWidth:13}]))}});
  if(w.dailyNotes){const y=doc.lastAutoTable.finalY+3;if(y>175){doc.addPage();notes('Notas',w.dailyNotes,X,15,WIDTH,30)}else notes('Notas',w.dailyNotes,X,y,WIDTH,Math.min(30,190-y))}},
 ()=>{page(3,weekL);const rows=Math.max(...D.weekly.map(d=>d.tasks.length));
  table({head:[['Segunda','Terça','Quarta','Quinta','Sexta','Sábado','Domingo'],D.weekly.map(d=>clean(d.focus))],h:9,size:8,cols:Object.fromEntries(DAYS.map((_,i)=>[i,{cellWidth:39}])),
   body:Array.from({length:rows},(_,r)=>D.weekly.map(d=>{const t=d.tasks[r];return t?{content:t.t,box:!!w.weekly?.[t.id]}:''}))});
  const y=Math.max(doc.lastAutoTable.finalY+5,130);if(y>165){doc.addPage()}const yy=y>165?15:y;
  heading('Extras da semana',X,yy,134);items([0,1,2].map(i=>({t:w.extra?.[i]||'',on:w.extraOk?.[i]})),X+2,yy+9,130,7);notes('Notas',w.weeklyNotes||'',X+139,yy,134,28)},
 ()=>{page(4,monthL);let y=28;for(let r=0;r<2;r++){const row=D.monthly.slice(r*3,r*3+3),n=Math.max(...row.map(x=>x.tasks.length));
    row.forEach((room,c)=>{heading(room.name,X+c*92,y,89);items(room.tasks.map(t=>({t:t.t,on:m.done?.[t.id]})),X+2+c*92,y+8,86)});y+=12+n*5.6;}
  if(y>170){doc.addPage();y=15}[1,2,3,4].forEach((n,i)=>notes('Semana '+n,m.focus?.[n]||'',X+i*69,y,66,Math.min(28,190-y)))},
 ()=>{page(5,weekL+(w.people?' · '+w.people+' pessoas':''));
  const chosen=id=>id?id+' '+optName(id):'';const row=(t,k)=>[t,...DAYS.map((_,i)=>chosen(w.meals?.[i]?.[k]))];const fixed=(t,v)=>[t,{content:clean(v),colSpan:7,styles:{halign:'center',fontStyle:'italic'}}];
  table({head:[['Refeição','Segunda','Terça','Quarta','Quinta','Sexta','Sábado','Domingo']],h:11,size:8,cols:{0:{cellWidth:35,fontStyle:'bold'},...Object.fromEntries(DAYS.map((_,i)=>[i+1,{cellWidth:34}]))},
   body:[fixed('Pequeno-almoço',D.base.pa),fixed('Lanche da manhã',D.base.lm),row('Almoço · prato','lunch'),row('Almoço · acompanhamento','side'),fixed('Lanche da tarde',D.base.lt),row('Jantar · sopa','soup'),row('Jantar · prato','dinner'),row('Sobremesa','dessert')]});
  let y=doc.lastAutoTable.finalY+4;if(y>165){doc.addPage();y=15}
  notes('Preparar com antecedência',w.prep||'',X,y,134,Math.min(34,190-y));notes('Ingredientes a comprar',w.ingredients||'',X+139,y,134,Math.min(34,190-y))},
 ()=>{[['C','P','V'],['M','S','A','D']].forEach(set=>{page(6);const cw=WIDTH/set.length;
   set.forEach((g,c)=>{const x=X+c*cw;heading(GROUPS[g]+' · '+g,x,28,cw-3);let y=38;D.options[g].forEach(o=>{if(y>196)return;text(o.id,x+1,y,{bold:true,size:8});doc.setFontSize(8);const l=doc.splitTextToSize(clean(o.t),cw-14);l.forEach((s,i)=>text(s,x+11,y+i*3.6,{size:8}));y+=Math.max(1,l.length)*3.6+3.2})})})},
 ()=>{page(7,blank?'Data ______  Loja ____________  Orçamento ______ €':[D.store,D.shopBudget?'Orçamento '+val(D.shopBudget):''].filter(Boolean).join(' · '));
  const cw=WIDTH/4;const per=SECS.map(s=>D.shop.filter(x=>x.sec===s));
  SECS.forEach((s,i)=>{const x=X+(i%4)*cw,y=28+Math.floor(i/4)*80;heading(s,x,y,cw-3);items(pad(per[i].slice(0,12).map(a=>({t:a.t,on:a.ok})),12,()=>({t:''})),x+1,y+9,cw-5)});
  text('Total estimado (€) ____________      Total pago (€) '+(D.shopPaid?val(D.shopPaid):'____________'),X,196,{size:10});
  const rest=per.flatMap((l,i)=>l.slice(12).map(a=>[SECS[i],a.t,!!a.ok]));if(rest.length){page(7,'Continuação');table({head:[['Secção','Artigo','Comprado']],body:rest})}},
 ()=>{page(8,monthL);const sum=(o,list,f)=>list.reduce((a,c)=>a+num(o?.[c]?.[f]),0);const cv=c=>D.expenses.filter(e=>e.date.startsWith(month)&&e.cat===c).reduce((a,e)=>a+num(e.val),0);
  const t=blank?null:totals();const total=(p,r)=>[{content:'Total',styles:{fontStyle:'bold'}},blank?'':money(p),blank?'':money(r)];
  const col=(title,list,o,real,x)=>{heading(title,x,28,89);table({x,y:35,width:89,h:6,pad:1,head:[['','Previsto','Real']],cols:{0:{cellWidth:45},1:{cellWidth:22,halign:'right'},2:{cellWidth:22,halign:'right'}},
    body:[...list.map(c=>[c,val(o?.[c]?.p),real(c)]),total(sum(o,list,'p'),list.reduce((a,c)=>a+num(real===cvr?cv(c):o?.[c]?.r),0))]});return doc.lastAutoTable.finalY};
  const rr=o=>c=>val(o?.[c]?.r),cvr=c=>cv(c)?money(cv(c)):'';
  let y=col('Rendimentos',INCOME,m.inc,rr(m.inc),X);
  heading('Poupança e objetivos',X,y+4,89);table({x:X,y:y+11,width:89,h:6,pad:1,head:[['Objetivo','Meta','Poupado']],body:D.goals.map(g=>[g.t,val(g.goal),val(g.have)])});
  col('Despesas fixas',FIXED,m.fix,rr(m.fix),X+92);col('Despesas variáveis',CATS,m.vari,cvr,X+184);
  const sumRows=[['Total rendimentos',t?money(t.incR):''],['Total despesas',t?money(t.outR):''],['Saldo do mês',t?money(t.bal):''],['Poupança do mês',val(m.saved)],['% poupado',t?t.pct+'%':'']];
  sumRows.forEach(([a,b],i)=>{const x=X+i*55;heading(a,x,164,52);doc.setDrawColor(200);doc.roundedRect(x,171,52,12,1.5,1.5);text(b,x+26,178.5,{bold:true,size:12,opt:{align:'center'}})})},
 ()=>{page(9,monthL+(m.varBudget?' · Orçamento variável '+val(m.varBudget):''));const list=D.expenses.filter(e=>e.date.startsWith(month)).sort((a,b)=>a.date.localeCompare(b.date));
  const sums=CATS.map(c=>[c,list.filter(e=>e.cat===c).reduce((a,e)=>a+num(e.val),0)]);
  heading('Resumo por categoria',202,28,83);table({x:202,y:35,width:83,h:6,pad:1,head:[['Categoria','Total']],cols:{1:{cellWidth:28,halign:'right'}},body:[...sums.map(([c,v])=>[c,v?money(v):'']),['Total',blank?'':money(sums.reduce((a,s)=>a+s[1],0))]]});
  notes('Notas e metas do mês',m.notes||'',202,doc.lastAutoTable.finalY+4,83,45);
  doc.setPage(doc.getNumberOfPages());
  table({width:186,h:6.5,head:[['Data','Descrição','Categoria','Pagamento','Valor']],cols:{0:{cellWidth:22},2:{cellWidth:38},3:{cellWidth:27},4:{cellWidth:24,halign:'right'}},
   body:pad(list.map(e=>[parse(e.date).toLocaleDateString('pt-PT'),e.desc,e.cat,e.pay,money(num(e.val))]),22,()=>['','','','',''])})},
 ()=>{page(10,weekL);
  table({head:[['Tarefa','Responsável',...DAYS,'Notas']],h:9.5,cols:{0:{cellWidth:82},1:{cellWidth:35},...Object.fromEntries(DAYS.map((_,i)=>[i+2,{cellWidth:13}]))},body:pad(D.family.map(t=>[t.t,t.who||'',...days(w.family?.[t.id]),'']),15,()=>['','',...days(),''])});
  if(w.familyNotes){let y=doc.lastAutoTable.finalY+3;if(y>175){doc.addPage();y=15}notes('Notas',w.familyNotes,X,y,WIDTH,Math.min(28,190-y))}},
 ()=>{page(11,weekL);
  table({head:[['Dia',...['Segunda','Terça','Quarta','Quinta','Sexta','Sábado','Domingo'].map((d,i)=>blank?d:d+' '+parse(addDays(week,i)).getDate())]],h:22,size:8,cols:{0:{cellWidth:21,fontStyle:'bold'},...Object.fromEntries(DAYS.map((_,i)=>[i+1,{cellWidth:36}]))},
   body:['Manhã','Tarde','Noite'].map((p,j)=>[p,...DAYS.map((_,i)=>w.agenda?.[i]?.[j]||'')])});
  let y=doc.lastAutoTable.finalY+4;if(y>150){doc.addPage();y=15}
  notes('Compromissos importantes',w.important||'',X,y,89,36);notes('Aniversários e datas',w.birthdays||'',X+92,y,89,36);
  heading('Lembretes e contas a pagar',X+184,y,89);items([0,1,2,3].map(i=>({t:w.rem?.[i]||'',on:w.remOk?.[i]})),X+186,y+10,86,7)}];
 ids.forEach(i=>draw[i]());
 return doc}
