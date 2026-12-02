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
