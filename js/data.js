/* ===== CAPA 1: DATOS ===== */
const CONFIG={whatsapp:"573000000000",moneda:"COP",
 // Receptor de solicitudes (Google Apps Script, ver backend/). Si está vacío, los documentos NO se envían (modo prueba).
 solicitud:{endpoint:"https://script.google.com/macros/s/AKfycbxNtQXzIQvbq2b_-NPxNkpsOdrJl7jUJDTYGpZnjrSMsy8qtVSNgVsKU-nFKMCplAoG/exec",token:"habitta2026-xk9"},
 // Pagos: crea un "link de pago" en Wompi, ePayco o Mercado Pago y pégalo en enlace. reserva=0 usa el precio de la habitación.
 pago:{reserva:0,enlace:"",cuentas:["Nequi: 300 000 0000","Bancolombia ahorros: 000-000000-00 (a nombre de TU NOMBRE)"]},horas:["9:00 a. m.","10:00 a. m.","11:00 a. m.","2:00 p. m.","3:00 p. m.","4:00 p. m."]};
// foto: pon la URL de tu foto real (o déjala vacía para usar el color)
const ROOMS=[
 {id:1,nombre:"Habitación 1",precio:450000,m2:12,disponible:true, extras:"Cama sencilla · Ventilador",foto:"",c:["#8fb3a6","#5b8478"]},
 {id:2,nombre:"Habitación 2",precio:500000,m2:14,disponible:true, extras:"Cama doble · Baño privado",foto:"",c:["#a9b8cc","#6f86a3"]},
 {id:3,nombre:"Habitación 3",precio:450000,m2:12,disponible:false,extras:"Cama sencilla · Escritorio",foto:"",c:["#c9b79c","#9a8460"]},
 {id:4,nombre:"Habitación 4",precio:520000,m2:15,disponible:true, extras:"Cama doble · Aire acondicionado",foto:"",c:["#b7a9c4","#85739a"]},
 {id:5,nombre:"Habitación 5",precio:480000,m2:13,disponible:true, extras:"Cama sencilla · Balcón",foto:"",c:["#c4a9a3","#9a6f66"]}
];
