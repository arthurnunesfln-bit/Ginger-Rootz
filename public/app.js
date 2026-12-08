{
const SEED={
insumos:[
{id:"acucar",nome:"Açúcar orgânico",classe:"Matéria-prima",unidade:"kg",conteudo:1,precoEmb:8,fator:1,fornecedor:""},
{id:"agua",nome:"Água",classe:"Matéria-prima",unidade:"l",conteudo:20,precoEmb:18,fator:1,fornecedor:""},
{id:"gengibre",nome:"Gengibre",classe:"Matéria-prima",unidade:"kg",conteudo:1,precoEmb:21,fator:1,fornecedor:"Mercado Livre"},
{id:"limao-suco",nome:"Suco de limão taiti",classe:"Matéria-prima",unidade:"kg",conteudo:1,precoEmb:9,fator:6.27,fornecedor:""},
{id:"hibisco",nome:"Hibisco (flor seca)",classe:"Matéria-prima",unidade:"kg",conteudo:1,precoEmb:88,fator:1,fornecedor:""},
{id:"cha-hibisco",nome:"Chá de hibisco (sachê)",classe:"Matéria-prima",unidade:"und",conteudo:10,precoEmb:6,fator:1,fornecedor:""},
{id:"polpa-limao",nome:"Polpa de limão",classe:"Matéria-prima",unidade:"l",conteudo:0.1,precoEmb:2.3,fator:1,fornecedor:""},
{id:"f1",nome:"F1 (ginger bug)",classe:"Pré-preparo",unidade:"l",receitaId:"r-f1"},
{id:"copia-f1",nome:"F1 lote 5 L",classe:"Pré-preparo",unidade:"l",receitaId:"r-f1g"},
{id:"bebida-ginger",nome:"Bebida Ginger (F2)",classe:"Pré-preparo",unidade:"l",receitaId:"r-f2"},
{id:"rotulo",nome:"Rótulo",classe:"Rótulo",unidade:"und",conteudo:1,precoEmb:0.59,fator:1,fornecedor:""},
{id:"garrafa300",nome:"Garrafa 300 ml",classe:"Embalagem",unidade:"und",conteudo:1,precoEmb:0.8,fator:1,fornecedor:""},
{id:"tampa300",nome:"Tampa garrafa 300 ml",classe:"Embalagem",unidade:"und",conteudo:1,precoEmb:0.19,fator:1,fornecedor:""},
{id:"garrafa400",nome:"Garrafa 400 ml",classe:"Embalagem",unidade:"und",conteudo:1,precoEmb:1.16,fator:1,fornecedor:""},
{id:"tampa400",nome:"Tampa garrafa 400 ml",classe:"Embalagem",unidade:"und",conteudo:1,precoEmb:0.19,fator:1,fornecedor:""}],
receitas:[
{id:"r-f1",nome:"F1 · ginger bug",tipo:"pre",rendimento:1.938,porcao:1.938,seguranca:5,itens:[{insumoId:"agua",qtd:2},{insumoId:"gengibre",qtd:0.17},{insumoId:"acucar",qtd:0.112}]},
{id:"r-f2",nome:"F2 · bebida",tipo:"pre",rendimento:5.566,porcao:0.4,seguranca:5,itens:[{insumoId:"f1",qtd:1.938},{insumoId:"agua",qtd:3.628},{insumoId:"gengibre",qtd:0.276},{insumoId:"acucar",qtd:0.336},{insumoId:"hibisco",qtd:0.006},{insumoId:"polpa-limao",qtd:0.1}]},
{id:"r-f1g",nome:"F1 · lote 5 L",tipo:"pre",rendimento:4.9,porcao:1.938,seguranca:5,itens:[{insumoId:"agua",qtd:5},{insumoId:"gengibre",qtd:0.4},{insumoId:"acucar",qtd:0.28}]},
{id:"r-f2g",nome:"F2 · lote 14 L",tipo:"pre",rendimento:14.15,porcao:0.4,seguranca:5,itens:[{insumoId:"copia-f1",qtd:4.9},{insumoId:"agua",qtd:9.3},{insumoId:"gengibre",qtd:0.744},{insumoId:"acucar",qtd:0.868},{insumoId:"cha-hibisco",qtd:5},{insumoId:"polpa-limao",qtd:0.25}]},
{id:"r-g300",nome:"Ginger 300 ml",tipo:"produto",rendimento:0.3,porcao:0.3,seguranca:5,precoVenda:0,vendaMensal:0,itens:[{insumoId:"bebida-ginger",qtd:0.3},{insumoId:"rotulo",qtd:1},{insumoId:"garrafa300",qtd:1},{insumoId:"tampa300",qtd:1}]},
{id:"r-g400",nome:"Ginger 400 ml",tipo:"produto",rendimento:0.4,porcao:0.4,seguranca:5,precoVenda:13,vendaMensal:400,itens:[{insumoId:"bebida-ginger",qtd:0.4},{insumoId:"rotulo",qtd:1},{insumoId:"garrafa400",qtd:1},{insumoId:"tampa400",qtd:1}]}],
config:{markup:2,reserva:5,margem:30,validadeDias:30,trocaDias:15}};

SEED.config={markup:2,reserva:5,margem:30,validadeDias:30,trocaDias:15,envaseDias:7,carbonatacaoDias:4};
const COLS=["insumos","receitas","fornecedores","config","lotes","clientes","entregas","pedidos","despesas","lembretes"];
const S={config:{...SEED.config}};COLS.forEach(c=>{if(c!=="config")S[c]={}});
let user=null,unsubs=[],authErr="",seeding=false;
const cfg=window.FIREBASE_CONFIG;
const hasFB=()=>!!(window.firebase&&cfg&&cfg.apiKey&&!String(cfg.apiKey).startsWith("COLE"));

/* ---------- helpers ---------- */
const iso=d=>d.getFullYear()+"-"+String(d.getMonth()+1).padStart(2,"0")+"-"+String(d.getDate()).padStart(2,"0");
const hoje=()=>iso(new Date());
const pd=s=>{const[y,m,d]=String(s||"").split("-").map(Number);return y&&m&&d?new Date(y,m-1,d):null};
const addD=(s,n)=>{const d=pd(s)||new Date();d.setDate(d.getDate()+n);return iso(d)};
const dias=s=>{const d=pd(s);return d?Math.round((d-pd(hoje()))/864e5):NaN};
const dt=s=>{const d=pd(s);return d?d.toLocaleDateString("pt-BR",{day:"2-digit",month:"2-digit",year:"2-digit"}):"—"};
const dtc=s=>{const n=dias(s);return n===0?"hoje":n===1?"amanhã":n===-1?"ontem":dt(s)};
const quando=n=>!isFinite(n)?"—":n<0?`${-n} dia${n<-1?"s":""} atrasado`:n===0?"hoje":n===1?"amanhã":`em ${n} dias`;
const loaded={};let db=null,local=false;
const CLASSES=["Matéria-prima","Pré-preparo","Embalagem","Rótulo","Outro"];
const CATS=["Insumos","Embalagens","Transporte","Divulgação","Equipamentos","Impostos e taxas","Outros"];
const PAGTO=["Pix","Dinheiro","Cartão","Transferência","Fiado"];
const TIPOS={cliente:"Cliente final",ponto:"Ponto de venda (consignado)",revenda:"Revenda (compra)"};
const ST={novo:"Novo",pronto:"Pronto",saiu:"Saiu para entrega",entregue:"Entregue",cancelado:"Cancelado"};
const $=s=>document.querySelector(s);
const esc=v=>String(v??"").replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));
const num=v=>{let t=String(v??"").trim();if(t.includes(","))t=t.replace(/\./g,"").replace(",",".");const n=parseFloat(t);return isFinite(n)?n:0};
const brl=v=>(isFinite(v)?v:0).toLocaleString("pt-BR",{style:"currency",currency:"BRL"});
const dec=(v,d=3)=>(+(+v||0).toFixed(d)).toLocaleString("pt-BR",{maximumFractionDigits:d});
const pct=v=>isFinite(v)?(v*100).toLocaleString("pt-BR",{maximumFractionDigits:1})+"%":"—";
const qtd=(q,u)=>u==="kg"&&Math.abs(q)<1?dec(q*1000,0)+" g":u==="l"&&Math.abs(q)<1?dec(q*1000,0)+" ml":u==="und"?dec(Math.ceil(q-1e-9),0)+" und":dec(q,2)+" "+(u==="l"?"L":u);
const uid=()=>"x"+Date.now().toString(36)+Math.random().toString(36).slice(2,6);
const sorted=o=>Object.values(o).sort((a,b)=>String(a.nome).localeCompare(String(b.nome),"pt-BR"));
const bd=(n,txt)=>`<span class="bd ${n<0?"late":n<=3?"soon":"ok"}">${esc(txt)}</span>`;
const mes=s=>String(s||"").slice(0,7);
const sum=(a,f)=>a.reduce((s,x)=>s+(f?f(x):x),0);

/* ---------- custos (receitas) ---------- */
function precoUnit(id,d=0){const i=S.insumos[id];if(!i)return 0;
  if(i.receitaId&&S.receitas[i.receitaId]&&d<6)return custo(i.receitaId,d+1).porL;
  return num(i.precoEmb)/(num(i.conteudo)||1)*(num(i.fator)||1)}
function custo(rid,d=0){const r=S.receitas[rid];if(!r)return{linhas:[],ing:0,seg:0,total:0,porL:0,porcoes:0,porPorcao:0};
  const linhas=(r.itens||[]).map(it=>{const pu=precoUnit(it.insumoId,d);return{...it,ins:S.insumos[it.insumoId],pu,t:pu*num(it.qtd)}});
  const ing=sum(linhas,l=>l.t),seg=ing*num(r.seguranca)/100,total=ing+seg,rend=num(r.rendimento)||1,por=num(r.porcao)||rend;
  return{linhas,ing,seg,total,porL:total/rend,porcoes:rend/por,porPorcao:total/rend*por}}
function preco(c){const k=S.config,base=c.porPorcao*num(k.markup),res=base*num(k.reserva)/100,sub=base+res,mg=sub*num(k.margem)/100;return{base,res,sub,mg,sug:sub+mg}}
function explode(rid,f,acc,steps,d){const r=S.receitas[rid];if(!r||d>6)return;
  (r.itens||[]).forEach(it=>{const i=S.insumos[it.insumoId];if(!i)return;const qq=num(it.qtd)*f,sub=i.receitaId&&S.receitas[i.receitaId];
    if(sub){const sf=qq/(num(sub.rendimento)||1),s=steps[sub.id]||(steps[sub.id]={r:sub,f:0,depth:0});s.f+=sf;s.depth=Math.max(s.depth,d+1);explode(sub.id,sf,acc,steps,d+1)}
    else acc[i.id]=(acc[i.id]||0)+qq})}
function necessidade(rid,n){const r=S.receitas[rid];if(!r)return{acc:{},steps:{},f:0};const f=n*(num(r.porcao)||num(r.rendimento))/(num(r.rendimento)||1),acc={},steps={};explode(rid,f,acc,steps,0);return{acc,steps,f}}
const produtos=()=>sorted(S.receitas).filter(r=>r.tipo==="produto");
const nomeP=id=>S.receitas[id]?.nome||"Produto";

/* ---------- estoque, vendas, dinheiro ---------- */
const pedItens=p=>p.itens||[];
const pedTotal=p=>Math.max(0,sum(pedItens(p),i=>num(i.qtd)*num(i.preco))-num(p.desconto));
const pedPago=p=>sum(p.pagamentos||[],x=>num(x.valor));
const pedDeve=p=>p.status==="cancelado"?0:Math.max(0,pedTotal(p)-pedPago(p));
const pedAberto=p=>p.status!=="entregue"&&p.status!=="cancelado";
const pedAtivo=p=>p.status!=="cancelado";
const modoE=e=>e.modo||"consignado";
const MONIT=["ponto","revenda"];
const consVend=e=>e.status==="recolhido"&&modoE(e)==="consignado"?Math.max(0,num(e.qtd)-num(e.qtdVolta)):0;
const devolvidas=e=>e.status==="recolhido"&&e.acao!=="deixar"?num(e.qtdVolta):0;
const consDevido=e=>consVend(e)*num(e.precoUnit);
const consRec=e=>sum(e.recebimentos||[],x=>num(x.valor));
const consDeve=e=>Math.max(0,consDevido(e)-consRec(e));
const L=()=>Object.values(S.lotes),P=()=>Object.values(S.pedidos),E=()=>Object.values(S.entregas);
function saldoLote(id){const l=S.lotes[id];if(!l||l.status!=="pronto")return 0;
  return num(l.qtd)-sum(E().filter(e=>e.loteId===id&&!e.naoBaixa),e=>num(e.qtd))-sum(P().filter(pedAtivo).flatMap(pedItens).filter(i=>i.loteId===id),i=>num(i.qtd))}
const lotesProntos=pid=>L().filter(l=>l.status==="pronto"&&(!pid||l.produtoId===pid)).sort((a,b)=>String(a.dataValidade).localeCompare(String(b.dataValidade)));
function estoqueProd(pid){const semLote=sum(P().filter(pedAtivo).flatMap(pedItens).filter(i=>i.produtoId===pid&&!i.loteId),i=>num(i.qtd));
  return sum(lotesProntos(pid).filter(l=>dias(l.dataValidade)>=0),l=>saldoLote(l.id))-semLote}
function escolheLote(pid,q,ignorePed){const ls=lotesProntos(pid).filter(l=>dias(l.dataValidade)>=0);
  for(const l of ls){let s=saldoLote(l.id);if(ignorePed)s+=sum(pedItens(ignorePed).filter(i=>i.loteId===l.id),i=>num(i.qtd));if(s>=q)return l.id}return ""}
const clienteDeve=cid=>sum(P().filter(p=>p.clienteId===cid),pedDeve)+sum(E().filter(e=>e.clienteId===cid),consDeve);
const clienteComprou=cid=>sum(P().filter(p=>p.clienteId===cid&&pedAtivo(p)),pedTotal)+sum(E().filter(e=>e.clienteId===cid),consDevido);
const nomeC=id=>S.clientes[id]?.nome||"Cliente";
const prateleira=cid=>E().filter(e=>e.clienteId===cid&&e.status!=="recolhido").sort((a,b)=>String(S.lotes[a.loteId]?.dataValidade).localeCompare(String(S.lotes[b.loteId]?.dataValidade)));
const proxVisita=cid=>prateleira(cid).map(e=>e.trocaEm).filter(Boolean).sort()[0]||"";
const venceAntes=cid=>{const pv=proxVisita(cid);return prateleira(cid).some(e=>{const v=S.lotes[e.loteId]?.dataValidade;return v&&pv&&v<=pv})};
function lotesNovos(pid,q){const out=[];let falta=q;
  for(const l of lotesProntos(pid).filter(l=>dias(l.dataValidade)>=0).reverse()){if(falta<=0)break;const s=saldoLote(l.id);if(s<=0)continue;const t=Math.min(s,falta);out.push({loteId:l.id,q:t});falta-=t}
  return falta>0?null:out}
function movimentos(){const m=[];
  P().forEach(p=>(p.pagamentos||[]).forEach(x=>m.push({data:x.data,valor:num(x.valor),tipo:"in",txt:"Pedido · "+nomeC(p.clienteId),sub:x.forma||"",ref:["openP",p.id]})));
  E().forEach(e=>(e.recebimentos||[]).forEach(x=>m.push({data:x.data,valor:num(x.valor),tipo:"in",txt:"Consignado · "+nomeC(e.clienteId),sub:x.forma||"",ref:["openE",e.id]})));
  Object.values(S.despesas).forEach(d=>m.push({data:d.data,valor:num(d.valor),tipo:"out",txt:d.descricao||d.categoria,sub:d.categoria,ref:["openD",d.id]}));
  return m.sort((a,b)=>String(b.data).localeCompare(String(a.data)))}
function vendasPeriodo(test){return sum(P().filter(p=>pedAtivo(p)&&test(p.data)),pedTotal)+sum(E().filter(e=>e.status==="recolhido"&&test(e.recolhidoEm)),consDevido)}
const insBaixo=()=>Object.values(S.insumos).filter(i=>!i.receitaId&&num(i.minimo)>0&&num(i.estoque)<num(i.minimo));

/* ---------- agenda ---------- */
function agenda(){const a=[],h=hoje();
  P().filter(pedAberto).forEach(p=>a.push({data:p.entregaData||p.data,txt:"Entregar pedido · "+nomeC(p.clienteId),sub:sum(pedItens(p),i=>num(i.qtd))+" garrafas"+(p.entregaHora?" · "+p.entregaHora:""),a:"openP",id:p.id}));
  P().filter(p=>p.status==="entregue"&&pedDeve(p)>0).forEach(p=>a.push({data:p.entregaData||p.data,txt:"Cobrar "+nomeC(p.clienteId),sub:brl(pedDeve(p)),a:"openP",id:p.id}));
  [...new Set(E().filter(e=>e.status!=="recolhido").map(e=>e.clienteId))].forEach(cid=>{const pr=prateleira(cid),v=S.lotes[pr[0]?.loteId]?.dataValidade;a.push({data:proxVisita(cid),txt:"Visitar "+nomeC(cid),sub:sum(pr,e=>num(e.qtd))+" garrafas na prateleira"+(v?" · lote mais antigo vence "+dt(v):"")+(venceAntes(cid)?" · vence antes da visita":""),a:"openVis",id:cid})});
  E().filter(e=>e.status==="recolhido"&&consDeve(e)>0).forEach(e=>a.push({data:e.recolhidoEm,txt:"Receber de "+nomeC(e.clienteId),sub:brl(consDeve(e)),a:"openE",id:e.id}));
  L().filter(l=>l.status==="fermentando").forEach(l=>a.push({data:l.envasePrevisto,txt:"Envasar lote "+l.codigo,sub:nomeP(l.produtoId),a:"openL",id:l.id}));
  L().filter(l=>l.status==="carbonatando").forEach(l=>a.push({data:l.prontoEm,txt:"Levar lote "+l.codigo+" para a geladeira",sub:num(l.qtd)+" × "+nomeP(l.produtoId)+" · confira se as garrafas estão duras",a:"openL",id:l.id}));
  L().filter(l=>l.status==="pronto"&&saldoLote(l.id)>0&&dias(l.dataValidade)<=5).forEach(l=>a.push({data:l.dataValidade,txt:"Lote "+l.codigo+" vence",sub:saldoLote(l.id)+" garrafas ainda em estoque",a:"openL",id:l.id}));
  insBaixo().forEach(i=>a.push({data:h,txt:"Comprar "+i.nome,sub:"estoque "+qtd(num(i.estoque),i.unidade)+" · mínimo "+qtd(num(i.minimo),i.unidade),a:"openI",id:i.id}));
  Object.values(S.lembretes).filter(r=>!r.feito).forEach(r=>a.push({data:r.data,txt:r.texto,sub:"lembrete",a:"openR2",id:r.id}));
  return a.sort((x,y)=>String(x.data||"9").localeCompare(String(y.data||"9")))}
const agRow=x=>{const n=dias(x.data);return `<button class="row-b" data-a="${x.a}" data-id="${esc(x.id)}"><span><b>${esc(x.txt)}</b><small>${esc(x.sub||"")}</small></span>${bd(n,isFinite(n)?(n<0?quando(n):dtc(x.data)):"sem data")}</button>`};

/* ---------- storage ---------- */
function saveLocal(){try{const o={};COLS.forEach(c=>o[c]=S[c]);localStorage.setItem("gr-app-v1",JSON.stringify(o))}catch(e){}}
async function put(col,id,obj){const clean=JSON.parse(JSON.stringify(obj));delete clean.id;
  if(col==="config")S.config={...SEED.config,...clean};else S[col][id]={...clean,id};render();
  if(db){try{await db.doc(col+"/"+id).set(clean)}catch(e){flash("Não salvou: "+(e.message||e))}}else saveLocal()}
async function del(col,id){delete S[col][id];render();if(db){try{await db.doc(col+"/"+id).delete()}catch(e){flash("Não excluiu: "+(e.message||e))}}else saveLocal()}
function flash(t){const s=$("#status");if(s)s.textContent=t}
function loadLocal(){local=true;let d=null;try{d=JSON.parse(localStorage.getItem("gr-app-v1"))}catch(e){}
  if(d){COLS.forEach(c=>{if(d[c])S[c]=c==="config"?{...SEED.config,...d[c]}:d[c]})}else{SEED.insumos.forEach(i=>S.insumos[i.id]=i);SEED.receitas.forEach(r=>S.receitas[r.id]=r)}
  COLS.forEach(c=>loaded[c]=true);flash("Só neste aparelho");render()}
async function seedDb(){flash("Carregando planilha…");
  for(const i of SEED.insumos)await put("insumos",i.id,i);
  for(const r of SEED.receitas)await put("receitas",r.id,r);
  await put("config","geral",SEED.config);flash("Sincronizado")}

/* ---------- navegação ---------- */
const TITLES={inicio:"Início",agenda:"Agenda",pedidos:"Pedidos",entregas:"Entregas",producao:"Produzir",lotes:"Lotes",estoque:"Estoque",clientes:"Clientes",consignado:"Visitas e trocas",financeiro:"Financeiro",receitas:"Receitas",insumos:"Insumos",precos:"Preços e CMV",fornecedores:"Fornecedores",mais:"Mais"};
const GROUPS={inicio:["inicio","agenda"],pedidos:["pedidos","entregas"],producao:["producao","lotes","estoque"],clientes:["clientes","consignado"],mais:["mais","financeiro","receitas","insumos","precos","fornecedores"]};
const SEGS={inicio:[["inicio","Painel"],["agenda","Agenda"]],pedidos:[["pedidos","Pedidos"],["entregas","Entregas"]],producao:[["producao","Calcular"],["lotes","Lotes"],["estoque","Estoque"]],clientes:[["clientes","Clientes"],["consignado","Visitas"]],custos:[["receitas","Receitas"],["insumos","Insumos"],["precos","Preços"]]};
const seg=g=>`<nav class="seg" style="grid-template-columns:repeat(${SEGS[g].length},minmax(0,1fr))">${SEGS[g].map(([t,l])=>`<a href="#${t}" class="${t===tab?"on":""}">${l}</a>`).join("")}</nav>`;
let tab="inicio",prod={rid:"r-g400",n:24},q="",finMes=mes(hoje()),pedFiltro="abertos";
try{const p=JSON.parse(localStorage.getItem("gr-prod"));if(p)prod=p}catch(e){}

/* ---------- views ---------- */
function empty(){const ready=["insumos","receitas"].every(c=>loaded[c]);
  return ready?`<div class="card"><h3 style="margin-bottom:8px">Vamos começar</h3><p>Carregue os insumos e as fichas técnicas da planilha Ginger Rootz. Pedidos, clientes e lotes começam vazios.</p><button class="btn hib" data-a="seed">Carregar dados da planilha</button></div>`:`<div class="card"><p>Carregando dados…</p></div>`}

function vInicio(){if(!Object.keys(S.receitas).length)return empty();
  const m=mes(hoje()),h=new Date().getHours(),mv=movimentos().filter(x=>mes(x.data)===m);
  const vendas=vendasPeriodo(d=>mes(d)===m),rec=sum(mv.filter(x=>x.tipo==="in"),x=>x.valor),desp=sum(mv.filter(x=>x.tipo==="out"),x=>x.valor);
  const areceber=sum(P(),pedDeve)+sum(E(),consDeve),abertos=P().filter(pedAberto),hojeEnt=abertos.filter(p=>dias(p.entregaData||p.data)<=0);
  const garrafas=sum(produtos(),p=>Math.max(0,estoqueProd(p.id))),gondola=sum(E().filter(e=>e.status!=="recolhido"),e=>num(e.qtd));
  const ag=agenda().filter(x=>!isFinite(dias(x.data))||dias(x.data)<=7).slice(0,6);
  // semanas
  const wk=[];for(let i=7;i>=0;i--){const ini=addD(hoje(),-((new Date().getDay()+6)%7)-7*i),fim=addD(ini,6);wk.push({ini,v:vendasPeriodo(d=>d&&d>=ini&&d<=fim)})}
  const mx=Math.max(1,...wk.map(w=>w.v));
  const vend={};P().filter(p=>pedAtivo(p)&&mes(p.data)===m).flatMap(pedItens).forEach(i=>vend[i.produtoId]=(vend[i.produtoId]||0)+num(i.qtd));
  E().filter(e=>e.status==="recolhido"&&mes(e.recolhidoEm)===m).forEach(e=>{const pid=S.lotes[e.loteId]?.produtoId;if(pid)vend[pid]=(vend[pid]||0)+consVend(e)});
  const top=Object.keys(S.clientes).map(id=>({id,v:sum(P().filter(p=>p.clienteId===id&&pedAtivo(p)&&mes(p.data)===m),pedTotal)+sum(E().filter(e=>e.clienteId===id&&mes(e.recolhidoEm)===m),consDevido)})).filter(x=>x.v>0).sort((a,b)=>b.v-a.v).slice(0,4);
  return seg("inicio")+`<div class="hero"><h2 style="font-size:30px;margin-bottom:12px">${h<12?"Bom dia":h<18?"Boa tarde":"Boa noite"}! Assim está a Ginger hoje</h2>
  <div class="kpis"><div><small>Vendas no mês</small><b>${brl(vendas)}</b></div><div><small>Recebido no mês</small><b>${brl(rec)}</b></div>
  <div><small>Despesas no mês</small><b>${brl(desp)}</b></div><div><small>Saldo do mês</small><b class="${rec-desp<0?"neg":""}">${brl(rec-desp)}</b></div>
  <div><small>A receber</small><b>${brl(areceber)}</b></div><div><small>Pedidos em aberto</small><b>${abertos.length}${hojeEnt.length?` <i>· ${hojeEnt.length} p/ hoje</i>`:""}</b></div>
  <div><small>Garrafas em estoque</small><b>${garrafas}</b></div><div><small>Nas prateleiras dos clientes</small><b>${gondola}</b></div></div></div>
  <div class="fab"><button class="btn hib" data-a="newP">+ Pedido</button><button class="btn alt" data-a="newD">+ Despesa</button><button class="btn alt" data-a="newL">+ Lote</button></div>
  <div class="lbl">Hoje e próximos dias</div>${ag.length?ag.map(agRow).join(""):`<div class="card"><p class="hint" style="margin:0">Nada pendente para os próximos 7 dias.</p></div>`}
  <div class="lbl">Vendas por semana</div><div class="card bars">${wk.map(w=>`<div class="bar"><span>${dt(w.ini).slice(0,5)}</span><i style="width:${(w.v/mx*100).toFixed(1)}%${w.v?"":";opacity:0"}"></i><b class="num">${w.v?brl(w.v):"—"}</b></div>`).join("")}</div>
  <div class="g2 dual"><div><div class="lbl">Mais vendidos no mês</div><div class="card">${Object.keys(vend).length?Object.entries(vend).sort((a,b)=>b[1]-a[1]).map(([p,v])=>`<div class="li"><span>${esc(nomeP(p))}</span><b class="num">${v} und</b></div>`).join(""):`<p class="hint" style="margin:0">Sem vendas ainda.</p>`}</div></div>
  <div><div class="lbl">Quem mais comprou</div><div class="card">${top.length?top.map(t=>`<div class="li"><span>${esc(nomeC(t.id))}</span><b class="num">${brl(t.v)}</b></div>`).join(""):`<p class="hint" style="margin:0">Sem vendas ainda.</p>`}</div></div></div>`}

function vAgenda(){const ag=agenda();
  return seg("inicio")+`<div class="fab"><button class="btn hib" data-a="newR2">+ Lembrete</button></div>
  ${["atrasado","hoje","proximos","semdata"].map(k=>{const l=ag.filter(x=>{const n=dias(x.data);return k==="atrasado"?n<0:k==="hoje"?n===0:k==="proximos"?n>0:!isFinite(n)});
    return l.length?`<div class="lbl">${{atrasado:"Atrasado",hoje:"Hoje",proximos:"Próximos",semdata:"Sem data"}[k]} (${l.length})</div>`+l.map(agRow).join(""):""}).join("")||`<div class="card"><p class="hint" style="margin:0">Agenda livre. Entregas, visitas, cobranças, envases e lembretes aparecem aqui sozinhos.</p></div>`}
  ${Object.values(S.lembretes).some(r=>r.feito)?`<div class="lbl">Lembretes feitos</div>`+Object.values(S.lembretes).filter(r=>r.feito).sort((a,b)=>String(b.data).localeCompare(String(a.data))).slice(0,10).map(r=>`<button class="row-b" data-a="openR2" data-id="${esc(r.id)}"><span><s>${esc(r.texto)}</s><small>${dt(r.data)}</small></span></button>`).join(""):""}`}

function pedRow(p){const n=dias(p.entregaData||p.data),deve=pedDeve(p);
  return `<button class="row-b" data-a="openP" data-id="${esc(p.id)}"><span><b>${esc(nomeC(p.clienteId))}</b><small>${esc(pedItens(p).map(i=>num(i.qtd)+"× "+nomeP(i.produtoId)).join(", "))}</small><small>${brl(pedTotal(p))}${deve>0&&p.status!=="cancelado"?` · <span class="neg">deve ${brl(deve)}</span>`:""}</small></span>
  <span style="text-align:right">${pedAberto(p)?bd(n,dtc(p.entregaData||p.data)):""}<small style="display:block;margin-top:4px">${ST[p.status]||""}</small></span></button>`}
function vPedidos(){const all=P().sort((a,b)=>String(b.entregaData||b.data).localeCompare(String(a.entregaData||a.data)));
  const f={abertos:all.filter(pedAberto).reverse(),receber:all.filter(p=>pedDeve(p)>0),todos:all}[pedFiltro]||[];
  return seg("pedidos")+`<div class="fab"><button class="btn hib" data-a="newP">+ Novo pedido</button></div>
  <div class="chips">${[["abertos","Em aberto"],["receber","A receber"],["todos","Todos"]].map(([k,l])=>`<button data-a="pf" data-v="${k}" class="${k===pedFiltro?"on":""}">${l}</button>`).join("")}</div>
  ${f.length?f.map(pedRow).join(""):`<div class="card"><p class="hint" style="margin:0">${pedFiltro==="abertos"?"Nenhum pedido em aberto.":pedFiltro==="receber"?"Ninguém devendo.":"Nenhum pedido ainda."}</p></div>`}`}

function vEntregas(){const ab=P().filter(p=>pedAberto(p)).sort((a,b)=>String(a.entregaData||a.data).localeCompare(String(b.entregaData||b.data)));
  const grp=[["Atrasadas",p=>dias(p.entregaData||p.data)<0],["Hoje",p=>dias(p.entregaData||p.data)===0],["Próximas",p=>dias(p.entregaData||p.data)>0]];
  return seg("pedidos")+(ab.length?grp.map(([l,t])=>{const x=ab.filter(t);return x.length?`<div class="lbl">${l} (${x.length})</div>`+x.map(p=>{const c=S.clientes[p.clienteId];return `<div class="card"><div class="sh" style="justify-content:space-between"><h3>${esc(nomeC(p.clienteId))}</h3><b class="num">${brl(pedTotal(p))}</b></div>
    <div>${esc(pedItens(p).map(i=>num(i.qtd)+"× "+nomeP(i.produtoId)).join(", "))}</div><div class="hint">${esc(p.endereco||c?.endereco||"sem endereço")} · ${dt(p.entregaData||p.data)}${p.entregaHora?" às "+esc(p.entregaHora):""} · ${esc(ST[p.status])}</div>
    <div class="links">${mapa(p.endereco?{endereco:p.endereco}:c)}${wa(c,`Olá ${c?.contato||c?.nome||""}! Aqui é da Ginger Rootz, estou saindo para entregar seu pedido.`)}</div>
    <div class="acts" style="margin-top:6px">${p.status!=="saiu"?`<button class="btn alt" data-a="stP" data-id="${esc(p.id)}" data-v="saiu">Saiu para entrega</button>`:""}<button class="btn hib" data-a="stP" data-id="${esc(p.id)}" data-v="entregue">Marcar entregue</button></div></div>`}).join(""):""}).join(""):`<div class="card"><p class="hint" style="margin:0">Nenhuma entrega pendente.</p></div>`)}

function vProducao(){const prods=produtos();if(!prods.length)return seg("producao")+empty();
  const r=S.receitas[prod.rid]||prods[0],n=Math.max(0,num(prod.n)),{acc,steps,f}=necessidade(r.id,n);
  const st=Object.values(steps).sort((a,b)=>b.depth-a.depth),litros=n*num(r.porcao);let tc=0;
  const compras=Object.entries(acc).map(([id,qq])=>{const i=S.insumos[id],c=qq*precoUnit(id);tc+=c;const est=num(i.estoque),falta=i.estoque!=null&&i.estoque!==""&&est<qq;return{i,qq,c,falta,est}}).sort((a,b)=>CLASSES.indexOf(a.i.classe)-CLASSES.indexOf(b.i.classe));
  let h=seg("producao")+`<section class="hero"><label for="psel">Produto</label>
  <select class="prod" id="psel">${prods.map(p=>`<option value="${esc(p.id)}"${p.id===r.id?" selected":""}>${esc(p.nome)}</option>`).join("")}</select>
  <div class="lbl" style="color:inherit">Quantas unidades?</div>
  <div class="step"><button data-a="dec" aria-label="Menos">−</button><input id="pn" inputmode="numeric" value="${esc(n)}" aria-label="Unidades"><button data-a="inc" aria-label="Mais">+</button></div>
  <div class="presets">${[12,24,48,100,200].map(v=>`<button data-a="pre" data-v="${v}" class="${v===n?"on":""}">${v}</button>`).join("")}</div>
  <div class="big"><div><b class="num">${dec(litros,2)} L</b><span>de bebida pronta</span></div><div><b class="num">${brl(tc)}</b><span>custo de insumos · ${brl(n?tc/n:0)}/und</span></div></div></section>
  <button class="btn hib" style="width:100%;margin-bottom:14px" data-a="newL" data-p="${esc(r.id)}" data-n="${esc(n)}">Começar este lote (${esc(n)} × ${esc(r.nome)})</button>`;
  let k=0;
  st.forEach(s=>{const rr=s.r;k++;h+=`<div class="card"><div class="sh"><span class="n">${k}</span><h3>Fazer ${esc(rr.nome)}</h3></div>
    <div class="hint">${dec(s.f*num(rr.rendimento),2)} L · ${dec(s.f,2)}× a receita</div>
    ${(rr.itens||[]).map(it=>{const i=S.insumos[it.insumoId];return i?`<div class="li"><span>${esc(i.nome)}</span><span class="num">${qtd(num(it.qtd)*s.f,i.unidade)}</span></div>`:""}).join("")}</div>`});
  k++;h+=`<div class="card"><div class="sh"><span class="n">${k}</span><h3>Envasar ${esc(n)} × ${esc(r.nome)}</h3></div>
    ${(r.itens||[]).map(it=>{const i=S.insumos[it.insumoId];return i?`<div class="li"><span>${esc(i.nome)}</span><span class="num">${qtd(num(it.qtd)*f,i.unidade)}</span></div>`:""}).join("")}</div>`;
  h+=`<div class="lbl">Lista de compras desta produção</div><div class="card">
    ${compras.map(c=>`<div class="li"><span>${esc(c.i.nome)}<small>${c.falta?`<span class="neg">só tem ${qtd(c.est,c.i.unidade)} em estoque</span>`:esc(c.i.classe||"")}</small></span><span class="num" style="text-align:right">${qtd(c.qq,c.i.unidade)}<small>${brl(c.c)}</small></span></div>`).join("")}
    <div class="tot"><span>Total</span><span class="num">${brl(tc)}</span></div></div>
    <p class="hint">Custo só de insumos, sem a margem de segurança de 5% das fichas técnicas.</p>`;
  return h}

function vLotes(){const ls=L().sort((a,b)=>String(b.dataProducao||b.dataInicio).localeCompare(String(a.dataProducao||a.dataInicio))),fer=ls.filter(l=>l.status==="fermentando"),car=ls.filter(l=>l.status==="carbonatando"),pr=ls.filter(l=>l.status==="pronto");
  return seg("producao")+`<div class="fab"><button class="btn hib" data-a="newL">+ Novo lote</button></div>
  <div class="lbl">Fermentando (${fer.length})</div>${fer.length?fer.map(l=>{const n=dias(l.envasePrevisto);return `<button class="row-b" data-a="openL" data-id="${esc(l.id)}"><span><b>${esc(l.codigo)}</b><small>${esc(nomeP(l.produtoId))} · ~${esc(num(l.previsao))} garrafas · começou ${dt(l.dataInicio)}</small></span>${bd(n,"envasar "+dtc(l.envasePrevisto))}</button>`}).join(""):`<div class="card"><p class="hint" style="margin:0">Nenhum lote fermentando.</p></div>`}
  <div class="lbl">Carbonatando, fora da geladeira (${car.length})</div>${car.length?car.map(l=>{const n=dias(l.prontoEm);return `<button class="row-b" data-a="openL" data-id="${esc(l.id)}"><span><b>${esc(l.codigo)}</b><small>${esc(num(l.qtd))} × ${esc(nomeP(l.produtoId))} · envasado ${dt(l.dataProducao)}</small></span>${bd(n,"geladeira "+dtc(l.prontoEm))}</button>`}).join(""):`<div class="card"><p class="hint" style="margin:0">Nenhum lote carbonatando.</p></div>`}
  <div class="lbl">Prontos, na geladeira</div>${pr.length?pr.map(l=>{const n=dias(l.dataValidade),s=saldoLote(l.id);return `<button class="row-b" data-a="openL" data-id="${esc(l.id)}"><span><b>${esc(l.codigo)}</b><small>${esc(num(l.qtd))} × ${esc(nomeP(l.produtoId))} · envasado ${dt(l.dataProducao)} · ${s>0?esc(s)+" em estoque":"tudo saiu"}</small></span>${bd(s>0?n:99,n<0?"vencido":"vence "+dt(l.dataValidade))}</button>`}).join(""):`<div class="card"><p class="hint" style="margin:0">Nenhum lote pronto ainda.</p></div>`}`}

function vEstoque(){const prods=produtos(),ins=Object.values(S.insumos).filter(i=>!i.receitaId).sort((a,b)=>CLASSES.indexOf(a.classe)-CLASSES.indexOf(b.classe)||String(a.nome).localeCompare(String(b.nome)));
  return seg("producao")+`<div class="lbl">Garrafas prontas</div><div class="card">${prods.map(p=>{const e=estoqueProd(p.id),g=sum(E().filter(x=>x.status!=="recolhido"&&S.lotes[x.loteId]?.produtoId===p.id),x=>num(x.qtd));const cb=sum(L().filter(l=>l.status==="carbonatando"&&l.produtoId===p.id),l=>num(l.qtd));return `<div class="li"><span>${esc(p.nome)}<small>${[g?g+" nas prateleiras dos clientes":"",cb?cb+" carbonatando":""].filter(Boolean).join(" · ")||"&nbsp;"}</small></span><b class="num big2 ${e<0?"neg":""}">${e}</b></div>`}).join("")}</div>
  <div class="lbl">Insumos</div><p class="hint" style="margin-top:-4px">Toque para registrar compra ou ajustar. O estoque baixa sozinho quando você começa um lote.</p>
  ${ins.map(i=>{const e=num(i.estoque),m=num(i.minimo),low=m>0&&e<m,set=i.estoque!=null&&i.estoque!=="";return `<button class="row-b" data-a="openEst" data-id="${esc(i.id)}"><span><b>${esc(i.nome)}</b><small>${esc(i.fornecedor||i.classe||"")}${m?" · mínimo "+qtd(m,i.unidade):""}</small></span><span style="text-align:right"><b class="num ${low?"neg":""}">${set?qtd(e,i.unidade):"—"}</b>${low?`<small><span class="bd late">repor</span></small>`:""}</span></button>`}).join("")}`}

function vClientes(){const all=sorted(S.clientes).filter(c=>!q||[c.nome,c.bairro,c.contato].join(" ").toLowerCase().includes(q.toLowerCase()));
  return seg("clientes")+`<input class="search" id="q" placeholder="Buscar cliente" value="${esc(q)}" aria-label="Buscar cliente"><div class="fab"><button class="btn hib" data-a="newC">+ Novo cliente</button></div>`+
  (all.length?all.map(c=>{const deve=clienteDeve(c.id),np=P().filter(p=>p.clienteId===c.id&&pedAtivo(p)).length,g=sum(E().filter(e=>e.clienteId===c.id&&e.status!=="recolhido"),e=>num(e.qtd));
    return `<button class="row-b" data-a="openC" data-id="${esc(c.id)}"><span><b>${esc(c.nome)}</b><small>${esc([TIPOS[c.tipo||"cliente"].split(" (")[0],c.bairro].filter(Boolean).join(" · "))}${np?" · "+np+" pedido"+(np>1?"s":""):""}${g?" · "+g+" na gôndola":""}</small></span><span style="text-align:right"><b class="num">${brl(clienteComprou(c.id))}</b>${deve>0?`<small class="neg">deve ${brl(deve)}</small>`:""}</span></button>`}).join(""):`<div class="card"><p class="hint" style="margin:0">${q?"Nenhum cliente com esse nome.":"Nenhum cliente ainda. Cadastre clientes finais, pontos de venda e revendas."}</p></div>`)}

const ACAO={trocar:"trocadas por lote novo",deixar:"deixadas lá",recolher:"recolhidas"};
function entRow(e,showCli){const l=S.lotes[e.loteId],feito=e.status==="recolhido",deve=consDeve(e),nv=dias(l?.dataValidade);
  return `<button class="row-b" data-a="openE" data-id="${esc(e.id)}"><span><b>${esc(showCli?nomeC(e.clienteId):("Lote "+(l?.codigo||"?")))}</b><small>${esc(num(e.qtd))} × ${esc(nomeP(l?.produtoId))} · lote ${esc(l?.codigo||"?")} · ${modoE(e)==="vendido"?"vendido":"consignado"} em ${dt(e.data)}</small>${feito?`<small>sobraram ${esc(num(e.qtdVolta))}${num(e.qtdVolta)?" · "+esc(ACAO[e.acao]||"recolhidas"):""}</small>`:""}${deve>0?`<small class="neg">a receber ${brl(deve)}</small>`:""}</span>
  ${feito?`<span class="bd">${deve>0?"a receber":"fechado"}</span>`:bd(nv,nv<0?"vencido":"vence "+dt(l?.dataValidade))}</button>`}
function vConsignado(){const cids=[...new Set(E().filter(e=>e.status!=="recolhido").map(e=>e.clienteId))].sort((x,y)=>String(proxVisita(x)).localeCompare(String(proxVisita(y)))),rc=E().filter(e=>consDeve(e)>0);
  const tot=sum(E().filter(e=>e.status!=="recolhido"),e=>num(e.qtd));
  return seg("clientes")+`<div class="fab"><button class="btn hib" data-a="newE">Deixar garrafas num ponto</button></div>
  <div class="kv"><div><small>Nas prateleiras</small><b>${tot} und</b></div><div><small>A receber dos pontos</small><b>${brl(sum(rc,consDeve))}</b></div></div>
  <div class="lbl">Próximas visitas</div>${cids.length?cids.map(cid=>{const pr=prateleira(cid),pv=proxVisita(cid),n=dias(pv),lotes=[...new Set(pr.map(e=>e.loteId))];
    return `<button class="row-b" data-a="openVis" data-id="${esc(cid)}"><span><b>${esc(nomeC(cid))}</b><small>${sum(pr,e=>num(e.qtd))} garrafas · ${lotes.map(id=>"lote "+(S.lotes[id]?.codigo||"?")+" vence "+dt(S.lotes[id]?.dataValidade)).join(" · ")}</small>${venceAntes(cid)?`<small class="neg">tem lote vencendo antes da visita</small>`:""}</span>${bd(n,"visita "+(isFinite(n)?dtc(pv):"sem data"))}</button>`}).join(""):`<div class="card"><p class="hint" style="margin:0">Nenhuma garrafa nas prateleiras dos clientes agora. Entram aqui as garrafas deixadas em consignado e as entregues em pedidos de pontos de venda e revendas.</p></div>`}
  ${rc.length?`<div class="lbl">Acerto pendente</div>`+rc.map(e=>entRow(e,true)).join(""):""}`}

function vFinanceiro(){const all=movimentos(),mv=all.filter(x=>mes(x.data)===finMes),ent=sum(mv.filter(x=>x.tipo==="in"),x=>x.valor),sai=sum(mv.filter(x=>x.tipo==="out"),x=>x.valor);
  const cat={};mv.filter(x=>x.tipo==="out").forEach(x=>cat[x.sub||"Outros"]=(cat[x.sub||"Outros"]||0)+x.valor);const mx=Math.max(1,...Object.values(cat));
  const [y,m]=finMes.split("-").map(Number),nome0=new Date(y,m-1,1).toLocaleDateString("pt-BR",{month:"long",year:"numeric"}),nome=nome0.charAt(0).toUpperCase()+nome0.slice(1);
  const vendas=vendasPeriodo(d=>mes(d)===finMes),cmv=sum(P().filter(p=>pedAtivo(p)&&mes(p.data)===finMes).flatMap(pedItens),i=>num(i.qtd)*custo(i.produtoId).porPorcao)+sum(E().filter(e=>e.status==="recolhido"&&mes(e.recolhidoEm)===finMes),e=>consVend(e)*custo(S.lotes[e.loteId]?.produtoId).porPorcao);
  return `<div class="monthnav"><button class="btn x" data-a="fm" data-v="-1" aria-label="Mês anterior">‹</button><b>${esc(nome)}</b><button class="btn x" data-a="fm" data-v="1" aria-label="Próximo mês">›</button></div>
  <div class="hero"><div class="kpis"><div><small>Entradas</small><b>${brl(ent)}</b></div><div><small>Saídas</small><b>${brl(sai)}</b></div>
  <div><small>Saldo</small><b class="${ent-sai<0?"neg":""}">${brl(ent-sai)}</b></div><div><small>A receber (total)</small><b>${brl(sum(P(),pedDeve)+sum(E(),consDeve))}</b></div>
  <div><small>Vendido no mês</small><b>${brl(vendas)}</b></div><div><small>CMV do vendido</small><b>${vendas?pct(cmv/vendas):"—"}</b></div></div></div>
  <div class="fab"><button class="btn hib" data-a="newD">+ Despesa</button></div>
  ${Object.keys(cat).length?`<div class="lbl">Despesas por categoria</div><div class="card bars">${Object.entries(cat).sort((a,b)=>b[1]-a[1]).map(([c,v])=>`<div class="bar"><span>${esc(c)}</span><i style="width:${(v/mx*100).toFixed(1)}%"></i><b class="num">${brl(v)}</b></div>`).join("")}</div>`:""}
  <div class="lbl">Movimentações</div>${mv.length?mv.map(x=>`<button class="row-b" data-a="${x.ref[0]}" data-id="${esc(x.ref[1])}"><span><b>${esc(x.txt)}</b><small>${dt(x.data)}${x.sub?" · "+esc(x.sub):""}</small></span><b class="num ${x.tipo==="out"?"neg":"pos"}">${x.tipo==="out"?"−":"+"}${brl(x.valor)}</b></button>`).join(""):`<div class="card"><p class="hint" style="margin:0">Nenhuma movimentação neste mês.</p></div>`}`}

function vMais(){const t=[["financeiro","Financeiro","Entradas, despesas, saldo e CMV"],["receitas","Receitas e custos","Fichas técnicas, insumos, preço e CMV"],["fornecedores","Fornecedores","Contatos e pedido mínimo"]];
  return `<div class="tiles">${t.map(([h,a,b])=>`<a class="tile" href="#${h}"><b>${a}</b><small>${b}</small></a>`).join("")}</div>
  <div class="card"><h3 style="margin-bottom:10px">Prazos</h3><div class="g2">
  <label class="f"><span>Validade (dias)</span><input inputmode="numeric" data-k="validadeDias" value="${esc(num(S.config.validadeDias))}"></label>
  <label class="f"><span>Visita ao ponto (dias)</span><input inputmode="numeric" data-k="trocaDias" value="${esc(num(S.config.trocaDias))}"></label>
  <label class="f"><span>Fermentação (dias)</span><input inputmode="numeric" data-k="envaseDias" value="${esc(num(S.config.envaseDias))}"></label>
  <label class="f"><span>Carbonatação (dias)</span><input inputmode="numeric" data-k="carbonatacaoDias" value="${esc(num(S.config.carbonatacaoDias)||4)}"></label></div>
  <p class="hint" style="margin:0">Usados para sugerir datas; dá para mudar em cada lote ou visita.</p></div>
  <div class="card"><h3 style="margin-bottom:6px">Conta</h3><p style="margin:0 0 10px">${user?"Conectada como <b>"+esc(user.email||"")+"</b>":local?"Dados salvos só neste aparelho.":"Dados sincronizados."}</p>${user?`<button class="btn alt" data-a="logout">Sair</button>`:""}</div>`}

function vReceitas(){const rs=sorted(S.receitas);if(!rs.length)return seg("custos")+empty();
  return seg("custos")+`<div class="fab"><button class="btn hib" data-a="newRc">+ Nova receita</button></div>`+[["pre","Pré-preparos (bases)"],["produto","Produtos finais"]].map(([t,lab])=>`<div class="lbl">${lab}</div>`+
    rs.filter(r=>r.tipo===t).map(r=>{const c=custo(r.id);return `<button class="row-b" data-a="openRc" data-id="${esc(r.id)}"><span><b>${esc(r.nome)}</b><small>Rende ${dec(num(r.rendimento),3)} L · ${dec(c.porcoes,1)} porç.</small></span><span class="num" style="text-align:right"><b>${brl(t==="produto"?c.porPorcao:c.porL)}</b><small>${t==="produto"?"por unidade":"por litro"}</small></span></button>`}).join("")).join("")}
function vInsumos(){const all=sorted(S.insumos).filter(i=>!q||String(i.nome).toLowerCase().includes(q.toLowerCase()));
  return seg("custos")+`<input class="search" id="q" placeholder="Buscar insumo" value="${esc(q)}" aria-label="Buscar insumo"><div class="fab"><button class="btn hib" data-a="newI">+ Novo insumo</button></div>`+
  CLASSES.map(cl=>{const l=all.filter(i=>(i.classe||"Outro")===cl);return l.length?`<div class="lbl">${cl}</div>`+l.map(i=>`<button class="row-b" data-a="openI" data-id="${esc(i.id)}"><span><b>${esc(i.nome)}</b><small>${i.receitaId?"vem da receita "+esc(S.receitas[i.receitaId]?.nome||"?"):esc(i.fornecedor||"sem fornecedor")}</small></span><span class="num"><b>${brl(precoUnit(i.id))}</b><small>por ${esc(i.unidade==="l"?"litro":i.unidade)}</small></span></button>`).join(""):""}).join("")}
function vPrecos(){const k=S.config,ps=produtos();let CT=0,VT=0;
  const cards=ps.map(r=>{const c=custo(r.id),p=preco(c),pv=num(r.precoVenda),vm=num(r.vendaMensal),cmv=pv?c.porPorcao/pv:NaN;CT+=c.porPorcao*vm;VT+=pv*vm;
    return `<div class="card"><h3 style="font-size:26px;margin-bottom:8px">${esc(r.nome)}</h3>
    <div class="li"><span>Custo direto da unidade</span><span class="num">${brl(c.porPorcao)}</span></div>
    <div class="li"><span>× Markup ${esc(dec(num(k.markup),2))}</span><span class="num">${brl(p.base)}</span></div>
    <div class="li"><span>+ Reserva de caixa ${esc(k.reserva)}%</span><span class="num">${brl(p.res)}</span></div>
    <div class="li"><span>+ Margem pretendida ${esc(k.margem)}%</span><span class="num">${brl(p.mg)}</span></div>
    <div class="tot"><span>Preço mínimo sugerido</span><span class="num">${brl(p.sug)}</span></div>
    <div class="g2" style="margin-top:14px"><label class="f"><span>Preço de venda (R$)</span><input inputmode="decimal" data-pv="${esc(r.id)}" value="${pv?esc(dec(pv,2)):""}"></label>
    <label class="f"><span>Meta de venda mensal (und)</span><input inputmode="numeric" data-vm="${esc(r.id)}" value="${vm?esc(vm):""}"></label></div>
    ${pv?`<div class="li"><span>CMV</span><span class="num"><b>${pct(cmv)}</b></span></div><div class="li"><span>Margem de contribuição</span><span class="num">${brl(pv-c.porPorcao)}/und</span></div>`:`<p class="hint">Coloque o preço de venda para ver o CMV. Ele também vira o preço padrão nos pedidos.</p>`}
    ${pv&&pv<p.sug?`<div class="warn">O preço de venda está abaixo do mínimo sugerido.</div>`:""}</div>`}).join("");
  return seg("custos")+`<div class="card"><h3 style="margin-bottom:10px">Parâmetros</h3><div class="g2" style="grid-template-columns:repeat(3,minmax(0,1fr))">
    <label class="f"><span>Markup ×</span><input inputmode="decimal" data-k="markup" value="${esc(dec(num(k.markup),2))}"></label>
    <label class="f"><span>Reserva %</span><input inputmode="decimal" data-k="reserva" value="${esc(k.reserva)}"></label>
    <label class="f"><span>Margem %</span><input inputmode="decimal" data-k="margem" value="${esc(k.margem)}"></label></div></div>`+cards+
    (VT?`<div class="card" style="background:var(--gold);color:var(--gold-ink)"><h3 style="margin-bottom:8px">Meta do mês</h3>
    <div class="li"><span>Custo total</span><span class="num">${brl(CT)}</span></div><div class="li"><span>Faturamento</span><span class="num">${brl(VT)}</span></div>
    <div class="li"><span>Margem de contribuição</span><span class="num">${brl(VT-CT)}</span></div><div class="tot"><span>CMV geral</span><span class="num">${pct(CT/VT)}</span></div></div>`:"")}
function vForn(){const fs=sorted(S.fornecedores);
  return `<div class="fab"><button class="btn hib" data-a="newF">+ Novo fornecedor</button></div>`+(fs.length?fs.map(f=>{const tel=String(f.telefone||"").replace(/\D/g,"");
    return `<div class="card"><div class="sh" style="justify-content:space-between"><h3>${esc(f.nome)}</h3><button class="btn alt" style="min-height:40px" data-a="openF" data-id="${esc(f.id)}">Editar</button></div>
    ${f.produtos?`<div class="li"><span>Produtos</span><span>${esc(f.produtos)}</span></div>`:""}
    ${f.contato||tel?`<div class="li"><span>Contato</span><span>${esc(f.contato||"")} ${tel?`<a href="https://wa.me/${tel.length<=11?"55":""}${tel}">${esc(f.telefone)}</a>`:""}</span></div>`:""}
    ${f.pedidoMin?`<div class="li"><span>Pedido mínimo</span><span>${esc(f.pedidoMin)}</span></div>`:""}
    ${f.obs?`<p class="hint">${esc(f.obs)}</p>`:""}</div>`}).join(""):`<div class="card"><p>Nenhum fornecedor ainda.</p></div>`)}
function vLogin(){return `<div class="card" style="text-align:center;padding:28px 18px"><img src="/marca.svg" alt="" style="height:150px;margin:0 auto 10px;display:block"><h2 style="font-size:34px;margin-bottom:8px">Olá!</h2><p>Entre com a sua conta Google para ver e registrar a produção.</p>${authErr?`<div class="warn">${esc(authErr)}</div>`:""}<button class="btn hib" style="width:100%;margin-top:6px" data-a="login">Entrar com Google</button>${user?`<button class="btn alt" style="width:100%;margin-top:8px" data-a="logout">Sair desta conta</button>`:""}</div>`}

const VIEWS={inicio:vInicio,agenda:vAgenda,pedidos:vPedidos,entregas:vEntregas,producao:vProducao,lotes:vLotes,estoque:vEstoque,clientes:vClientes,consignado:vConsignado,financeiro:vFinanceiro,receitas:vReceitas,insumos:vInsumos,precos:vPrecos,fornecedores:vForn,mais:vMais};
function render(){const needLogin=hasFB()&&(!user||authErr);const v=needLogin?vLogin:VIEWS[tab]||vInicio;
  const a=document.activeElement,aid=a&&a.id,pos=a&&a.selectionStart;
  $("#view").innerHTML=v();$("#title").textContent=needLogin?"Ginger Rootz":TITLES[tab];
  const g=Object.keys(GROUPS).find(k=>GROUPS[k].includes(tab));
  document.querySelectorAll("#tabs a").forEach(x=>x.classList.toggle("on",x.dataset.t===g));
  if(aid&&(aid==="q"||aid==="pn")){const e=document.getElementById(aid);if(e){e.focus();try{e.setSelectionRange(pos,pos)}catch(_){}}}}

/* ---------- sheets ---------- */
const ov=$("#ov"),sh=$("#sheet");
function open(h){sh.innerHTML=h;ov.classList.add("open");sh.scrollTop=0;const f=sh.querySelector("input:not([type=date]),select");if(f&&matchMedia("(hover:hover)").matches)f.focus()}
function close(){ov.classList.remove("open");render()}
const tel=c=>{const t=String(c?.telefone||"").replace(/\D/g,"");return t?(t.length<=11?"55":"")+t:""};
const wa=(c,msg)=>tel(c)?`<a href="https://wa.me/${tel(c)}?text=${encodeURIComponent(msg)}">WhatsApp</a>`:"";
const mapa=c=>{const e=[c?.endereco,c?.bairro,c?.cidade].filter(Boolean).join(", ");return e?`<a href="https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(e)}">Mapa</a>`:""};
const delBtn=(a,id)=>id?`<button type="button" class="btn alt" data-a="${a}" data-id="${esc(id)}">Excluir</button>`:"";
const acts=(a,id,lab="Salvar")=>`<div class="acts"><button class="btn hib" type="submit">${lab}</button><button type="button" class="btn alt" data-a="close">Cancelar</button>${delBtn(a,id)}</div>`;
const opts=(arr,sel)=>arr.map(([v,l])=>`<option value="${esc(v)}"${v===sel?" selected":""}>${esc(l)}</option>`).join("");
const cliOpts=sel=>`<option value="">Escolha…</option>`+opts(sorted(S.clientes).map(c=>[c.id,c.nome]),sel);
const prodOpts=sel=>opts(produtos().map(p=>[p.id,p.nome]),sel);
function confirmDel(btn,fn){if(btn.dataset.sure){fn();close()}else{btn.dataset.sure="1";btn.textContent="Toque de novo para excluir";btn.classList.add("hib")}}

/* pedidos */
function itemRow(it){return `<div class="ir3"><select aria-label="Produto">${prodOpts(it.produtoId)}</select><input inputmode="numeric" aria-label="Quantidade" placeholder="qtd" value="${esc(it.qtd||"")}"><input inputmode="decimal" aria-label="Preço unitário" placeholder="R$" value="${it.preco!==""&&it.preco!=null?esc(dec(num(it.preco),2)):""}"><button type="button" class="btn x" data-a="rmRow" aria-label="Remover">×</button></div>`}
function sheetP(id,pre={}){const p=id?S.pedidos[id]:{id:uid(),clienteId:pre.clienteId||"",data:hoje(),itens:[{produtoId:produtos().find(x=>x.id==="r-g400")?.id||produtos()[0]?.id,qtd:"",preco:num(S.receitas["r-g400"]?.precoVenda)||""}],desconto:0,entregaData:hoje(),entregaHora:"",endereco:"",pagamento:"Pix",obs:"",status:"novo",pagamentos:[]};
  open(`<h2>${id?"Editar pedido":"Novo pedido"}</h2><form id="fP" data-id="${esc(p.id)}">
  <label class="f"><span>Cliente</span><select name="clienteId" required>${cliOpts(p.clienteId)}</select></label>
  <button type="button" class="linkbtn" data-a="newC" data-back="P">+ cadastrar cliente novo</button>
  <div class="lbl">Itens · produto, quantidade, preço por unidade</div><div id="its">${pedItens(p).map(itemRow).join("")}</div>
  <button type="button" class="btn alt" data-a="addItP">+ Item</button>
  <div class="g2" style="margin-top:12px"><label class="f"><span>Desconto (R$)</span><input name="desconto" inputmode="decimal" value="${num(p.desconto)?esc(dec(num(p.desconto),2)):""}"></label>
  <label class="f"><span>Forma de pagamento</span><select name="pagamento">${opts(PAGTO.map(x=>[x,x]),p.pagamento)}</select></label></div>
  <div class="g2"><label class="f"><span>Entregar em</span><input type="date" name="entregaData" value="${esc(p.entregaData)}"></label><label class="f"><span>Horário</span><input type="time" name="entregaHora" value="${esc(p.entregaHora)}"></label></div>
  <label class="f"><span>Endereço de entrega (vazio = do cadastro)</span><input name="endereco" value="${esc(p.endereco)}"></label>
  <label class="f"><span>Observação</span><textarea name="obs" rows="2">${esc(p.obs)}</textarea></label>
  <p class="hint" id="pTot"></p><p class="hint neg" id="pMsg"></p>${acts("delP",id)}</form>`);calcP()}
function lerItens(f){return [...f.querySelectorAll(".ir3")].map(r=>{const[s,qi,pi]=r.querySelectorAll("select,input");return{produtoId:s.value,qtd:Math.round(num(qi.value)),preco:pi.value===""?num(S.receitas[s.value]?.precoVenda):num(pi.value)}}).filter(i=>i.produtoId&&i.qtd>0)}
function calcP(){const f=$("#fP");if(!f)return;const it=lerItens(f),t=Math.max(0,sum(it,i=>i.qtd*i.preco)-num(f.desconto.value));const m=$("#pTot");if(m)m.innerHTML=`Total: <b>${brl(t)}</b> · ${sum(it,i=>i.qtd)} garrafas`}
function sheetPV(id){const p=S.pedidos[id];if(!p)return close();const c=S.clientes[p.clienteId],t=pedTotal(p),pg=pedPago(p),deve=pedDeve(p),ordem=["novo","pronto","saiu","entregue"];
  open(`<h2>${esc(nomeC(p.clienteId))}</h2><p style="margin:-6px 0 8px">Pedido de ${dt(p.data)} · entrega ${dt(p.entregaData||p.data)}${p.entregaHora?" às "+esc(p.entregaHora):""}</p>
  <div class="steps">${ordem.map((s,i)=>`<button data-a="stP" data-id="${esc(id)}" data-v="${s}" class="${p.status===s?"on":ordem.indexOf(p.status)>i?"done":""}">${ST[s]}</button>`).join("")}</div>
  <div class="card">${pedItens(p).map((i,ix)=>{const l=S.lotes[i.loteId],alt=lotesProntos(i.produtoId).filter(x=>x.id===i.loteId||saldoLote(x.id)>=num(i.qtd));return `<div class="li"><span>${esc(num(i.qtd))} × ${esc(nomeP(i.produtoId))}<small>${l?"lote "+esc(l.codigo)+" · vence "+dt(l.dataValidade):`<span class="neg">sem lote com saldo</span>`}</small>
  ${p.status!=="cancelado"&&alt.length?`<select class="inp" style="margin-top:4px;min-height:38px;font-size:14px" data-plote="${esc(id)}" data-ix="${ix}" aria-label="Lote do item">${l?"":`<option value="">Escolha o lote</option>`}${opts(alt.map(x=>[x.id,`lote ${x.codigo} · vence ${dt(x.dataValidade)} · ${saldoLote(x.id)+(x.id===i.loteId?num(i.qtd):0)} disp.`]),i.loteId)}</select>`:""}</span><span class="num">${brl(num(i.qtd)*num(i.preco))}</span></div>`}).join("")}
  ${num(p.desconto)?`<div class="li"><span>Desconto</span><span class="num">−${brl(num(p.desconto))}</span></div>`:""}<div class="tot"><span>Total</span><span class="num">${brl(t)}</span></div></div>
  <div class="kv"><div><small>Pago</small><b>${brl(pg)}</b></div><div><small>Falta</small><b class="${deve>0?"neg":""}">${brl(deve)}</b></div></div>
  ${(p.pagamentos||[]).map((x,i)=>`<div class="li"><span>${dt(x.data)} · ${esc(x.forma||"")}</span><span class="num">${brl(num(x.valor))} <button class="linkbtn" data-a="rmPg" data-id="${esc(id)}" data-v="${i}">remover</button></span></div>`).join("")}
  ${deve>0&&p.status!=="cancelado"?`<form id="fPg" data-id="${esc(id)}"><div class="lbl">Registrar pagamento</div><div class="g2" style="grid-template-columns:repeat(3,minmax(0,1fr))">
  <label class="f"><span>Valor</span><input name="valor" inputmode="decimal" value="${esc(dec(deve,2))}"></label><label class="f"><span>Forma</span><select name="forma">${opts(PAGTO.filter(x=>x!=="Fiado").map(x=>[x,x]),p.pagamento==="Fiado"?"Pix":p.pagamento)}</select></label>
  <label class="f"><span>Data</span><input type="date" name="data" value="${hoje()}"></label></div><button class="btn hib" style="width:100%">Recebi</button></form>`:""}
  <div class="links">${wa(c,deve>0&&p.status==="entregue"?`Olá ${c?.contato||c?.nome||""}! Aqui é da Ginger Rootz. Ficou em aberto ${brl(deve)} do pedido de ${dt(p.data)}. Pode ser por Pix?`:`Olá ${c?.contato||c?.nome||""}! Aqui é da Ginger Rootz, sobre o seu pedido de ${pedItens(p).map(i=>num(i.qtd)+" "+nomeP(i.produtoId)).join(" e ")}.`)}${mapa(p.endereco?{endereco:p.endereco}:c)}</div>
  ${p.obs?`<p class="hint">${esc(p.obs)}</p>`:""}
  <div class="acts"><button class="btn alt" data-a="editP" data-id="${esc(id)}">Editar</button>${p.status!=="cancelado"?`<button class="btn alt" data-a="stP" data-id="${esc(id)}" data-v="cancelado">Cancelar pedido</button>`:`<button class="btn alt" data-a="stP" data-id="${esc(id)}" data-v="novo">Reabrir</button>`}<button class="btn alt" data-a="close">Fechar</button></div>`)}

/* despesas / lembretes */
function sheetD(id,pre={}){const d=id?S.despesas[id]:{id:uid(),data:hoje(),descricao:pre.descricao||"",categoria:pre.categoria||"Insumos",valor:"",fornecedor:"",pagamento:"Pix"};
  open(`<h2>${id?"Editar despesa":"Nova despesa"}</h2><form id="fD" data-id="${esc(d.id)}">
  <label class="f"><span>Descrição</span><input name="descricao" required value="${esc(d.descricao)}" placeholder="ex.: gengibre na feira"></label>
  <div class="g2"><label class="f"><span>Valor (R$)</span><input name="valor" inputmode="decimal" required value="${d.valor!==""?esc(dec(num(d.valor),2)):""}"></label><label class="f"><span>Data</span><input type="date" name="data" value="${esc(d.data)}"></label></div>
  <div class="g2"><label class="f"><span>Categoria</span><select name="categoria">${opts(CATS.map(x=>[x,x]),d.categoria)}</select></label><label class="f"><span>Pagamento</span><select name="pagamento">${opts(PAGTO.filter(x=>x!=="Fiado").map(x=>[x,x]),d.pagamento)}</select></label></div>
  <label class="f"><span>Fornecedor</span><input name="fornecedor" value="${esc(d.fornecedor)}" list="dlF"></label><datalist id="dlF">${sorted(S.fornecedores).map(f=>`<option value="${esc(f.nome)}">`).join("")}</datalist>
  ${d.insumoId?`<p class="hint">Compra de ${esc(S.insumos[d.insumoId]?.nome||"insumo")}: ${esc(qtd(num(d.qtd),S.insumos[d.insumoId]?.unidade))}. Excluir aqui não mexe no estoque.</p>`:""}
  ${acts("delD",id)}</form>`)}
function sheetR2(id){const r=id?S.lembretes[id]:{id:uid(),texto:"",data:hoje(),feito:false};
  open(`<h2>${id?"Lembrete":"Novo lembrete"}</h2><form id="fR2" data-id="${esc(r.id)}">
  <label class="f"><span>O que lembrar</span><input name="texto" required value="${esc(r.texto)}"></label>
  <label class="f"><span>Quando</span><input type="date" name="data" value="${esc(r.data)}"></label>
  <label class="chk"><input type="checkbox" name="feito"${r.feito?" checked":""}> Já fiz</label>${acts("delR2",id)}</form>`)}

/* lotes */
function sheetL(id,pre={}){const h=hoje(),doDia=L().filter(l=>(l.dataInicio||l.dataProducao)===h).length;
  const l=id?S.lotes[id]:{id:uid(),codigo:"L"+h.replace(/-/g,"").slice(2)+"-"+(doDia+1),produtoId:pre.produtoId||produtos().find(x=>x.id==="r-g400")?.id||produtos()[0]?.id||"",status:"fermentando",previsao:pre.qtd||"",dataInicio:h,envasePrevisto:addD(h,num(S.config.envaseDias)||7),qtd:"",dataProducao:"",dataValidade:"",obs:""};
  const temEst=Object.values(S.insumos).some(i=>i.estoque!=null&&i.estoque!=="");
  open(`<h2>${id?"Editar lote":"Novo lote"}</h2><form id="fL" data-id="${esc(l.id)}">
  <div class="g2"><label class="f"><span>Código</span><input name="codigo" required value="${esc(l.codigo)}"></label><label class="f"><span>Produto</span><select name="produtoId">${prodOpts(l.produtoId)}</select></label></div>
  <label class="f"><span>Situação</span><select name="status" id="lSt">${opts([["fermentando","Fermentando (ainda não envasou)"],["carbonatando","Envasado, carbonatando (fora da geladeira)"],["pronto","Pronto, na geladeira"]],l.status)}</select></label>
  <div data-show="fermentando"><div class="g2"><label class="f"><span>Começou em</span><input type="date" name="dataInicio" value="${esc(l.dataInicio)}"></label><label class="f"><span>Envase previsto</span><input type="date" name="envasePrevisto" value="${esc(l.envasePrevisto)}"></label></div>
  <label class="f"><span>Previsão de garrafas</span><input name="previsao" inputmode="numeric" value="${esc(l.previsao)}"></label></div>
  <div data-show="pronto carbonatando"><div class="g2"><label class="f"><span>Garrafas envasadas</span><input name="qtd" inputmode="numeric" value="${esc(l.qtd)}"></label><label class="f"><span>Envasado em</span><input type="date" name="dataProducao" value="${esc(l.dataProducao||h)}"></label></div>
  <label class="f"><span>Vence em (vazio = ${esc(num(S.config.validadeDias))} dias)</span><input type="date" name="dataValidade" value="${esc(l.dataValidade)}"></label></div>
  ${!id?`<label class="chk"><input type="checkbox" name="baixa"${temEst?" checked":""}> Dar baixa nos insumos usados (só nos que têm estoque contado)</label>`:""}
  <label class="f"><span>Observação</span><textarea name="obs" rows="2">${esc(l.obs)}</textarea></label>${acts("delL",id)}</form>`);lotShow()}
function lotShow(){const s=$("#lSt");if(!s)return;sh.querySelectorAll("[data-show]").forEach(d=>d.hidden=!d.dataset.show.split(" ").includes(s.value))}
function sheetLV(id){const l=S.lotes[id];if(!l)return close();
  if(l.status==="fermentando"){const n=dias(l.envasePrevisto);
    return open(`<h2>Lote ${esc(l.codigo)}</h2><p style="margin:-6px 0 6px">${esc(nomeP(l.produtoId))} · fermentando ${bd(n,"envasar "+quando(n))}</p>
    <div class="kv"><div><small>Começou</small><b>${dt(l.dataInicio)}</b></div><div><small>Envase previsto</small><b>${dt(l.envasePrevisto)}</b></div></div>
    ${l.baixa?`<p class="hint">Insumos já baixados do estoque na criação.</p>`:""}${l.obs?`<p class="hint">${esc(l.obs)}</p>`:""}
    <form id="fEnv" data-id="${esc(id)}"><div class="lbl">Envasar</div><div class="g2"><label class="f"><span>Garrafas</span><input name="qtd" inputmode="numeric" value="${esc(l.previsao||"")}" required></label><label class="f"><span>Envasado em</span><input type="date" name="dataProducao" value="${hoje()}"></label></div>
    <label class="f"><span>Vence em</span><input type="date" name="dataValidade" value="${addD(hoje(),num(S.config.validadeDias)||30)}"></label><p class="hint">Depois de envasado, o lote fica ${esc(num(S.config.carbonatacaoDias)||4)} dias carbonatando fora da geladeira antes de liberar para venda.</p><button class="btn hib" style="width:100%">Envasei</button></form>
    <div class="acts"><button class="btn alt" data-a="editL" data-id="${esc(id)}">Editar lote</button><button class="btn alt" data-a="close">Fechar</button></div>`)}
  if(l.status==="carbonatando"){const n=dias(l.prontoEm);
    return open(`<h2>Lote ${esc(l.codigo)}</h2><p style="margin:-6px 0 6px">${esc(num(l.qtd))} × ${esc(nomeP(l.produtoId))} · carbonatando ${bd(n,"geladeira "+quando(n))}</p>
    <div class="kv"><div><small>Envasado em</small><b>${dt(l.dataProducao)}</b></div><div><small>Pronto para a geladeira</small><b>${dt(l.prontoEm)}</b></div><div><small>Vence em</small><b>${dt(l.dataValidade)}</b></div><div><small>Disponível para venda</small><b>só depois</b></div></div>
    ${l.obs?`<p class="hint">${esc(l.obs)}</p>`:""}
    <form id="fGel" data-id="${esc(id)}"><div class="lbl">Carbonatou?</div><p class="hint" style="margin-top:-4px">Quando as garrafas estiverem duras (com gás), leve para a geladeira e marque aqui. Aí o lote fica disponível para pedidos e pontos de venda.</p>
    <label class="f"><span>Foi para a geladeira em</span><input type="date" name="data" value="${hoje()}"></label><button class="btn hib" style="width:100%">Foi para a geladeira</button></form>
    <div class="acts"><button class="btn alt" data-a="editL" data-id="${esc(id)}">Editar lote</button><button class="btn alt" data-a="close">Fechar</button></div>`)}
  const es=E().filter(e=>e.loteId===id),ps=P().filter(p=>pedAtivo(p)&&pedItens(p).some(i=>i.loteId===id)),s=saldoLote(id),n=dias(l.dataValidade);
  const agora=es.filter(e=>e.status!=="recolhido"),ond={};agora.forEach(e=>ond[e.clienteId]=(ond[e.clienteId]||0)+num(e.qtd));
  const vend=sum(ps.flatMap(pedItens).filter(i=>i.loteId===id),i=>num(i.qtd))+sum(es,consVend),dev=sum(es,devolvidas);
  open(`<h2>Lote ${esc(l.codigo)}</h2><p style="margin:-6px 0 6px">${esc(num(l.qtd))} × ${esc(nomeP(l.produtoId))} ${bd(s>0?n:99,n<0?"vencido":"vence "+quando(n))}</p>
  <div class="kv"><div><small>Envasado em</small><b>${dt(l.dataProducao)}</b></div><div><small>Vence em</small><b>${dt(l.dataValidade)}</b></div>
  <div><small>Em estoque</small><b>${esc(s)} und</b></div><div><small>Nas prateleiras agora</small><b>${esc(sum(agora,e=>num(e.qtd)))} und</b></div>
  <div><small>Vendidas</small><b>${esc(vend)} und</b></div><div><small>Voltaram (trocas/recolhidas)</small><b>${esc(dev)} und</b></div></div>
  ${l.obs?`<p class="hint">${esc(l.obs)}</p>`:""}
  ${Object.keys(ond).length?`<div class="lbl">Onde está agora</div><div class="card">${Object.entries(ond).map(([cid,q])=>`<button class="li linkrow" data-a="openVis" data-id="${esc(cid)}"><span>${esc(nomeC(cid))}<small>visita ${dtc(proxVisita(cid))}</small></span><b class="num">${q} und</b></button>`).join("")}</div>`:""}
  ${ps.length?`<div class="lbl">Pedidos com este lote</div>`+ps.map(pedRow).join(""):""}
  ${es.filter(e=>e.status==="recolhido").length?`<div class="lbl">Histórico nas prateleiras</div>`+es.filter(e=>e.status==="recolhido").map(e=>entRow(e,true)).join(""):""}
  ${!ps.length&&!es.length?`<p class="hint">Ainda não saiu nenhuma garrafa deste lote.</p>`:""}
  <div class="acts">${s>0?`<button class="btn hib" data-a="newE" data-l="${esc(id)}">Deixar num ponto</button>`:""}<button class="btn alt" data-a="editL" data-id="${esc(id)}">Editar lote</button><button class="btn alt" data-a="close">Fechar</button></div>`)}

/* consignado */
function sheetE(pre={}){const cs=sorted(S.clientes).filter(c=>c.tipo==="ponto"||c.id===pre.clienteId),ls=L().filter(l=>saldoLote(l.id)>0||l.id===pre.loteId).sort((a,b)=>String(a.dataValidade).localeCompare(String(b.dataValidade)));
  if(!cs.length)return open(`<h2>Deixar num ponto</h2><p>Cadastre um cliente do tipo "Ponto de venda (consignado)" antes.</p><div class="acts"><button class="btn hib" data-a="newC" data-tipo="ponto">+ Novo ponto de venda</button><button class="btn alt" data-a="close">Fechar</button></div>`);
  if(!ls.length)return open(`<h2>Deixar num ponto</h2><p>Não há lote envasado com garrafas em estoque.</p><div class="acts"><button class="btn hib" data-a="newL">+ Lote</button><button class="btn alt" data-a="close">Fechar</button></div>`);
  const h=hoje(),c0=S.clientes[pre.clienteId]||cs[0];
  open(`<h2>Deixar num ponto</h2><form id="fE" data-id="${esc(uid())}">
  <label class="f"><span>Ponto de venda</span><select name="clienteId" id="eCli">${opts(cs.map(c=>[c.id,c.nome]),c0.id)}</select></label>
  <label class="f"><span>Lote (o que vence antes vem primeiro)</span><select name="loteId">${opts(ls.map(l=>[l.id,`${l.codigo} · ${nomeP(l.produtoId)} · ${saldoLote(l.id)} em estoque · vence ${dt(l.dataValidade)}`]),pre.loteId)}</select></label>
  <div class="g2"><label class="f"><span>Garrafas</span><input name="qtd" inputmode="numeric" required></label><label class="f"><span>Repasse por garrafa (R$)</span><input name="precoUnit" id="ePr" inputmode="decimal" value="${c0.precoRepasse?esc(dec(num(c0.precoRepasse),2)):""}"></label></div>
  <div class="g2"><label class="f"><span>Deixado em</span><input type="date" name="data" required value="${h}"></label><label class="f"><span>Próxima visita</span><input type="date" name="trocaEm" value="${addD(h,num(S.config.trocaDias)||15)}"></label></div>
  <p class="hint neg" id="eMsg"></p>${acts(null,null)}</form>`)}
function sheetEV(id){const e=S.entregas[id];if(!e)return close();const l=S.lotes[e.loteId],c=S.clientes[e.clienteId],feito=e.status==="recolhido",n=dias(e.trocaEm),deve=consDeve(e);
  open(`<h2>${esc(nomeC(e.clienteId))}</h2><p style="margin:-6px 0 6px">${esc(num(e.qtd))} × ${esc(nomeP(l?.produtoId))} · lote ${esc(l?.codigo||"?")} · ${modoE(e)==="vendido"?"vendido em pedido":"consignado a "+brl(num(e.precoUnit))+"/und"}</p>
  <div class="kv"><div><small>Deixado em</small><b>${dt(e.data)}</b></div><div><small>${feito?"Recolhido em":"Próxima visita"}</small><b>${dt(feito?e.recolhidoEm:e.trocaEm)}</b></div>
  <div><small>Lote vence</small><b>${dt(l?.dataValidade)}</b></div><div><small>${feito?"Sobraram":"Visita"}</small><b>${feito?esc(num(e.qtdVolta))+" und":esc(quando(n))}</b></div></div>
  ${feito&&modoE(e)==="consignado"?`<div class="kv"><div><small>Valor das vendidas</small><b>${brl(consDevido(e))}</b></div><div><small>Falta receber</small><b class="${deve>0?"neg":""}">${brl(deve)}</b></div></div>`:""}
  <div class="links">${wa(c,feito?`Olá ${c?.contato||c?.nome||""}! Aqui é da Ginger Rootz. Ficou ${brl(deve)} do acerto das garrafas. Pode ser por Pix?`:`Olá ${c?.contato||c?.nome||""}! Aqui é da Ginger Rootz. Vou passar ${n<=0?"hoje":"no dia "+dt(e.trocaEm)} para ver as garrafas da gôndola, tudo bem?`)}${mapa(c)}</div>
  ${e.origemId&&S.entregas[e.origemId]?`<p class="hint">Veio da visita de ${dt(e.data)}${e.troca?", em troca de garrafas do lote "+esc(S.lotes[S.entregas[e.origemId].loteId]?.codigo||"?"):""}.</p>`:""}
  ${feito&&num(e.qtdVolta)?`<p class="hint">Na visita de ${dt(e.recolhidoEm)} sobraram ${esc(num(e.qtdVolta))}: ${esc(ACAO[e.acao]||"recolhidas")}.</p>`:""}
  ${feito?"":`<div class="acts"><button class="btn hib" data-a="openVis" data-id="${esc(e.clienteId)}">Fazer a visita em ${esc(nomeC(e.clienteId))}</button></div>
  <form id="fAd" data-id="${esc(id)}"><div class="lbl">Ou só adiar a visita</div><div class="g2"><input type="date" name="trocaEm" class="inp" value="${addD(hoje(),num(S.config.trocaDias)||15)}"><button class="btn alt">Adiar</button></div></form>`}

  ${feito&&deve>0?`<form id="fRe" data-id="${esc(id)}"><div class="lbl">Registrar recebimento</div><div class="g2" style="grid-template-columns:repeat(3,minmax(0,1fr))"><label class="f"><span>Valor</span><input name="valor" inputmode="decimal" value="${esc(dec(deve,2))}"></label><label class="f"><span>Forma</span><select name="forma">${opts(PAGTO.filter(x=>x!=="Fiado").map(x=>[x,x]),"Pix")}</select></label><label class="f"><span>Data</span><input type="date" name="data" value="${hoje()}"></label></div><button class="btn hib" style="width:100%">Recebi</button></form>`:""}
  <div class="acts"><button class="btn alt" data-a="close">Fechar</button><button type="button" class="btn alt" data-a="delE" data-id="${esc(id)}">Excluir</button></div>`)}
function sheetVis(cid){const c=S.clientes[cid],pr=prateleira(cid),h=hoje(),td=num(S.config.trocaDias)||15;
  if(!pr.length)return open(`<h2>${esc(nomeC(cid))}</h2><p>Não há garrafas na prateleira deste cliente.</p><div class="acts">${c?.tipo==="ponto"?`<button class="btn hib" data-a="newE" data-c="${esc(cid)}">Deixar garrafas</button>`:""}<button class="btn alt" data-a="close">Fechar</button></div>`);
  const temCons=pr.some(e=>modoE(e)==="consignado"),prods=[...new Set(pr.map(e=>S.lotes[e.loteId]?.produtoId).filter(Boolean))];
  open(`<h2>Visita · ${esc(nomeC(cid))}</h2><p class="hint" style="margin-top:-8px">Conte as garrafas que sobraram de cada lote e escolha o que fazer com elas. Em amarelo, os lotes que vencem antes da próxima visita: o app já sugere trocar.</p>
  <div class="links">${mapa(c)}${wa(c,`Olá ${c?.contato||c?.nome||""}! Aqui é da Ginger Rootz. Estou passando hoje para ver as garrafas, tudo bem?`)}</div>
  <form id="fVis" data-id="${esc(cid)}">
  ${pr.map(e=>{const l=S.lotes[e.loteId],nv=dias(l?.dataValidade),def=nv<=td?"trocar":"deixar";return `<div class="card visrow" data-e="${esc(e.id)}">
    <div class="sh" style="justify-content:space-between;margin-bottom:2px"><b>${esc(nomeP(l?.produtoId))} · lote ${esc(l?.codigo||"?")}</b><span class="bd ${nv<0?"late":nv<=td?"soon":"ok"}">${nv<0?"vencido":"vence "+dt(l?.dataValidade)}</span></div>
    <div class="hint">${esc(num(e.qtd))} deixadas em ${dt(e.data)} · ${modoE(e)==="vendido"?"vendidas em pedido":"consignado a "+brl(num(e.precoUnit))}</div>
    <div class="g2" style="margin-top:8px"><label class="f" style="margin:0"><span>Sobraram</span><input name="s_${esc(e.id)}" inputmode="numeric" value="${esc(num(e.qtd))}" data-vis></label>
    <label class="f" style="margin:0"><span>Com as que sobraram</span><select name="a_${esc(e.id)}" data-vis>${opts([["trocar","Trocar (lote novo)"],["deixar","Deixar lá"],["recolher","Recolher"]],def)}</select></label></div></div>`}).join("")}
  ${c?.tipo==="ponto"?`<div class="lbl">Repor (garrafas a mais, do lote mais novo)</div><div class="g2">${prods.concat(produtos().map(x=>x.id).filter(x=>!prods.includes(x))).slice(0,4).map(pid=>`<label class="f"><span>${esc(nomeP(pid))}</span><input name="r_${esc(pid)}" inputmode="numeric" placeholder="0" data-vis></label>`).join("")}</div>`:""}
  ${temCons?`<div class="g2"><label class="f"><span>Recebido agora (R$)</span><input name="rec" id="visRec" inputmode="decimal"></label><label class="f"><span>Forma</span><select name="forma">${opts(PAGTO.filter(x=>x!=="Fiado").map(x=>[x,x]),"Pix")}</select></label></div>`:""}
  <div class="g2"><label class="f"><span>Data da visita</span><input type="date" name="data" value="${h}"></label><label class="f"><span>Próxima visita</span><input type="date" name="prox" value="${addD(h,td)}"></label></div>
  <div class="card" id="visMsg" style="background:var(--gold);color:var(--gold-ink)"></div><p class="hint neg" id="visErr"></p>
  <div class="acts"><button class="btn hib" type="submit">Registrar visita</button><button type="button" class="btn alt" data-a="close">Cancelar</button></div></form>`);calcVis(true)}
function lerVis(f){const rows=[...f.querySelectorAll(".visrow")].map(r=>{const e=S.entregas[r.dataset.e];const sb=Math.min(num(e.qtd),Math.max(0,Math.round(num(f["s_"+e.id].value))));return{e,sb,a:f["a_"+e.id].value,vend:num(e.qtd)-sb}});
  const rep={};[...f.querySelectorAll('input[name^="r_"]')].forEach(i=>{const q=Math.round(num(i.value));if(q>0)rep[i.name.slice(2)]=q});return{rows,rep}}
function planoVis(f){const{rows,rep}=lerVis(f),need={};
  rows.filter(r=>r.a==="trocar"&&r.sb>0).forEach(r=>{const pid=S.lotes[r.e.loteId]?.produtoId;need[pid]=(need[pid]||0)+r.sb});
  Object.entries(rep).forEach(([pid,q])=>need[pid]=(need[pid]||0)+q);
  const aloc={},falta=[];Object.entries(need).forEach(([pid,q])=>{const x=lotesNovos(pid,q);if(x)aloc[pid]=x;else falta.push(`${nomeP(pid)}: precisa de ${q}, tem ${estoqueProd(pid)} em estoque`)});
  return{rows,rep,aloc,falta}}
function calcVis(first){const f=$("#fVis");if(!f)return;const{rows,rep,aloc,falta}=planoVis(f);
  const vendCons=rows.filter(r=>modoE(r.e)==="consignado"),valor=sum(vendCons,r=>r.vend*num(r.e.precoUnit));
  const ri=$("#visRec");if(ri&&(first||!ri.dataset.touched))ri.value=dec(valor,2);
  const vv=sum(rows,r=>r.vend),tro=sum(rows.filter(r=>r.a==="trocar"),r=>r.sb),fic=sum(rows.filter(r=>r.a==="deixar"),r=>r.sb),rec=sum(rows.filter(r=>r.a==="recolher"),r=>r.sb),rp=sum(Object.values(rep));
  const novos=Object.values(aloc).flat().map(x=>`${x.q} do lote ${S.lotes[x.loteId]?.codigo} (vence ${dt(S.lotes[x.loteId]?.dataValidade)})`);
  $("#visMsg").innerHTML=`<b>Vendidas desde a última visita: ${vv}</b>${vendCons.length?` · acerto ${brl(valor)}`:""}<br>${tro?`Trocar ${tro} por garrafas novas. `:""}${fic?`Ficam ${fic} do mesmo lote. `:""}${rec?`Recolher ${rec}. `:""}${rp?`Repor ${rp} a mais. `:""}${novos.length?`<br>Levar: ${esc(novos.join(" + "))}`:""}`;
  $("#visErr").textContent=falta.length?"Não há garrafas novas suficientes em estoque. "+falta.join("; "):""}

/* clientes */
function sheetCV(id){const c=S.clientes[id];if(!c)return close();const ps=P().filter(p=>p.clienteId===id).sort((a,b)=>String(b.data).localeCompare(String(a.data))),es=E().filter(e=>e.clienteId===id).sort((a,b)=>String(b.data).localeCompare(String(a.data)));
  const deve=clienteDeve(id),g=sum(es.filter(e=>e.status!=="recolhido"),e=>num(e.qtd));
  open(`<h2>${esc(c.nome)}</h2><p style="margin:-6px 0 4px"><span class="bd ok">${esc(TIPOS[c.tipo||"cliente"])}</span></p>
  ${c.endereco||c.bairro?`<p style="margin:6px 0 4px">${esc([c.endereco,c.bairro,c.cidade].filter(Boolean).join(", "))}</p>`:""}
  ${c.contato||c.telefone?`<p class="hint" style="margin:0">${esc(c.contato||"")} ${esc(c.telefone||"")}</p>`:""}
  <div class="links">${wa(c,`Olá ${c.contato||c.nome}! Aqui é da Ginger Rootz.`)}${mapa(c)}</div>
  ${c.obs?`<p class="hint">${esc(c.obs)}</p>`:""}
  <div class="kv"><div><small>Comprou (total)</small><b>${brl(clienteComprou(id))}</b></div><div><small>Deve</small><b class="${deve>0?"neg":""}">${brl(deve)}</b></div>${MONIT.includes(c.tipo)||g?`<div><small>Na prateleira</small><b>${g} und</b></div>`:""}${c.tipo==="ponto"?`<div><small>Repasse</small><b>${c.precoRepasse?brl(num(c.precoRepasse)):"—"}</b></div>`:""}</div>
  <div class="acts" style="margin-top:0">${prateleira(id).length?`<button class="btn hib" data-a="openVis" data-id="${esc(id)}">Fazer visita</button>`:""}<button class="btn hib" data-a="newP" data-c="${esc(id)}">Novo pedido</button>${c.tipo==="ponto"?`<button class="btn alt" data-a="newE" data-c="${esc(id)}">Deixar garrafas</button>`:""}</div>
  ${prateleira(id).length?`<div class="lbl">Na prateleira agora · visita ${dtc(proxVisita(id))}</div>`+prateleira(id).map(e=>entRow(e,false)).join(""):""}
  ${es.filter(e=>e.status==="recolhido").length?`<div class="lbl">Histórico de visitas</div>`+es.filter(e=>e.status==="recolhido").slice(0,12).map(e=>entRow(e,false)).join(""):""}
  ${ps.length?`<div class="lbl">Pedidos</div>`+ps.slice(0,12).map(pedRow).join(""):""}
  <div class="acts"><button class="btn alt" data-a="editC" data-id="${esc(id)}">Editar cadastro</button><button class="btn alt" data-a="close">Fechar</button></div>`)}
function sheetC(id,pre={}){const c=id?S.clientes[id]:{id:uid(),nome:"",tipo:pre.tipo||"cliente",contato:"",telefone:"",endereco:"",bairro:"",cidade:"Florianópolis",precoRepasse:"",obs:""};
  open(`<h2>${id?"Editar cliente":"Novo cliente"}</h2><form id="fC" data-id="${esc(c.id)}" data-back="${esc(pre.back||"")}">
  <label class="f"><span>Nome</span><input name="nome" required value="${esc(c.nome)}"></label>
  <label class="f"><span>Tipo</span><select name="tipo" id="cTipo">${opts(Object.entries(TIPOS),c.tipo||"cliente")}</select></label>
  <div class="g2"><label class="f"><span>Pessoa de contato</span><input name="contato" value="${esc(c.contato)}"></label><label class="f"><span>WhatsApp / telefone</span><input name="telefone" inputmode="tel" value="${esc(c.telefone)}"></label></div>
  <label class="f"><span>Endereço</span><input name="endereco" value="${esc(c.endereco)}"></label>
  <div class="g2"><label class="f"><span>Bairro</span><input name="bairro" value="${esc(c.bairro)}"></label><label class="f"><span>Cidade</span><input name="cidade" value="${esc(c.cidade)}"></label></div>
  <label class="f" data-tipo="ponto"><span>Repasse por garrafa vendida (R$) — o que o ponto paga à Ginger</span><input name="precoRepasse" inputmode="decimal" value="${c.precoRepasse!==""&&c.precoRepasse!=null?esc(dec(num(c.precoRepasse),2)):""}"></label>
  <label class="f"><span>Observação (horário, quem recebe…)</span><textarea name="obs" rows="2">${esc(c.obs)}</textarea></label>${acts("delC",id)}</form>`);cliShow()}
function cliShow(){const s=$("#cTipo");if(!s)return;sh.querySelectorAll("[data-tipo]").forEach(d=>d.hidden=d.dataset.tipo!==s.value)}

/* estoque de insumo */
function sheetEst(id){const i=S.insumos[id];if(!i)return;const u=i.unidade;
  open(`<h2>${esc(i.nome)}</h2><div class="kv"><div><small>Em estoque</small><b>${i.estoque!=null&&i.estoque!==""?qtd(num(i.estoque),u):"—"}</b></div><div><small>Custo atual</small><b>${brl(precoUnit(id))}/${esc(u)}</b></div></div>
  <form id="fCompra" data-id="${esc(id)}"><div class="lbl">Registrar compra</div><div class="g2"><label class="f"><span>Quantidade (${esc(u)})</span><input name="q" inputmode="decimal" required></label><label class="f"><span>Valor pago (R$)</span><input name="v" inputmode="decimal" required></label></div>
  <div class="g2"><label class="f"><span>Data</span><input type="date" name="data" value="${hoje()}"></label><label class="f"><span>Fornecedor</span><input name="forn" value="${esc(i.fornecedor||"")}"></label></div>
  <label class="chk"><input type="checkbox" name="atualiza" checked> Atualizar o custo do insumo com este preço</label>
  <p class="hint">Entra no estoque e vira uma despesa no Financeiro.</p><button class="btn hib" style="width:100%">Registrar compra</button></form>
  <form id="fAj" data-id="${esc(id)}"><div class="lbl">Ajustar (contagem)</div><div class="g2"><label class="f"><span>Tenho agora (${esc(u)})</span><input name="estoque" inputmode="decimal" value="${i.estoque!=null&&i.estoque!==""?esc(dec(num(i.estoque),3)):""}"></label><label class="f"><span>Avisar abaixo de (${esc(u)})</span><input name="minimo" inputmode="decimal" value="${num(i.minimo)?esc(dec(num(i.minimo),3)):""}"></label></div><button class="btn alt" style="width:100%">Salvar contagem</button></form>
  <div class="acts"><button class="btn alt" data-a="close">Fechar</button></div>`)}

/* receitas, insumos, fornecedores (custos) */
function insOpts(sel,excl){return sorted(S.insumos).filter(i=>i.receitaId!==excl).map(i=>`<option value="${esc(i.id)}"${i.id===sel?" selected":""}>${esc(i.nome)} (${esc(i.unidade)})</option>`).join("")}
function sheetRc(id){const r=S.receitas[id],c=custo(id);
  open(`<h2>${esc(r.nome)}</h2>
  <table class="stack"><thead><tr><th>Ingrediente</th><th class="r">Qtd</th><th class="r">Preço un.</th><th class="r">Custo</th><th class="r">%</th></tr></thead><tbody>
  ${c.linhas.map(l=>`<tr><td>${esc(l.ins?.nome||"(removido)")}</td><td class="r num">${l.ins?qtd(num(l.qtd),l.ins.unidade):""}</td><td class="r num">${brl(l.pu)}</td><td class="r num">${brl(l.t)}</td><td class="r num">${pct(c.ing?l.t/c.ing:0)}</td></tr>`).join("")}</tbody></table>
  <div class="li"><span>Valor dos ingredientes</span><span class="num">${brl(c.ing)}</span></div>
  <div class="li"><span>Margem de segurança ${esc(r.seguranca)}%</span><span class="num">${brl(c.seg)}</span></div>
  <div class="tot"><span>Custo da receita</span><span class="num">${brl(c.total)}</span></div>
  <div class="li"><span>Rendimento</span><span class="num">${dec(num(r.rendimento),3)} L · ${dec(c.porcoes,2)} porções de ${dec(num(r.porcao)*1000,0)} ml</span></div>
  <div class="li"><span>Custo por litro</span><span class="num">${brl(c.porL)}</span></div>
  <div class="li"><span>Custo por porção</span><span class="num">${brl(c.porPorcao)}</span></div>
  <div class="acts"><button class="btn" data-a="editRc" data-id="${esc(id)}">Editar receita</button><button class="btn alt" data-a="close">Fechar</button></div>`)}
function irow(it,excl){return `<div class="ir"><select aria-label="Ingrediente">${insOpts(it.insumoId,excl)}</select><input inputmode="decimal" aria-label="Quantidade" value="${esc(it.qtd===""?"":dec(num(it.qtd),3))}"><button type="button" class="btn x" data-a="rmRow" aria-label="Remover">×</button></div>`}
function sheetRcE(id){const r=id?S.receitas[id]:{id:uid(),nome:"",tipo:"produto",rendimento:"",porcao:"",seguranca:5,itens:[]};
  open(`<h2>${id?"Editar receita":"Nova receita"}</h2><form id="fRcE" data-id="${esc(r.id)}">
  <label class="f"><span>Nome</span><input name="nome" required value="${esc(r.nome)}"></label>
  <label class="f"><span>Tipo</span><select name="tipo">${opts([["pre","Pré-preparo (base)"],["produto","Produto final"]],r.tipo)}</select></label>
  <div class="g2"><label class="f"><span>Rendimento (L)</span><input name="rendimento" inputmode="decimal" value="${esc(r.rendimento===""?"":dec(num(r.rendimento),3))}"></label>
  <label class="f"><span>Porção (L)</span><input name="porcao" inputmode="decimal" value="${esc(r.porcao===""?"":dec(num(r.porcao),3))}"></label></div>
  <label class="f"><span>Margem de segurança %</span><input name="seguranca" inputmode="decimal" value="${esc(r.seguranca)}"></label>
  <div class="lbl">Ingredientes · quantidade na unidade do insumo (kg, L, und)</div><div id="its">${(r.itens||[]).map(it=>irow(it,r.id)).join("")}</div>
  <button type="button" class="btn alt" data-a="addIt" data-ex="${esc(r.id)}">+ Ingrediente</button>
  <p class="hint">Para uma base virar ingrediente de outra receita, crie um insumo da classe Pré-preparo ligado a ela.</p>${acts("delRc",id)}</form>`)}
function sheetI(id){const i=id?S.insumos[id]:{id:uid(),nome:"",classe:"Matéria-prima",unidade:"kg",conteudo:1,precoEmb:"",fator:1,fornecedor:""};
  const pres=sorted(S.receitas).filter(r=>r.tipo==="pre");
  open(`<h2>${id?"Editar insumo":"Novo insumo"}</h2><form id="fI" data-id="${esc(i.id)}">
  <label class="f"><span>Nome</span><input name="nome" required value="${esc(i.nome)}"></label>
  <div class="g2"><label class="f"><span>Classe</span><select name="classe">${opts(CLASSES.map(c=>[c,c]),i.classe)}</select></label>
  <label class="f"><span>Unidade</span><select name="unidade">${opts([["kg","kg"],["l","l"],["und","und"]],i.unidade)}</select></label></div>
  <label class="f"><span>Preço vem de uma receita (pré-preparo)?</span><select name="receitaId"><option value="">Não — preço de compra</option>${opts(pres.map(r=>[r.id,r.nome]),i.receitaId)}</select></label>
  <div class="g2"><label class="f"><span>Conteúdo da embalagem</span><input name="conteudo" inputmode="decimal" value="${esc(i.conteudo??"")}"></label>
  <label class="f"><span>Preço da embalagem (R$)</span><input name="precoEmb" inputmode="decimal" value="${esc(i.precoEmb===""||i.precoEmb==null?"":dec(num(i.precoEmb),2))}"></label></div>
  <div class="g2"><label class="f"><span>Fator de correção</span><input name="fator" inputmode="decimal" value="${esc(i.fator??1)}"></label>
  <label class="f"><span>Fornecedor</span><input name="fornecedor" value="${esc(i.fornecedor||"")}"></label></div>
  <p class="hint">Preço por unidade = preço da embalagem ÷ conteúdo × fator. Atual: <b class="num">${brl(id?precoUnit(id):0)}</b></p>${acts("delI",id)}</form>`)}
function sheetF(id){const f=id?S.fornecedores[id]:{id:uid(),nome:"",contato:"",telefone:"",produtos:"",pedidoMin:"",obs:""};
  open(`<h2>${id?"Editar fornecedor":"Novo fornecedor"}</h2><form id="fF" data-id="${esc(f.id)}">
  <label class="f"><span>Nome</span><input name="nome" required value="${esc(f.nome)}"></label>
  <div class="g2"><label class="f"><span>Contato para pedido</span><input name="contato" value="${esc(f.contato)}"></label>
  <label class="f"><span>WhatsApp / telefone</span><input name="telefone" inputmode="tel" value="${esc(f.telefone)}"></label></div>
  <label class="f"><span>Produtos</span><input name="produtos" value="${esc(f.produtos)}"></label>
  <label class="f"><span>Pedido mínimo</span><input name="pedidoMin" value="${esc(f.pedidoMin)}"></label>
  <label class="f"><span>Observação</span><textarea name="obs" rows="3">${esc(f.obs)}</textarea></label>${acts("delF",id)}</form>`)}

/* ---------- eventos ---------- */
const keepProd=()=>{try{localStorage.setItem("gr-prod",JSON.stringify(prod))}catch(e){}};
function setStatus(id,v){const p=S.pedidos[id];if(!p)return;const o={...p,status:v};
  if(v!=="cancelado"&&p.status==="cancelado")o.itens=pedItens(p).map(i=>({...i,loteId:i.loteId||escolheLote(i.produtoId,num(i.qtd))}));
  const c=S.clientes[p.clienteId],abertas=E().filter(e=>e.pedidoId===id&&e.status!=="recolhido");
  if(v==="entregue"&&c&&MONIT.includes(c.tipo)&&!E().some(e=>e.pedidoId===id)){const h=hoje();
    pedItens(o).filter(i=>i.loteId).forEach(i=>put("entregas",uid(),{loteId:i.loteId,clienteId:p.clienteId,qtd:num(i.qtd),precoUnit:num(i.preco),modo:"vendido",naoBaixa:true,pedidoId:id,data:h,trocaEm:addD(h,num(S.config.trocaDias)||15),status:"gondola",recebimentos:[]}))}
  if(v!=="entregue"&&p.status==="entregue")abertas.forEach(e=>del("entregas",e.id));
  put("pedidos",id,o)}
document.addEventListener("click",e=>{const b=e.target.closest("[data-a]");if(!b)return;const a=b.dataset.a,id=b.dataset.id;
  const M={inc:()=>{prod.n=Math.max(0,num(prod.n)+1);keepProd();render()},dec:()=>{prod.n=Math.max(0,num(prod.n)-1);keepProd();render()},pre:()=>{prod.n=+b.dataset.v;keepProd();render()},
  seed:seedDb,login:()=>window.__login&&window.__login(),logout:()=>window.__logout&&window.__logout(),
  conta:()=>{if(hasFB()&&!user)window.__login();else location.hash="mais"},
  pf:()=>{pedFiltro=b.dataset.v;render()},fm:()=>{const[y,m]=finMes.split("-").map(Number);finMes=iso(new Date(y,m-1+(+b.dataset.v),1)).slice(0,7);render()},
  newP:()=>sheetP(null,{clienteId:b.dataset.c}),openP:()=>sheetPV(id),editP:()=>sheetP(id),stP:()=>{setStatus(id,b.dataset.v);if(ov.classList.contains("open"))setTimeout(()=>sheetPV(id),0)},
  addItP:()=>{$("#its").insertAdjacentHTML("beforeend",itemRow({produtoId:produtos()[0]?.id,qtd:"",preco:""}));calcP()},
  rmPg:()=>{const p=S.pedidos[id],pg=[...(p.pagamentos||[])];pg.splice(+b.dataset.v,1);put("pedidos",id,{...p,pagamentos:pg});sheetPV(id)},
  delP:()=>confirmDel(b,()=>del("pedidos",id)),
  newD:()=>sheetD(null),openD:()=>sheetD(id),delD:()=>confirmDel(b,()=>del("despesas",id)),
  newR2:()=>sheetR2(null),openR2:()=>sheetR2(id),delR2:()=>confirmDel(b,()=>del("lembretes",id)),
  newL:()=>sheetL(null,b.dataset.p?{produtoId:b.dataset.p,qtd:b.dataset.n}:{}),openL:()=>sheetLV(id),editL:()=>sheetL(id),delL:()=>confirmDel(b,()=>del("lotes",id)),
  newE:()=>sheetE({loteId:b.dataset.l,clienteId:b.dataset.c}),openE:()=>sheetEV(id),openVis:()=>sheetVis(id),delE:()=>confirmDel(b,()=>del("entregas",id)),
  newC:()=>sheetC(null,{tipo:b.dataset.tipo,back:b.dataset.back}),openC:()=>sheetCV(id),editC:()=>sheetC(id),delC:()=>confirmDel(b,()=>del("clientes",id)),
  openEst:()=>sheetEst(id),
  openRc:()=>sheetRc(id),editRc:()=>sheetRcE(id),newRc:()=>sheetRcE(null),delRc:()=>confirmDel(b,()=>del("receitas",id)),
  openI:()=>sheetI(id),newI:()=>sheetI(null),delI:()=>confirmDel(b,()=>del("insumos",id)),
  openF:()=>sheetF(id),newF:()=>sheetF(null),delF:()=>confirmDel(b,()=>del("fornecedores",id)),
  addIt:()=>$("#its").insertAdjacentHTML("beforeend",irow({insumoId:"",qtd:""},b.dataset.ex)),
  rmRow:()=>{b.parentElement.remove();calcP()},close};
  if(M[a]){e.preventDefault();M[a]()}});
ov.addEventListener("click",e=>{if(e.target===ov)close()});
document.addEventListener("keydown",e=>{if(e.key==="Escape"&&ov.classList.contains("open"))close()});
document.addEventListener("input",e=>{const t=e.target;
  if(t.id==="q"){q=t.value;render()}
  else if(t.id==="pn"){prod.n=Math.max(0,Math.round(num(t.value)));keepProd();render()}
  else if(t.closest("#fP"))calcP();
  else if(t.id==="visRec")t.dataset.touched="1";
  else if(t.closest("#fVis"))calcVis();
  else if(t.id==="rcVolta"){const f=t.form,eid=f.dataset.id,en=S.entregas[eid],v=Math.max(0,num(en.qtd)-Math.round(num(t.value)));$("#rcRec").value=dec(v*num(en.precoUnit),2);$("#rcMsg").textContent=`Vendidas: ${v} × ${brl(num(en.precoUnit))} = ${brl(v*num(en.precoUnit))}`}});
document.addEventListener("change",e=>{const t=e.target;
  if(t.id==="psel"){prod.rid=t.value;keepProd();render()}
  else if(t.closest("#fVis"))calcVis();
  else if(t.dataset.plote){const pid=t.dataset.plote,ix=+t.dataset.ix,p=S.pedidos[pid];if(!p||!t.value)return;const its=pedItens(p).map((i,k)=>k===ix?{...i,loteId:t.value}:i);
    E().filter(e=>e.pedidoId===pid&&e.status!=="recolhido"&&e.loteId===pedItens(p)[ix].loteId).forEach(e=>put("entregas",e.id,{...e,loteId:t.value}));
    put("pedidos",pid,{...p,itens:its});sheetPV(pid)}
  else if(t.id==="lSt")lotShow();else if(t.id==="cTipo")cliShow();
  else if(t.id==="eCli"){const c=S.clientes[t.value];if(c&&c.precoRepasse)$("#ePr").value=dec(num(c.precoRepasse),2)}
  else if(t.closest("#fP")){if(t.tagName==="SELECT"&&t.closest(".ir3")){const pi=t.closest(".ir3").querySelectorAll("input")[1];pi.value=dec(num(S.receitas[t.value]?.precoVenda),2)}calcP()}
  else if(t.dataset.k){put("config","geral",{...S.config,[t.dataset.k]:num(t.value)})}
  else if(t.dataset.pv){const r=S.receitas[t.dataset.pv];put("receitas",r.id,{...r,precoVenda:num(t.value)})}
  else if(t.dataset.vm){const r=S.receitas[t.dataset.vm];put("receitas",r.id,{...r,vendaMensal:Math.round(num(t.value))})}});
document.addEventListener("submit",e=>{e.preventDefault();const f=e.target,d=Object.fromEntries(new FormData(f)),id=f.dataset.id,T=v=>String(v??"").trim();
  const H={
  fP:()=>{const old=S.pedidos[id],its=lerItens(f),msg=$("#pMsg");if(!d.clienteId){msg.textContent="Escolha o cliente.";return}if(!its.length){msg.textContent="Coloque pelo menos um item com quantidade.";return}
    const oldIt=old?pedItens(old):[];its.forEach(i=>{const o=oldIt.find(x=>x.produtoId===i.produtoId&&x.loteId);i.loteId=o&&(saldoLote(o.loteId)+num(o.qtd))>=i.qtd?o.loteId:escolheLote(i.produtoId,i.qtd,old)});
    const sem=its.filter(i=>!i.loteId);
    put("pedidos",id,{...(old||{}),clienteId:d.clienteId,data:old?.data||hoje(),itens:its,desconto:num(d.desconto),entregaData:d.entregaData,entregaHora:d.entregaHora,endereco:T(d.endereco),pagamento:d.pagamento,obs:T(d.obs),status:old?.status||"novo",pagamentos:old?.pagamentos||[]});
    sheetPV(id);if(sem.length)flash("Atenção: sem garrafas em estoque para parte do pedido")},
  fPg:()=>{const p=S.pedidos[id],v=num(d.valor);if(v<=0)return;put("pedidos",id,{...p,pagamentos:[...(p.pagamentos||[]),{valor:v,forma:d.forma,data:d.data||hoje()}]});sheetPV(id)},
  fD:()=>{const old=S.despesas[id]||{};put("despesas",id,{...old,descricao:T(d.descricao),valor:num(d.valor),data:d.data||hoje(),categoria:d.categoria,pagamento:d.pagamento,fornecedor:T(d.fornecedor)});close()},
  fR2:()=>{put("lembretes",id,{texto:T(d.texto),data:d.data,feito:!!d.feito});close()},
  fL:()=>{const old=S.lotes[id],st=d.status,o={...(old||{}),codigo:T(d.codigo),produtoId:d.produtoId,status:st,obs:T(d.obs),dataInicio:d.dataInicio||old?.dataInicio||hoje(),envasePrevisto:d.envasePrevisto,previsao:Math.round(num(d.previsao))};
    if(st==="pronto"||st==="carbonatando"){o.qtd=Math.round(num(d.qtd));if(o.qtd<=0){alertIn(f,"Informe quantas garrafas foram envasadas.");return}o.dataProducao=d.dataProducao||hoje();o.dataValidade=d.dataValidade||addD(o.dataProducao,num(S.config.validadeDias)||30);if(st==="carbonatando")o.prontoEm=old?.prontoEm||addD(o.dataProducao,num(S.config.carbonatacaoDias)||4);else if(!o.geladeiraEm)o.geladeiraEm=o.dataProducao}
    else if(!o.previsao){alertIn(f,"Informe a previsão de garrafas.");return}
    if(!old&&d.baixa){const n=st!=="fermentando"?o.qtd:o.previsao,{acc}=necessidade(o.produtoId,n);o.baixa=acc;Object.entries(acc).forEach(([iid,qq])=>{const i=S.insumos[iid];if(i&&i.estoque!=null&&i.estoque!=="")put("insumos",iid,{...i,estoque:+(num(i.estoque)-qq).toFixed(4)})})}
    put("lotes",id,o);sheetLV(id)},
  fEnv:()=>{const l=S.lotes[id],n=Math.round(num(d.qtd));if(n<=0)return;const de=d.dataProducao||hoje();put("lotes",id,{...l,status:"carbonatando",qtd:n,dataProducao:de,prontoEm:addD(de,num(S.config.carbonatacaoDias)||4),dataValidade:d.dataValidade||addD(d.dataProducao||hoje(),num(S.config.validadeDias)||30)});sheetLV(id)},
  fGel:()=>{const l=S.lotes[id];put("lotes",id,{...l,status:"pronto",geladeiraEm:d.data||hoje()});sheetLV(id)},
  fE:()=>{const n=Math.round(num(d.qtd)),s=saldoLote(d.loteId),m=$("#eMsg");if(n<=0){m.textContent="Informe a quantidade.";return}if(n>s){m.textContent=`Esse lote só tem ${s} garrafa(s) em estoque.`;return}
    put("entregas",id,{loteId:d.loteId,clienteId:d.clienteId,qtd:n,precoUnit:num(d.precoUnit),data:d.data,trocaEm:d.trocaEm||addD(d.data,num(S.config.trocaDias)||15),status:"gondola",recebimentos:[]});
    const c=S.clientes[d.clienteId];if(c&&!num(c.precoRepasse)&&num(d.precoUnit))put("clientes",c.id,{...c,precoRepasse:num(d.precoUnit)});close();location.hash="consignado"},
  fRc:()=>{const en=S.entregas[id],volta=Math.min(num(en.qtd),Math.max(0,Math.round(num(d.qtdVolta)))),rec=num(d.recebido);
    put("entregas",id,{...en,status:"recolhido",recolhidoEm:d.recolhidoEm||hoje(),qtdVolta:volta,recebimentos:[...(en.recebimentos||[]),...(rec>0?[{valor:rec,forma:d.forma,data:d.recolhidoEm||hoje()}]:[])]});close()},
  fVis:()=>{const cid=id,{rows,rep,aloc,falta}=planoVis(f),err=$("#visErr");if(falta.length){err.textContent="Não há garrafas novas suficientes em estoque. "+falta.join("; ");return}
    const data=d.data||hoje(),prox=d.prox||addD(data,num(S.config.trocaDias)||15),c=S.clientes[cid],vid=uid();let rec=num(d.rec);
    const pool={};Object.entries(aloc).forEach(([pid,x])=>pool[pid]=x.map(y=>({...y})));
    const take=(pid,q)=>{const out=[];let f2=q;for(const y of pool[pid]||[]){if(f2<=0)break;const t=Math.min(y.q,f2);if(t>0){out.push({loteId:y.loteId,q:t});y.q-=t;f2-=t}}return out};
    const base={clienteId:cid,data,trocaEm:prox,status:"gondola",recebimentos:[],visita:vid};
    rows.forEach(r=>{const e=r.e,pid=S.lotes[e.loteId]?.produtoId,o={...e,status:"recolhido",recolhidoEm:data,qtdVolta:r.sb,acao:r.sb?r.a:"",visita:vid};
      if(modoE(e)==="consignado"&&rec>0){const dv=Math.max(0,r.vend*num(e.precoUnit)-consRec(e)),pg=Math.min(rec,dv);if(pg>0){o.recebimentos=[...(e.recebimentos||[]),{valor:+pg.toFixed(2),forma:d.forma,data}];rec-=pg}}
      put("entregas",e.id,o);
      if(r.sb>0&&r.a==="deixar")put("entregas",uid(),{...base,loteId:e.loteId,qtd:r.sb,modo:modoE(e),precoUnit:num(e.precoUnit),naoBaixa:true,origemId:e.id,pedidoOrigem:e.pedidoId||e.pedidoOrigem||null});
      if(r.sb>0&&r.a==="trocar")take(pid,r.sb).forEach(x=>put("entregas",uid(),{...base,loteId:x.loteId,qtd:x.q,modo:modoE(e),precoUnit:num(e.precoUnit),troca:true,origemId:e.id,pedidoOrigem:e.pedidoId||e.pedidoOrigem||null}))});
    if(rec>0.005){const last=rows.map(r=>r.e).filter(e=>modoE(e)==="consignado").pop();if(last){const cur=S.entregas[last.id];put("entregas",last.id,{...cur,recebimentos:[...(cur.recebimentos||[]),{valor:+rec.toFixed(2),forma:d.forma,data}]})}}
    Object.entries(rep).forEach(([pid,q])=>take(pid,q).forEach(x=>put("entregas",uid(),{...base,loteId:x.loteId,qtd:x.q,modo:"consignado",precoUnit:num(c?.precoRepasse)||num(S.receitas[pid]?.precoVenda)})));
    sheetCV(cid)},
  fAd:()=>{const en=S.entregas[id];put("entregas",id,{...en,trocaEm:d.trocaEm});close()},
  fRe:()=>{const en=S.entregas[id],v=num(d.valor);if(v<=0)return;put("entregas",id,{...en,recebimentos:[...(en.recebimentos||[]),{valor:v,forma:d.forma,data:d.data||hoje()}]});sheetEV(id)},
  fC:()=>{put("clientes",id,{nome:T(d.nome),tipo:d.tipo,contato:T(d.contato),telefone:T(d.telefone),endereco:T(d.endereco),bairro:T(d.bairro),cidade:T(d.cidade),precoRepasse:num(d.precoRepasse),obs:T(d.obs)});
    if(f.dataset.back==="P")sheetP(null,{clienteId:id});else sheetCV(id)},
  fCompra:()=>{const i=S.insumos[id],qq=num(d.q),v=num(d.v);if(qq<=0||v<=0)return;const o={...i,estoque:+(num(i.estoque)+qq).toFixed(4)};
    if(d.atualiza)o.precoEmb=+(v/qq*(num(i.conteudo)||1)/(num(i.fator)||1)).toFixed(4);if(T(d.forn))o.fornecedor=T(d.forn);put("insumos",id,o);
    const cat=["Embalagem","Rótulo"].includes(i.classe)?"Embalagens":"Insumos";put("despesas",uid(),{descricao:"Compra · "+i.nome,valor:v,data:d.data||hoje(),categoria:cat,pagamento:"Pix",fornecedor:T(d.forn),insumoId:id,qtd:qq});sheetEst(id)},
  fAj:()=>{const i=S.insumos[id];put("insumos",id,{...i,estoque:d.estoque===""?"":num(d.estoque),minimo:num(d.minimo)});sheetEst(id)},
  fRcE:()=>{const itens=[...f.querySelectorAll(".ir")].map(r=>({insumoId:r.querySelector("select").value,qtd:num(r.querySelector("input").value)})).filter(i=>i.insumoId&&i.qtd>0);
    const old=S.receitas[id]||{};put("receitas",id,{...old,nome:T(d.nome),tipo:d.tipo,rendimento:num(d.rendimento),porcao:num(d.porcao)||num(d.rendimento),seguranca:num(d.seguranca),itens});sheetRc(id)},
  fI:()=>{const old=S.insumos[id]||{},o={...old,nome:T(d.nome),classe:d.classe,unidade:d.unidade,conteudo:num(d.conteudo)||1,precoEmb:num(d.precoEmb),fator:num(d.fator)||1,fornecedor:T(d.fornecedor)};if(d.receitaId)o.receitaId=d.receitaId;else delete o.receitaId;put("insumos",id,o);close()},
  fF:()=>{put("fornecedores",id,{nome:T(d.nome),contato:T(d.contato),telefone:T(d.telefone),produtos:T(d.produtos),pedidoMin:T(d.pedidoMin),obs:T(d.obs)});close()}};
  if(H[f.id])H[f.id]()});
function alertIn(f,t){let p=f.querySelector(".formmsg");if(!p){p=document.createElement("p");p.className="hint neg formmsg";f.querySelector(".acts").before(p)}p.textContent=t}

function route(){const h=location.hash.slice(1),nt=TITLES[h]?h:"inicio";if(nt!==tab)q="";tab=nt;if(ov.classList.contains("open"))ov.classList.remove("open");render();scrollTo(0,0)}
addEventListener("hashchange",route);route();

/* ---------- conexão ---------- */
function stopSubs(){unsubs.forEach(u=>{try{u()}catch(e){}});unsubs=[]}
function subscribe(){stopSubs();flash("Sincronizando…");
  COLS.forEach(col=>{const u=db.collection(col).onSnapshot(snap=>{
      if(col==="config"){const g=snap.docs.find(d=>d.id==="geral");if(g)S.config={...SEED.config,...g.data()}}
      else{const o={};snap.docs.forEach(d=>o[d.id]={...d.data(),id:d.id});S[col]=o}
      if(!snap.metadata||!snap.metadata.fromCache)loaded[col]=true;
      if(hasFB()&&!seeding&&loaded.insumos&&loaded.receitas&&!Object.keys(S.insumos).length&&!Object.keys(S.receitas).length){seeding=true;seedDb();return}
      flash(snap.metadata&&snap.metadata.fromCache&&hasFB()?"Sem internet · salvo":"Sincronizado");if(!ov.classList.contains("open"))render()},
    err=>{if(err&&err.code==="permission-denied"&&hasFB()){authErr="O e-mail "+(user&&user.email||"")+" não tem acesso a estes dados. Peça ao Arthur para liberar.";flash("Sem acesso");render()}else flash("Erro de conexão")});
    if(typeof u==="function")unsubs.push(u)})}
if(hasFB()){
  window.__login=async()=>{authErr="";const prov=new firebase.auth.GoogleAuthProvider();prov.setCustomParameters({prompt:"select_account"});
    try{await firebase.auth().signInWithPopup(prov)}
    catch(e){if(e&&(e.code==="auth/popup-blocked"||e.code==="auth/operation-not-supported-in-this-environment")){try{await firebase.auth().signInWithRedirect(prov)}catch(e2){authErr=e2.message;render()}}
      else if(e&&e.code!=="auth/popup-closed-by-user"&&e.code!=="auth/cancelled-popup-request"){authErr="Não consegui entrar: "+(e.message||e.code);render()}}};
  window.__logout=()=>{stopSubs();authErr="";firebase.auth().signOut();if(ov.classList.contains("open"))close()};
  firebase.initializeApp(cfg);const fdb=firebase.firestore();
  try{fdb.enablePersistence({synchronizeTabs:true}).catch(()=>{})}catch(e){}
  firebase.auth().getRedirectResult().catch(e=>{authErr=e.message;render()});
  firebase.auth().onAuthStateChanged(u=>{user=u;
    if(!u){db=null;stopSubs();COLS.forEach(c=>{loaded[c]=false;if(c!=="config")S[c]={}});flash("Entrar");render();return}
    authErr="";db=fdb;subscribe();render()});
  if("serviceWorker" in navigator)addEventListener("load",()=>navigator.serviceWorker.register("/sw.js").catch(()=>{}));
}else{
  const timer=setTimeout(()=>{if(!db&&!local)loadLocal()},12000);
  (async()=>{let c=null;try{c=window.claude&&await window.claude.use("db")}catch(e){}
    if(!c){clearTimeout(timer);if(!local)loadLocal();return}
    if(local)return;clearTimeout(timer);db=c;subscribe()})();
}

}
