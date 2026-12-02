/* ===== CAPA 2: SERVICIOS ===== */
const S={
 precio:n=>new Intl.NumberFormat("es-CO",{style:"currency",currency:CONFIG.moneda,maximumFractionDigits:0}).format(n),
 filtrar:f=>ROOMS.filter(r=>f==="todas"||(f==="disponibles"&&r.disponible)||(f==="ocupadas"&&!r.disponible)),
 porId:id=>ROOMS.find(r=>r.id===id),
 validar(d,v){if(d.nombre.trim().length<3)return"Escribe tu nombre completo.";if(d.tel.replace(/\D/g,"").length<7)return"Escribe un teléfono válido.";
  if(v){if(!d.fecha)return"Elige una fecha de visita.";if(d.fecha<new Date().toISOString().slice(0,10))return"La fecha no puede ser pasada.";}return"";},
 msg(r,d,t){const b=t==="visita"?`Hola, quiero agendar una visita para ver la ${r.nombre}.\nFecha: ${d.fecha}\nHora: ${d.hora}`:`Hola, quiero arrendar la ${r.nombre} (${S.precio(r.precio)}/mes).`;return`${b}\nNombre: ${d.nombre}\nTeléfono: ${d.tel}`;},
 enviar(r,d,t){window.open(`https://wa.me/${CONFIG.whatsapp}?text=${encodeURIComponent(S.msg(r,d,t))}`,"_blank","noopener");}
};

/* ---- Solicitud de arriendo: documentos y pago ---- */
Object.assign(S,{
 monto:r=>CONFIG.pago.reserva||r.precio,
 enlacePago:r=>r.enlacePago||CONFIG.pago.enlace,
 comprimir:(file,max=1600,q=.8)=>new Promise((ok,no)=>{const fr=new FileReader();fr.onerror=no;fr.onload=()=>{const im=new Image();im.onerror=no;
  im.onload=()=>{const k=Math.min(1,max/Math.max(im.width,im.height));const c=document.createElement("canvas");c.width=Math.round(im.width*k);c.height=Math.round(im.height*k);
   c.getContext("2d").drawImage(im,0,0,c.width,c.height);ok(c.toDataURL("image/jpeg",q));};im.src=fr.result;};fr.readAsDataURL(file);}),
 validarPaso(n,d,f,x){
  if(n===1){const e=S.validar({nombre:d.nombre,tel:d.tel},false);if(e)return e;
   if(!/^\S+@\S+\.\S+$/.test(d.correo))return"Escribe un correo válido.";
   const c=d.cedula.replace(/\D/g,"");if(c.length<6||c.length>12)return"Escribe tu número de cédula (solo números).";
   if(!d.ingreso||d.ingreso<new Date().toISOString().slice(0,10))return"Elige la fecha en que quieres ingresar.";}
  if(n===2){if(!f.frente||!f.reverso)return"Sube la cédula por ambos lados.";if(!f.selfie)return"Sube una foto clara de tu rostro.";
   if(!x.consent)return"Debes autorizar el tratamiento de tus datos para continuar.";}
  if(n===3&&!x.pagado)return"Marca la casilla cuando hayas realizado el pago.";
  return"";
 },
 async enviarSolicitud(payload){
  if(!CONFIG.solicitud.endpoint)return{ok:true,demo:true};
  const r=await fetch(CONFIG.solicitud.endpoint,{method:"POST",headers:{"Content-Type":"text/plain;charset=utf-8"},body:JSON.stringify(payload)});
  return r.json();
 },
 avisoWhatsApp(r,d){
  const m=`Hola, soy ${d.nombre}. Acabo de enviar mi solicitud de arriendo de la ${r.nombre} (${S.precio(S.monto(r))}) con mis documentos y el pago. Ingreso: ${d.ingreso}.`;
  window.open(`https://wa.me/${CONFIG.whatsapp}?text=${encodeURIComponent(m)}`,"_blank","noopener");
 }
});
