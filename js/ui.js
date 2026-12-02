/* ===== CAPA 3: UI ===== */
const $=i=>document.getElementById(i);let filtro="todas",sel=null,tipo="visita";
function filtros(){$("filters").innerHTML=[["todas","Todas"],["disponibles","Disponibles"],["ocupadas","Ocupadas"]].map(([k,t])=>`<button class="chip ${filtro===k?"on":""}" data-f="${k}">${t}</button>`).join("");}
function cards(){
 $("track").innerHTML=S.filtrar(filtro).map(r=>{
  const bg=r.foto?`background-image:url('${r.foto}')`:`background-image:linear-gradient(160deg,${r.c[0]},${r.c[1]})`;
  return`<article class="item"><div class="photo" style="${bg}">${r.foto?"":'<span class="win"></span><span class="bed"></span>'}<span class="tag ${r.disponible?"":"no"}">${r.disponible?"Disponible":"Ocupada"}</span></div>
  <h3>${r.nombre}</h3><div class="price">${S.precio(r.precio)} <small>/ mes</small></div>
  <div class="mini">${r.m2} m² · ${r.extras}<br>Cocina compartida</div>
  <div class="acts"><button class="btn out" data-a="visita" data-id="${r.id}" ${r.disponible?"":"disabled"}>Visita</button><button class="btn" data-a="arriendo" data-id="${r.id}" ${r.disponible?"":"disabled"}>Arrendar</button></div></article>`;}).join("")||"<p style='padding:0 24px'>No hay habitaciones en esta categoría.</p>";
}
function abrir(id,t){sel=S.porId(id);tipo=t;$("mTitle").textContent=t==="visita"?"Agendar visita":"Arrendar habitación";$("mSub").textContent=`${sel.nombre} · ${S.precio(sel.precio)}/mes`;
 $("dateRow").style.display=t==="visita"?"flex":"none";$("fDate").min=new Date().toISOString().slice(0,10);$("fErr").textContent="";$("modal").classList.add("open");}
const cerrar=()=>$("modal").classList.remove("open");
$("filters").onclick=e=>{const f=e.target.dataset.f;if(f){filtro=f;filtros();cards();}};
$("track").onclick=e=>{const b=e.target.closest("button[data-a]");if(b)abrir(+b.dataset.id,b.dataset.a);};
$("prev").onclick=()=>$("track").scrollBy({left:-320,behavior:"smooth"});
$("next").onclick=()=>$("track").scrollBy({left:320,behavior:"smooth"});
$("mCancel").onclick=cerrar;$("modal").onclick=e=>{if(e.target.id==="modal")cerrar();};
$("mSend").onclick=()=>{const d={nombre:$("fName").value,tel:$("fPhone").value,fecha:$("fDate").value,hora:$("fTime").value};const er=S.validar(d,tipo==="visita");$("fErr").textContent=er;if(er)return;S.enviar(sel,d,tipo);cerrar();};
/* arrastrar con el mouse */
(()=>{const t=$("track");let down=false,x=0,l=0;t.onmousedown=e=>{down=true;x=e.pageX;l=t.scrollLeft;t.style.scrollSnapType="none";};
 window.onmouseup=()=>{down=false;t.style.scrollSnapType="";};t.onmousemove=e=>{if(down)t.scrollLeft=l-(e.pageX-x);};})();
$("fTime").innerHTML=CONFIG.horas.map(h=>`<option>${h}</option>`).join("");
$("waBtn").href=`https://wa.me/${CONFIG.whatsapp}`;
filtros();cards();

/* menú móvil */
$("burger").onclick=()=>{const m=$("menu"),o=m.classList.toggle("open");$("burger").setAttribute("aria-expanded",o);$("burger").textContent=o?"✕":"☰";};
$("menu").onclick=e=>{if(e.target.tagName==="A"){$("menu").classList.remove("open");$("burger").textContent="☰";}};
