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
function abrir(id,t){if(t==="arriendo")return abrirWiz(id);sel=S.porId(id);tipo=t;$("mTitle").textContent=t==="visita"?"Agendar visita":"Arrendar habitación";$("mSub").textContent=`${sel.nombre} · ${S.precio(sel.precio)}/mes`;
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

/* ===== Asistente de arriendo (datos → documentos → pago) ===== */
const W={step:1,room:null,f:{},busy:false};
const datosW=()=>({nombre:$("wNombre").value,tel:$("wTel").value,correo:$("wCorreo").value,cedula:$("wCedula").value,ingreso:$("wIngreso").value});
function abrirWiz(id){
 W.room=S.porId(id);W.step=1;W.f={};W.busy=false;
 document.querySelectorAll("#wiz input[type=file]").forEach(i=>i.value="");
 document.querySelectorAll("#wiz input[type=checkbox]").forEach(i=>i.checked=false);
 document.querySelectorAll("#wiz .thumb").forEach(t=>{t.style.backgroundImage="";t.classList.remove("on");});
 $("wIngreso").min=new Date().toISOString().slice(0,10);
 $("pTotal").textContent=S.precio(S.monto(W.room));
 $("pCuentas").innerHTML=CONFIG.pago.cuentas.map(c=>`<li>${c}</li>`).join("");
 const l=S.enlacePago(W.room),a=$("btnPagar");a.style.display=l?"":"none";if(l)a.href=l;$("noEnlace").style.display=l?"none":"block";
 wShow();$("wiz").classList.add("open");
}
function wShow(){
 document.querySelectorAll(".wp").forEach(x=>x.classList.toggle("on",+x.dataset.s===W.step));
 $("wsteps").innerHTML=[1,2,3].map(n=>`<i class="${W.step>=n?"on":""}"></i>`).join("");
 const T={1:["Tus datos","Para preparar tu arriendo."],2:["Documentos","Verificamos tu identidad antes de entregarte la habitación."],3:["Pago de la reserva","Paga y confirma para enviar tu solicitud."],4:["¡Solicitud enviada!","Te contactaremos pronto."]}[W.step];
 $("wTitle").textContent=T[0];$("wSub").textContent=W.room.nombre+" · "+T[1];
 $("wBack").style.display=W.step<4?"":"none";$("wBack").textContent=W.step===1?"Cancelar":"Atrás";
 $("wNext").textContent=W.step===3?"Enviar solicitud":W.step===4?"Cerrar":"Continuar";
 $("demoAviso").style.display=CONFIG.solicitud.endpoint?"none":"block";
 $("demoOk").style.display=CONFIG.solicitud.endpoint?"none":"block";
 $("wErr").textContent="";
}
$("wBack").onclick=()=>{if(W.busy)return;if(W.step===1)$("wiz").classList.remove("open");else{W.step--;wShow();}};
$("wiz").addEventListener("click",e=>{if(e.target.id==="wiz"&&!W.busy)$("wiz").classList.remove("open");});
$("wiz").addEventListener("change",async e=>{
 const i=e.target;if(i.type!=="file"||!i.files[0])return;const k=i.dataset.k;
 if(!i.files[0].type.startsWith("image/")){$("wErr").textContent="Sube una imagen (JPG o PNG).";i.value="";return;}
 try{const url=await S.comprimir(i.files[0]);W.f[k]=url;const t=$("t_"+k);t.style.backgroundImage=`url(${url})`;t.classList.add("on");$("wErr").textContent="";}
 catch(_){$("wErr").textContent="No se pudo leer la imagen. Intenta con otra.";}
});
$("wNext").onclick=async()=>{
 if(W.busy)return;if(W.step===4){$("wiz").classList.remove("open");return;}
 const err=S.validarPaso(W.step,datosW(),W.f,{consent:$("wConsent").checked,pagado:$("wPagado").checked});
 $("wErr").textContent=err;if(err)return;
 if(W.step<3){W.step++;wShow();return;}
 W.busy=true;$("wNext").textContent="Enviando…";
 try{const d=datosW();
  const res=await S.enviarSolicitud({habitacion:W.room.nombre,monto:S.monto(W.room),...d,docs:W.f,consentimiento:true,fecha:new Date().toISOString(),token:CONFIG.solicitud.token});
  if(!res||!res.ok)throw new Error("fallo");W.step=4;wShow();}
 catch(_){$("wErr").textContent="No se pudo enviar. Revisa tu conexión e inténtalo de nuevo, o escríbenos por WhatsApp.";$("wNext").textContent="Enviar solicitud";}
 W.busy=false;
};
$("wWa").onclick=()=>S.avisoWhatsApp(W.room,datosW());

/* Disponibilidad desde la hoja de Google */
(async()=>{
 if(!CONFIG.solicitud.endpoint)return;
 try{
  const r=await fetch(CONFIG.solicitud.endpoint,{cache:"no-store"});
  const j=await r.json();
  if(!j.ok)return;
  j.habitaciones.forEach(h=>{const x=S.porId(h.id);if(x){x.disponible=h.disponible;if(h.precio)x.precio=h.precio;}});
  cards();
 }catch(_){}
})();
/* Intro con logo y sonido */
(()=>{
 const el=document.getElementById("intro");if(!el)return;
 let visto=false;try{visto=sessionStorage.getItem("introVisto")==="1";}catch(_){}
 if(visto){el.remove();return;}
 document.body.classList.add("intro-on");
 const chime=()=>{try{
  const AC=window.AudioContext||window.webkitAudioContext;if(!AC)return;
  const ctx=new AC(),t=ctx.currentTime;
  const out=ctx.createGain();out.gain.value=.5;
  const d=ctx.createDelay();d.delayTime.value=.23;
  const fb=ctx.createGain();fb.gain.value=.35;
  const lp=ctx.createBiquadFilter();lp.type="lowpass";lp.frequency.value=2400;
  out.connect(ctx.destination);out.connect(d);d.connect(lp);lp.connect(fb);fb.connect(d);lp.connect(ctx.destination);
  [[523.25,0],[659.25,.16],[783.99,.32],[1046.5,.5]].forEach(([f,s],i)=>{
   [1,2].forEach((m,j)=>{
    const o=ctx.createOscillator(),g=ctx.createGain();o.type="sine";o.frequency.value=f*m;
    const v=(j?.05:.22)*(i===3?1.15:1);
    g.gain.setValueAtTime(0,t+s);g.gain.linearRampToValueAtTime(v,t+s+.03);g.gain.exponentialRampToValueAtTime(.0001,t+s+2.2);
    o.connect(g);g.connect(out);o.start(t+s);o.stop(t+s+2.3);
   });
  });
  setTimeout(()=>ctx.close(),5000);
 }catch(_){}};
 const salir=sonido=>{
  if(sonido)chime();
  el.classList.add("out");document.body.classList.remove("intro-on");
  try{sessionStorage.setItem("introVisto","1");}catch(_){}
  setTimeout(()=>el.remove(),1000);
 };
 document.getElementById("introGo").onclick=()=>salir(true);
 document.getElementById("introMute").onclick=()=>salir(false);
})();
/* ===== Panel del administrador ===== */
(()=>{
 const A={sesion:null};
 const post=async o=>{const r=await fetch(CONFIG.solicitud.endpoint,{method:"POST",headers:{"Content-Type":"text/plain;charset=utf-8"},body:JSON.stringify(o)});return r.json();};
 const lista=()=>{$("admList").innerHTML=ROOMS.map(r=>`<div class="arow"><b>${r.nombre}</b><button class="sw ${r.disponible?"":"no"}" data-id="${r.id}">${r.disponible?"Disponible":"Ocupada"}</button></div>`).join("");};
 const abrirAdm=()=>{
  $("aErr").textContent="";$("aErr2").textContent="";$("aPass").value="";$("adm").classList.add("open");
  if(A.sesion){$("admLogin").style.display="none";$("admPanel").style.display="block";lista();}
  else{$("admLogin").style.display="block";$("admPanel").style.display="none";}
 };
 const cerrarAdm=()=>$("adm").classList.remove("open");
 document.querySelector("footer .wrap").insertAdjacentHTML("beforeend",'<br><a class="adminlink" href="#admin" id="admLink">Administrador</a>');
 $("admLink").onclick=e=>{e.preventDefault();abrirAdm();};
 if(location.hash==="#admin")abrirAdm();
 $("aCancel").onclick=$("aClose").onclick=cerrarAdm;
 $("adm").addEventListener("click",e=>{if(e.target.id==="adm")cerrarAdm();});
 $("aPass").addEventListener("keydown",e=>{if(e.key==="Enter")$("aEnter").click();});
 $("aEnter").onclick=async()=>{
  if(!CONFIG.solicitud.endpoint){$("aErr").textContent="El servidor aún no está configurado.";return;}
  $("aErr").textContent="";$("aEnter").disabled=true;
  try{
   const j=await post({accion:"login",usuario:$("aUser").value,clave:$("aPass").value});
   if(j.ok){A.sesion=j.sesion;abrirAdm();}
   else $("aErr").textContent=j.error==="bloqueado"?"Demasiados intentos. Espera 10 minutos.":"Usuario o contraseña incorrectos.";
  }catch(_){$("aErr").textContent="No se pudo conectar. Intenta de nuevo.";}
  $("aEnter").disabled=false;
 };
 $("admList").onclick=async e=>{
  const b=e.target.closest(".sw");if(!b)return;
  const r=S.porId(+b.dataset.id),nuevo=r.disponible?"Ocupada":"Disponible";
  b.disabled=true;$("aErr2").textContent="";
  try{
   const j=await post({accion:"estado",sesion:A.sesion,id:r.id,estado:nuevo});
   if(!j.ok){
    if(j.error==="sesion"){A.sesion=null;abrirAdm();$("aErr").textContent="Tu sesión venció. Ingresa de nuevo.";return;}
    throw new Error(j.error||"fallo");
   }
   r.disponible=nuevo==="Disponible";cards();lista();
  }catch(err){$("aErr2").textContent="No se pudo guardar el cambio ("+err.message+").";b.disabled=false;}
 };
 $("aOut").onclick=()=>{A.sesion=null;cerrarAdm();};
})();
