/* Alba, secretaria virtual de monzai.es. Conversación guiada con respuestas preparadas: NO usa IA, no envía nada a ningún sitio y no guarda datos personales. */
(function () {
  'use strict';
  if (window.__albaWeb) return; window.__albaWeb = true;
  var APP = 'https://app.monzai.es', MAIL = 'info@monzai.es', FOTO = '/img/alba.jpg';
  var ev = function (n) { try { if (window.plausible) window.plausible(n); } catch (e) {} };
  var store = { get: function (k) { try { return sessionStorage.getItem(k); } catch (e) { return null; } }, set: function (k, v) { try { sessionStorage.setItem(k, v); } catch (e) {} } };

  var T = {
    que: { q: '¿Para qué sirve Monzai?', a: ['Monzai es la app de presupuestos y facturas para autónomos de oficio.', 'Cuentas el trabajo con una frase y el presupuesto sale hecho, con tus precios. Tu cliente lo acepta desde el móvil con un enlace, tú lo pasas a factura con un toque y controlas quién te debe y cuánto ganas en cada trabajo.', 'Funciona en el navegador del móvil y del ordenador, sin instalar nada.'] },
    ventajas: { q: '¿Qué ventajas tiene?', a: ['Esto es lo que ganas con Monzai:', '• Horas libres: dictas el trabajo y el presupuesto sale hecho en minutos.\n• Cobras antes: el cliente acepta con un enlace y ves quién te debe, con el recordatorio ya escrito.\n• Sabes si ganas dinero: tu margen en cada presupuesto y lo que te queda en cada trabajo.\n• Imagen profesional: tu logo y tus presupuestos ordenados. Tu cliente nunca ve tus costes.\n• Sin complicarte: pocas pantallas y botones grandes. Y yo te ayudo dentro de la app.\n• Sin ataduras: sin permanencia y sin límite de presupuestos ni de facturas.'] },
    oficios: { q: '¿Sirve para mi oficio?', a: ['Sirve para unos 20 oficios: electricistas, fontaneros, albañiles y reformas, pintores, carpinteros, talleres de coches y motos, climatización, cerrajeros, jardineros, limpieza, cristaleros, tejados, soladores, escayolistas, herreros, mudanzas, electrodomésticos, informáticos, piscinas y control de plagas.', 'Al crear la cuenta eliges tu oficio y recibes partidas de ejemplo. Tú las cambias por tus precios.'], link: ['Ver los oficios', '#oficios'] },
    precios: { q: '¿Cuánto cuesta?', a: ['Tres planes, sin permanencia y con presupuestos y facturas ilimitados en todos:', '• Básico: 8,45 € al mes\n• Profesional: 17,90 € al mes (el más elegido)\n• Premium: 34,50 € al mes', 'Precios sin IVA (se suma el 21 %). Cambian los usos de IA y las herramientas para tu gestor.', 'Empiezas con 14 días gratis: se pide una tarjeta, pero no se cobra nada durante la prueba. Puedes cancelar cuando quieras.'], link: ['Ver los planes', '#precios'] },
    empezar: { q: 'Quiero empezar', a: ['¡Qué ilusión! Te acompaño en la inscripción, es muy rápida:', '1. Pulsa «Prueba 14 días gratis».\n2. Crea tu cuenta con tu correo y una contraseña de 10 caracteres o más, y confirma el correo.\n3. Elige tu oficio y crea tu empresa. Verás tarifas de ejemplo para cambiar por las tuyas.\n4. Para empezar la prueba se pide una tarjeta. No se cobra nada durante los 14 días y te avisamos por correo antes de que termine.\n5. Haz tu primer presupuesto dictándolo.', 'Si te atascas en cualquier paso, escríbenos a ' + MAIL + '.'], cta: true },
    hora: { q: 'Calcular cuánto vale mi hora', a: ['Tengo una calculadora gratis, sin registrarte: pones tus gastos, lo que quieres ganar y las horas que facturas, y te dice cuánto cobrar como mínimo por hora.'], link: ['Abrir la calculadora', '/calculadora-hora.html'] },
    prueba: { q: '¿Cómo funciona la prueba gratis?', a: ['Para empezar la prueba se pide una tarjeta, pero no se cobra nada durante los 14 días.', 'Te avisamos por correo antes de que termine, y puedes cancelar cuando quieras.'], cta: true },
    instalar: { q: "¿Tengo que instalar algo?", a: ["No tienes que instalar nada. Monzai funciona desde el navegador, en el móvil y en el ordenador. Si quieres, la puedes añadir a la pantalla de inicio de tu móvil y se abre como una app."] },
    dictado: { q: "¿Cómo funciona el dictado?", a: ["Pulsas dictar y cuentas el trabajo con tus palabras, por ejemplo: cambiar tres enchufes y poner un punto de luz. Monzai propone las partidas con tus precios, tú lo revisas y lo guardas. En iPhone con Safari el dictado por voz no está disponible, pero puedes escribir la frase."] },
    mistarifas: { q: "¿Tengo que poner mis precios?", a: ["Sí, y es sencillo. Al elegir tu oficio, Monzai te carga tarifas de ejemplo, y tú las cambias por tus precios. Así, cada presupuesto sale con lo que tú cobras de verdad."] },
    acepta: { q: "¿Cómo acepta el cliente?", a: ["Tu cliente recibe el presupuesto por WhatsApp o por correo, con un enlace. Lo abre en el móvil, escribe su nombre y pulsa aceptar o rechazar. Tú ves el cambio al momento, sin llamadas ni papeles."] },
    factura: { q: "¿Puedo pasar a factura?", a: ["Sí. Con un presupuesto aceptado, pulsas crear factura y se rellena sola con las mismas partidas. La revisas, la emites y ya tiene su número correlativo."] },
    cobros: { q: "¿Puedo reclamar cobros?", a: ["Sí. Ves qué facturas tienes pendientes y cuáles están vencidas, y con un toque envías un recordatorio de pago por WhatsApp o por correo. Cuando cobras, la marcas como cobrada."] },
    rentab: { q: "¿Sé si gano dinero en un trabajo?", a: ["Sí, es una de las cosas que más gustan. En cada trabajo ves lo contratado, lo cobrado, lo gastado y lo que te queda, con un aviso verde, ámbar o rojo. Así sabes si estás ganando dinero o perdiéndolo."] },
    escanear: { q: "¿Escanea facturas de proveedores?", a: ["Sí. Haces una foto a la factura o al ticket y Monzai lee el proveedor, la fecha y los importes. Tú revisas los datos antes de guardar el gasto, porque la inteligencia artificial puede equivocarse."] },
    talleres: { q: "¿Sirve para talleres?", a: ["Sí. Si tienes un taller de coches o motos, puedes guardar cada vehículo con su matrícula, sus kilómetros y su historial de trabajos, y elegirlo en el presupuesto."] },
    gestor: { q: "¿Mi gestor puede usarlo?", a: ["Tu gestor no necesita usar Monzai. Cada trimestre, o cada año, descargas un paquete con tus facturas en Excel y en PDF, tus gastos con IVA y un resumen, y se lo pasas. Él lo revisa, porque Monzai no presenta impuestos."] },
    limites: { q: "¿Hay límite de presupuestos o facturas?", a: ["No. Los tres planes incluyen presupuestos y facturas ilimitados. Lo que cambia entre planes son los límites diarios y mensuales de la ayuda con inteligencia artificial y del escaneo de facturas."] },
    cancelar: { q: "¿Puedo cancelar cuando quiera?", a: ["Sí, cuando quieras y sin permanencia. Cancelas desde Gestionar suscripción y sigues usando Monzai hasta el final del periodo que ya has pagado."] },
    finprueba: { q: "¿Qué pasa cuando acaba la prueba?", a: ["Te avisamos por correo antes de que termine. Si no cancelas, empieza el plan que hayas elegido. Si cancelas antes, no pagas nada."] },
    pagos: { q: "¿Es seguro pagar? ¿Guardáis mi tarjeta?", a: ["Los pagos los gestiona Stripe, una plataforma de pagos muy conocida. Monzai no guarda los datos de tu tarjeta."] },
    datos: { q: "¿Qué pasa con mis datos?", a: ["Tus datos son tuyos. Puedes descargarlos cuando quieras, y también borrar tu empresa o tu cuenta desde Mi empresa. Si quieres saber más, lee nuestra política de privacidad o escríbenos."] },
    usuarios: { q: "¿Pueden usarla varios empleados?", a: ["Por ahora, cada cuenta es para una persona. Si tienes más de una empresa, puedes cambiar de una a otra desde la parte de arriba de la app."] },
    espana: { q: "¿Es solo para España?", a: ["Monzai está pensada para autónomos de España: facturas con IVA español, en castellano, y pensadas para tu gestor."] },
    informatica: { q: "¿Hace falta saber de informática?", a: ["Nada de informática. Si sabes mandar un WhatsApp, sabes usar Monzai: cuentas el trabajo, revisas y envías."] },
    quien: { q: "¿Eres una persona?", a: ["No, soy Alba, la asistente virtual de Monzai. No soy una persona, pero te ayudo con tus dudas, y si prefieres hablar con alguien del equipo, escríbenos a info@monzai.es."] },
    conta: { q: "¿Hace contabilidad?", a: ["Monzai no hace contabilidad completa. Es para presupuestos, facturas, cobros y ver con claridad cómo va tu negocio. La contabilidad la sigue llevando tu gestor."] },
    legal: { q: '¿Las facturas valen para Hacienda?', a: ['Monzai genera facturas con numeración correlativa y los datos que exige la ley, y el registro de facturación con su código QR (Veri*Factu).', 'Por ahora no envía las facturas a la AEAT. Y las cifras de impuestos son orientativas: tu gestor debe revisarlas antes de presentar nada.'] },
    persona: { q: 'Hablar con una persona', a: ['Claro. Escríbenos a ' + MAIL + ' y te contesta una persona del equipo.'], mail: true }
  };
  var SPOK = {"que": "Monzai es la app de presupuestos y facturas para autónomos de oficio. Cuentas el trabajo con una frase y el presupuesto sale hecho, con tus precios. Tu cliente lo acepta desde el móvil, tú lo pasas a factura con un toque y controlas quién te debe y cuánto ganas en cada trabajo.", "ventajas": "Con Monzai ganas horas libres, porque dictas el trabajo y el presupuesto sale hecho. Cobras antes, porque el cliente acepta con un enlace y ves quién te debe. Sabes si ganas dinero en cada trabajo. Y todo sin permanencia y sin límite de presupuestos ni de facturas.", "oficios": "Monzai sirve para unos 20 oficios: electricistas, fontaneros, albañiles, pintores, carpinteros, talleres de coches y motos, y muchos más. Al crear la cuenta eliges tu oficio y recibes tarifas de ejemplo que cambias por tus precios.", "precios": "Tienes tres planes sin permanencia, con presupuestos y facturas ilimitados. El Básico cuesta 8,45 € al mes, el Profesional 17,90 €, y el Premium 34,50 €, más IVA. Empiezas con 14 días gratis.", "prueba": "Para empezar la prueba se pide una tarjeta, pero no se cobra nada durante los 14 días. Te avisamos por correo antes de que termine, y puedes cancelar cuando quieras.", "empezar": "Empezar es muy fácil. Pulsa prueba 14 días gratis, crea tu cuenta con tu correo y confirma el correo. Elige tu oficio, crea tu empresa y haz tu primer presupuesto dictándolo. Si te atascas, escríbenos a info@monzai.es.", "hora": "Tengo una calculadora gratis, sin registrarte. Pones tus gastos, lo que quieres ganar y las horas que facturas, y te dice cuánto cobrar como mínimo por hora.", "legal": "Monzai genera facturas con numeración correlativa y los datos que exige la ley, y el registro de facturación con su código QR. Por ahora no las envía a la Agencia Tributaria, y tu gestor debe revisar las cifras de impuestos antes de presentar nada.", "persona": "Claro. Escríbenos a info@monzai.es y te contesta una persona del equipo.", "instalar": "No tienes que instalar nada. Monzai funciona desde el navegador, en el móvil y en el ordenador. Si quieres, la puedes añadir a la pantalla de inicio de tu móvil y se abre como una app.", "dictado": "Pulsas dictar y cuentas el trabajo con tus palabras, por ejemplo: cambiar tres enchufes y poner un punto de luz. Monzai propone las partidas con tus precios, tú lo revisas y lo guardas. En iPhone con Safari el dictado por voz no está disponible, pero puedes escribir la frase.", "mistarifas": "Sí, y es sencillo. Al elegir tu oficio, Monzai te carga tarifas de ejemplo, y tú las cambias por tus precios. Así, cada presupuesto sale con lo que tú cobras de verdad.", "acepta": "Tu cliente recibe el presupuesto por WhatsApp o por correo, con un enlace. Lo abre en el móvil, escribe su nombre y pulsa aceptar o rechazar. Tú ves el cambio al momento, sin llamadas ni papeles.", "factura": "Sí. Con un presupuesto aceptado, pulsas crear factura y se rellena sola con las mismas partidas. La revisas, la emites y ya tiene su número correlativo.", "cobros": "Sí. Ves qué facturas tienes pendientes y cuáles están vencidas, y con un toque envías un recordatorio de pago por WhatsApp o por correo. Cuando cobras, la marcas como cobrada.", "rentab": "Sí, es una de las cosas que más gustan. En cada trabajo ves lo contratado, lo cobrado, lo gastado y lo que te queda, con un aviso verde, ámbar o rojo. Así sabes si estás ganando dinero o perdiéndolo.", "escanear": "Sí. Haces una foto a la factura o al ticket y Monzai lee el proveedor, la fecha y los importes. Tú revisas los datos antes de guardar el gasto, porque la inteligencia artificial puede equivocarse.", "talleres": "Sí. Si tienes un taller de coches o motos, puedes guardar cada vehículo con su matrícula, sus kilómetros y su historial de trabajos, y elegirlo en el presupuesto.", "gestor": "Tu gestor no necesita usar Monzai. Cada trimestre, o cada año, descargas un paquete con tus facturas en Excel y en PDF, tus gastos con IVA y un resumen, y se lo pasas. Él lo revisa, porque Monzai no presenta impuestos.", "limites": "No. Los tres planes incluyen presupuestos y facturas ilimitados. Lo que cambia entre planes son los límites diarios y mensuales de la ayuda con inteligencia artificial y del escaneo de facturas.", "cancelar": "Sí, cuando quieras y sin permanencia. Cancelas desde Gestionar suscripción y sigues usando Monzai hasta el final del periodo que ya has pagado.", "finprueba": "Te avisamos por correo antes de que termine. Si no cancelas, empieza el plan que hayas elegido. Si cancelas antes, no pagas nada.", "pagos": "Los pagos los gestiona Stripe, una plataforma de pagos muy conocida. Monzai no guarda los datos de tu tarjeta.", "datos": "Tus datos son tuyos. Puedes descargarlos cuando quieras, y también borrar tu empresa o tu cuenta desde Mi empresa. Si quieres saber más, lee nuestra política de privacidad o escríbenos.", "usuarios": "Por ahora, cada cuenta es para una persona. Si tienes más de una empresa, puedes cambiar de una a otra desde la parte de arriba de la app.", "espana": "Monzai está pensada para autónomos de España: facturas con IVA español, en castellano, y pensadas para tu gestor.", "informatica": "Nada de informática. Si sabes mandar un WhatsApp, sabes usar Monzai: cuentas el trabajo, revisas y envías.", "quien": "No, soy Alba, la asistente virtual de Monzai. No soy una persona, pero te ayudo con tus dudas, y si prefieres hablar con alguien del equipo, escríbenos a info@monzai.es.", "conta": "Monzai no hace contabilidad completa. Es para presupuestos, facturas, cobros y ver con claridad cómo va tu negocio. La contabilidad la sigue llevando tu gestor."};
  var KW = {"que": "monzai app aplicacion programa herramienta presupuestos facturas autonomos sirve hace", "ventajas": "ventajas beneficios ganar ahorrar horas cobrar antes mejor razones elegir interesa", "oficios": "oficio profesion electricista fontanero albañil pintor carpintero reformas sector gremio", "precios": "precio precios cuesta coste cuanto vale tarifa mensual mes euros plan planes basico profesional premium pagar cuota importe", "prueba": "prueba gratis gratuita probar tarjeta dias cobran", "empezar": "empezar registrarme registro inscribirme inscripcion alta cuenta crear comenzar entrar apuntarme", "hora": "calculadora hora cobrar tarifa horaria vale hora", "persona": "persona humano hablar contactar contacto telefono llamar correo email soporte atencion", "instalar": "instalar descargar app movil iphone android ordenador navegador pantalla inicio tienda", "dictado": "dictar dictado voz hablar microfono decir frase", "mistarifas": "precios tarifas partidas catalogo personalizar materiales cambiar", "acepta": "cliente acepta aceptar aprobar firmar enlace whatsapp correo enviar presupuesto", "factura": "factura facturar pasar convertir emitir numero", "cobros": "cobrar cobros reclamar deuda impago moroso morosos recordatorio pendiente", "rentab": "rentabilidad ganar dinero beneficio margen coste trabajo perder ganancia", "escanear": "escanear escaner foto ticket proveedor gasto leer", "talleres": "taller coche moto vehiculo matricula mecanico", "gestor": "gestor asesor contable trimestre impuestos iva irpf paquete excel", "limites": "limite limites ilimitado cuantos maximo cantidad", "cancelar": "cancelar baja permanencia compromiso dejar anular suscripcion", "finprueba": "acaba termina fin prueba despues cobro renovar", "pagos": "seguro pagar tarjeta stripe seguridad pago bancarios", "datos": "datos privacidad proteccion rgpd borrar descargar informacion personal", "usuarios": "usuarios varios empleados socio equipo compartir cuenta personas", "espana": "españa pais extranjero latinoamerica mexico español", "informatica": "informatica dificil complicado facil aprender usar sencillo manejar", "quien": "quien eres persona real robot alba humana", "conta": "contabilidad contable libros cuentas balance", "legal": "hacienda verifactu aeat legal valida factura ley impuestos"};
  var MENU = ['que', 'ventajas', 'oficios', 'precios', 'prueba', 'empezar', 'hora', 'persona'];
  var MORE = ['instalar', 'dictado', 'mistarifas', 'acepta', 'factura', 'cobros', 'rentab', 'escanear', 'talleres', 'gestor', 'limites', 'cancelar', 'finprueba', 'pagos', 'datos', 'usuarios', 'espana', 'informatica', 'quien', 'conta', 'legal'];
  var VID = { que: 'w02', ventajas: 'w03', oficios: 'w04', precios: 'w05', prueba: 'w06', empezar: 'w07', hora: 'w08', legal: 'w09', persona: 'w10', instalar: 'w14', dictado: 'w15', mistarifas: 'w16', acepta: 'w17', factura: 'w18', cobros: 'w19', rentab: 'w20', escanear: 'w21', talleres: 'w22', gestor: 'w23', limites: 'w24', cancelar: 'w25', finprueba: 'w26', pagos: 'w27', datos: 'w28', usuarios: 'w29', espana: 'w30', informatica: 'w31', quien: 'w32', conta: 'w33' };
  var KEYS = [
    ['quien', /eres (una )?(persona|humana|real|robot|ia)|qui[eé]n eres|eres real/],
    ['persona', /persona|humano|hablar con|contact|tel[eé]fono|llamar|atenci[oó]n|soporte|alguien|email|escribir/],
    ['legal', /hacienda|verifactu|veri\*?factu|aeat|v[aá]lid|legal|ley/],
    ['hora', /calculadora|cu[aá]nto vale mi hora|valor.*hora|hora.*cobrar/],
    ['finprueba', /(termina|acaba|fin|despu[eé]s).{0,20}prueba|prueba.{0,20}(termina|acaba)|cuando acab/],
    ['cancelar', /cancel|de baja|\bbaja\b|permanencia|compromiso/],
    ['pagos', /seguro|stripe|guard.{0,15}tarjeta|datos de (mi )?tarjeta/],
    ['dictado', /dict[aoe]|micr[oó]fono|por voz|con voz|hablar al/],
    ['mistarifas', /mis (precios|tarifas)|mi tarifa|poner.{0,15}precios|cambiar.{0,15}(precio|tarifa)|partidas/],
    ['acepta', /acepta|aprueba|firma|enlace|whatsapp|mandar|enviar/],
    ['factura', /factura|facturar|facturaci/],
    ['cobros', /cobr|reclam|deud|impag|recordatorio|moros|no (me )?pag/],
    ['rentab', /rentab|gan\w{0,4} dinero|ganancia|margen|beneficio|perd/],
    ['escanear', /escane|foto|ticket|gasto|proveedor/],
    ['talleres', /taller|veh[ií]culo|matr[ií]cula|coche|\bmoto/],
    ['gestor', /gestor|asesor|contable|trimestre|impuesto/],
    ['limites', /l[ií]mite|ilimitad|cu[aá]ntos presupuestos/],
    ['instalar', /instal|descarg|app store|play store|iphone|android|\bios\b|navegador|tablet|pantalla de inicio|desde el (m[oó]vil|ordenador)/],
    ['datos', /mis datos|datos personales|privacidad|rgpd|protecci[oó]n de datos|borrar.{0,10}(cuenta|datos)/],
    ['usuarios', /usuario|empleado|socio|trabajador|varias personas|equipo de trabajo|mi mujer|mi pareja|a la vez|dos personas|compartir/],
    ['espana', /espa[nñ]a|extranjero|otro pa[ií]s|latinoam|m[eé]xico|argentina/],
    ['informatica', /inform[aá]tica|dif[ií]cil|complicad|aprender|no s[eé] usar|torpe|manejar|f[aá]cil de usar/],
    ['conta', /contabilidad|contable completa|libro de/],
    ['prueba', /prueba|tarjeta|14 d[ií]as|gratis|gratuit|(pagar|pago).{0,25}prob|prob.{0,25}(pagar|pago)/],
    ['precios', /precio|cuesta|cu[aá]nto|plan(es)?\b|pagar|tarifa|barat|permanencia|cancelar/],
    ['empezar', /empez|empiez|inscri|regist|crear.*cuenta|cuenta|dar.*alta|probar|comenzar|iniciar|entrar/],
    ['oficios', /oficio|electric|fontan|alba[ñn]il|pintor|carpint|taller|mec[aá]nic|cerraj|jardin|limpiez|cristal|mudanza|inform[aá]tic|piscina|plagas|climatiz|tejad|solador|escayol|herrer|electrodom/],
    ['ventajas', /ventaja|benefici|ganar|ahorr|por qu[eé]|para qu[eé] me|me sirve|interesa/],
    ['que', /qu[eé] es|para qu[eé]|sirve|funciona|monzai|app|aplicaci/]
  ];

  var css = '.alba-w *{box-sizing:border-box}.alba-w{position:fixed;right:16px;bottom:16px;z-index:2147483000;font:400 15px/1.5 "Figtree",system-ui,-apple-system,"Segoe UI",sans-serif;color:#e8f0f5}' +
    '.alba-l{display:flex;align-items:center;gap:10px;border:0;background:none;padding:0;cursor:pointer;color:inherit;font:inherit}' +
    '.alba-l img,.alba-h img{width:60px;height:60px;border-radius:50%;object-fit:cover;border:3px solid #f2b632;background:#0c1b29;display:block;box-shadow:0 6px 20px rgba(0,0,0,.45)}' +
    '.alba-l .tag{background:#f2b632;color:#1b1400;font-weight:700;padding:8px 14px;border-radius:999px;box-shadow:0 6px 20px rgba(0,0,0,.4);white-space:nowrap}' +
    '.alba-l:focus-visible,.alba-w button:focus-visible,.alba-w a:focus-visible,.alba-w input:focus-visible{outline:3px solid #f2b632;outline-offset:2px}' +
    '.alba-p{position:absolute;right:0;bottom:0;width:min(380px,calc(100vw - 24px));height:min(600px,calc(100vh - 32px));background:#0c1b29;border:1px solid #26465f;border-radius:18px;box-shadow:0 18px 50px rgba(0,0,0,.6);display:flex;flex-direction:column;overflow:hidden}' +
    '.alba-h{display:flex;align-items:center;gap:10px;padding:12px 14px;background:#08141f;border-bottom:1px solid #1a3144}.alba-h img{width:42px;height:42px;border-width:2px;box-shadow:none}' +
    '.alba-h b{display:block;font-size:16px;line-height:1.2}.alba-h small{color:#8fa7b8;font-size:12.5px}.alba-x{margin-left:auto;border:0;background:none;color:#8fa7b8;font-size:26px;line-height:1;cursor:pointer;padding:4px 8px;border-radius:8px}.alba-x:hover{color:#fff}' +
    '.alba-m{flex:1;overflow:auto;padding:14px;display:flex;flex-direction:column;gap:8px}' +
    '.alba-b{max-width:88%;padding:9px 12px;border-radius:14px;white-space:pre-line;word-wrap:break-word}.alba-b.bot{background:#12293b;border:1px solid #1a3144;align-self:flex-start;border-bottom-left-radius:4px}.alba-b.me{background:#f2b632;color:#1b1400;align-self:flex-end;border-bottom-right-radius:4px;font-weight:600}' +
    '.alba-o{display:flex;flex-wrap:wrap;gap:6px;margin-top:2px}.alba-o button,.alba-o a{border:1px solid #2fb3c9;background:transparent;color:#bfeaf2;border-radius:999px;padding:7px 12px;font:600 14px/1.2 inherit;cursor:pointer;text-decoration:none}.alba-o button:hover,.alba-o a:hover{background:#0e5a6b;color:#fff}' +
    '.alba-o .cta{background:#f2b632;border-color:#f2b632;color:#1b1400}.alba-o .cta:hover{background:#ffd062;color:#1b1400}' +
    '.alba-f{display:flex;gap:8px;padding:10px 12px;border-top:1px solid #1a3144;background:#08141f}.alba-f input{flex:1;min-width:0;border:1px solid #26465f;background:#050d16;color:#e8f0f5;border-radius:10px;padding:9px 11px;font:inherit}.alba-f button{border:0;background:#2fb3c9;color:#031319;font-weight:700;border-radius:10px;padding:0 14px;cursor:pointer}' +
    '.alba-n{padding:0 14px 10px;font-size:12px;color:#8fa7b8;background:#08141f}.alba-n a{color:#8fa7b8}' +
    '.alba-pop{position:absolute;right:0;bottom:76px;width:min(320px,calc(100vw - 32px));background:#0c1b29;border:1px solid #26465f;border-radius:16px;padding:14px;box-shadow:0 14px 40px rgba(0,0,0,.55)}.alba-pop p{margin:0 0 10px}.alba-pop .alba-x{position:absolute;top:2px;right:2px;font-size:22px}' +
    '@media (max-width:560px){.alba-l .tag{display:none}.alba-w{right:12px;bottom:12px}.alba-p{height:min(78vh,620px)}}' +
    '.alba-p.inl{position:static;flex:1;min-height:26rem;width:100%;height:auto;box-shadow:none;border-radius:14px;font:400 15px/1.5 "Figtree",system-ui,-apple-system,"Segoe UI",sans-serif;color:#e8f0f5}.alba-p.inl *{box-sizing:border-box}.alba-p.inl .alba-m{min-height:0}.ac-body.chat{padding:1rem 1.2rem;gap:.7rem;justify-content:flex-start}@media (min-width:58.01rem){.alba-card{position:relative}.ac-body.chat{position:absolute;top:0;right:0;bottom:0;left:min(34%,26rem);overflow:hidden}.alba-p.inl{min-height:0}.alba-p.inl .alba-m{overflow-y:auto}}.ac-body.chat>:not(.alba-p):not(.alba-cta){display:none}.alba-cta{display:flex;flex-wrap:wrap;gap:.6rem;align-items:center}@media (max-width:58rem){.alba-p.inl{height:30rem;flex:none}}' +
    '.alba-o .more{border-style:dashed}.alba-v{display:block;width:190px;max-width:100%;aspect-ratio:3/4;object-fit:cover;object-position:top;border-radius:12px;background:#000;cursor:pointer;align-self:flex-start;border:1px solid #1a3144}' +
    '@media print{.alba-w{display:none}}'; 
  css += '.alba-snd{border:2px solid #f2b632;background:transparent;color:#f2b632;border-radius:999px;padding:.55rem 1rem;font:700 .95rem/1.2 inherit;cursor:pointer}.alba-snd:hover{background:#f2b632;color:#1b1400}.alba-snd:focus-visible{outline:3px solid #f2b632;outline-offset:2px}.alba-snd[hidden]{display:none}@media (prefers-reduced-motion:no-preference){.alba-snd.pulse{animation:albaPulse 1.6s ease-in-out infinite}}@keyframes albaPulse{0%,100%{box-shadow:0 0 0 0 rgba(242,182,50,.55)}50%{box-shadow:0 0 0 10px rgba(242,182,50,0)}}';
  var st = document.createElement('style'); st.textContent = css; document.head.appendChild(st);

  var root = document.createElement('div'); root.className = 'alba-w'; root.setAttribute('role', 'region'); root.setAttribute('aria-label', 'Alba, asistente virtual de Monzai');
  document.body.appendChild(root);
  var panel = null, msgs = null, input = null, started = false, pop = null, inl = false;

  function el(tag, cls, text) { var e = document.createElement(tag); if (cls) e.className = cls; if (text != null) e.textContent = text; return e; }
  function launcher() {
    root.textContent = '';
    var b = el('button', 'alba-l'); b.type = 'button'; b.setAttribute('aria-label', 'Abrir el chat con Alba, asistente virtual de Monzai');
    var im = el('img'); im.src = FOTO; im.alt = ''; im.width = 60; im.height = 60;
    b.appendChild(el('span', 'tag', 'Hola, soy Alba')); b.appendChild(im);
    b.addEventListener('click', function () { openPanel(); }); root.appendChild(b);
  }
  function showPop() {
    if (panel || store.get('alba_pop')) return; store.set('alba_pop', '1');
    pop = el('div', 'alba-pop'); pop.setAttribute('role', 'dialog'); pop.setAttribute('aria-label', 'Mensaje de Alba');
    var x = el('button', 'alba-x', '×'); x.type = 'button'; x.setAttribute('aria-label', 'Cerrar'); x.addEventListener('click', function () { pop.remove(); pop = null; });
    pop.appendChild(x);
    pop.appendChild(el('p', '', '¡Hola y bienvenido a Monzai! Soy Alba, la secretaria virtual. Te ayudo con cualquier duda y con tu inscripción.'));
    pop.appendChild(el('p', '', '¿Quieres que te ayude a conocer nuestra app?'));
    var o = el('div', 'alba-o'); var yes = el('button', 'cta', 'Sí, cuéntame'); yes.type = 'button'; var no = el('button', '', 'Ahora no'); no.type = 'button';
    yes.addEventListener('click', function () { openPanel(true); }); no.addEventListener('click', function () { pop.remove(); pop = null; });
    o.appendChild(yes); o.appendChild(no); pop.appendChild(o); root.appendChild(pop);
  }
  var wantAnchor = false, anchorEl = null;
  function bubble(text, who) { var b = el('div', 'alba-b ' + who, text); if (wantAnchor && !anchorEl) anchorEl = b; msgs.appendChild(b); msgs.scrollTop = msgs.scrollHeight; return b; }
  var lastK = '';
  function options(keys, extra, more) {
    var o = el('div', 'alba-o');
    (extra || []).forEach(function (x) { o.appendChild(x); });
    keys.forEach(function (k) { var b = el('button', '', T[k].q); b.type = 'button'; b.addEventListener('click', function () { o.remove(); say(k, true); }); o.appendChild(b); });
    var mb = el('button', 'more', more ? 'Volver al principio' : 'Más preguntas…'); mb.type = 'button';
    mb.addEventListener('click', function () {
      o.remove();
      if (more) { options(MENU); return; }
      bubble('Más preguntas…', 'me'); bubble('Claro, ¿qué más te gustaría saber?', 'bot');
      options(MORE.filter(function (x) { return x !== lastK; }), [], true);
    });
    o.appendChild(mb);
    msgs.appendChild(o); msgs.scrollTop = msgs.scrollHeight;
    if (anchorEl && anchorEl.isConnected) msgs.scrollTop += anchorEl.getBoundingClientRect().top - msgs.getBoundingClientRect().top - 6;
    wantAnchor = false; anchorEl = null;
  }
  var curV = null;
  function vid(k) { if (VID[k]) clip(VID[k], T[k].q, k); }
  function clip(file, label, k) {
    var big = document.getElementById('alba-video');
    if (big && big.closest && big.closest('#alba-card')) {
      big.poster = '/img/alba-reposo.jpg'; big.src = '/video/' + file + '.mp4'; big.setAttribute('aria-label', 'Alba responde: ' + label); big.muted = false;
      var pb = big.play(); if (pb && pb.catch) pb.catch(function () {}); ev('Alba video ' + (k || file)); return;
    }
    try { var old = msgs.querySelectorAll('video'); for (var i = 0; i < old.length; i++) old[i].pause(); var hv = document.getElementById('alba-video'); if (hv && !hv.paused) { hv.pause(); hv.dispatchEvent(new Event('ended')); } } catch (e) {}
    var v = el('video', 'alba-v'); v.src = '/video/' + file + '.mp4'; v.setAttribute('playsinline', ''); v.preload = 'auto'; v.setAttribute('aria-label', 'Alba responde: ' + label);
    v.addEventListener('click', function () { if (v.paused) v.play().catch(function () {}); else v.pause(); });
    v.addEventListener('error', function () { v.remove(); });
    v.addEventListener('ended', function () {
      var im = el('img', 'alba-v'); im.src = '/img/alba-reposo.jpg'; im.alt = 'Alba sonriendo. Pulsa para volver a escucharla'; im.title = 'Volver a escuchar';
      im.addEventListener('click', function () { im.remove(); v.style.display = ''; v.currentTime = 0; v.play().catch(function () {}); });
      v.style.display = 'none'; v.parentNode.insertBefore(im, v.nextSibling);
    });
    msgs.appendChild(v); curV = v; msgs.scrollTop = msgs.scrollHeight;
    var pr = v.play(); if (pr && pr.catch) pr.catch(function () {}); ev('Alba video ' + (k || file));
  }
  function ctaLink() { var a = el('a', 'cta', 'Probar 14 días gratis'); a.href = APP; a.addEventListener('click', function () { ev('Alba CTA'); }); return a; }
  function say(k, fromBtn) {
    if (fromBtn) { wantAnchor = true; anchorEl = null; }
    var t = T[k]; lastK = k; if (fromBtn) bubble(t.q, 'me'); ev('Alba ' + k); vid(k);
    var sp = SPOK[k], longTxt = t.a.join(' ');
    (sp ? [sp] : t.a).forEach(function (p) { bubble(p, 'bot'); });
    var extra = [];
    if (sp && longTxt.length > sp.length * 1.25) {
      var db = el('button', '', 'Ver detalle'); db.type = 'button';
      db.addEventListener('click', function () { var row = db.parentNode, first = null; db.remove(); t.a.forEach(function (p) { var b = bubble(p, 'bot'); msgs.insertBefore(b, row); if (!first) first = b; }); msgs.scrollTop += first.getBoundingClientRect().top - msgs.getBoundingClientRect().top - 6; });
      extra.push(db);
    }
    if (t.cta) extra.push(ctaLink());
    if (t.link) { var l = el('a', '', t.link[0]); l.href = t.link[1]; if (t.link[1].charAt(0) === '#') l.addEventListener('click', function () { closePanel(); }); extra.push(l); }
    if (t.mail) { var m = el('a', 'cta', 'Escribir a ' + MAIL); m.href = 'mailto:' + MAIL; extra.push(m); }
    if (!t.cta && k !== 'persona') extra.push(ctaLink());
    bubble('¿Quieres saber algo más?', 'bot');
    options(MENU.filter(function (x) { return x !== k; }), extra);
  }
  var STOP = 'para como que los las del con una uno unos unas por mis sus mas muy hay son esta este eso esa pero porque cuando donde quien puedo puede pueden quiero quiero tengo tiene tienen sobre desde hasta todo toda todos todas ser estar sea algo nada'.split(' ');
  function stems(s) {
    var out = {}; s.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '').replace(/[^a-zñ0-9 ]/g, ' ').split(/\s+/).forEach(function (w) { if (w.length >= 3 && STOP.indexOf(w) < 0) out[w.slice(0, 5)] = 1; });
    return out;
  }
  var IDX = null;
  function buildIdx() {
    IDX = {}; var df = {};
    Object.keys(T).forEach(function (k) { var kw = stems(KW[k] || ''), tx = stems(T[k].q + ' ' + (SPOK[k] || T[k].a.join(' '))); IDX[k] = { kw: kw, tx: tx }; var all = {}; Object.keys(kw).concat(Object.keys(tx)).forEach(function (s) { all[s] = 1; }); Object.keys(all).forEach(function (s) { df[s] = (df[s] || 0) + 1; }); });
    Object.keys(IDX).forEach(function (k) { IDX[k].df = df; });
  }
  function rank(text) {
    if (!IDX) buildIdx(); var inp = Object.keys(stems(text)); var res = [];
    Object.keys(T).forEach(function (k) { var sc = 0, d = IDX[k].df; inp.forEach(function (s) { var w = 1 / Math.sqrt(d[s] || 1); if (IDX[k].kw[s]) sc += 2 * w; else if (IDX[k].tx[s]) sc += w; }); if (sc > 0) res.push([k, sc]); });
    res.sort(function (a, b) { return b[1] - a[1]; }); return res;
  }
  function free(text) {
    text = text.trim(); if (!text) return; wantAnchor = true; anchorEl = null; bubble(text, 'me');
    var n = text.toLowerCase();
    if (/^(muchas )?(gracias|vale|ok|perfecto|genial)[\s.!]*$/.test(n)) { clip('w12', 'de nada'); bubble('¡De nada! Aquí estoy para lo que necesites.', 'bot'); return options(MENU, [ctaLink()]); }
    if (/^(hola|buenas|buenos d[ií]as|buenas tardes|buenas noches)\b/.test(n)) { bubble('¡Hola! Encantada de ayudarte. ¿Qué te gustaría saber?', 'bot'); return options(MENU); }
    for (var i = 0; i < KEYS.length; i++) if (KEYS[i][1].test(n)) return say(KEYS[i][0], false);
    var rk = rank(text);
    if (rk.length && rk[0][1] >= 1.8 && (rk.length === 1 || rk[0][1] >= 1.6 * rk[1][1])) { bubble('Creo que te refieres a: «' + T[rk[0][0]].q + '»', 'bot'); return say(rk[0][0], false); }
    if (rk.length && rk[0][1] >= 0.5) { clip('w11', 'no lo tengo preparado'); bubble('Eso no lo tengo preparado, perdona: soy una asistente virtual con respuestas fijas. ¿Te refieres a alguna de estas? Si no, escríbenos a ' + MAIL + ' y te contesta una persona.', 'bot'); return options(rk.slice(0, 3).map(function (x) { return x[0]; })); }
    clip('w11', 'no lo tengo preparado'); bubble('Eso no lo tengo preparado, perdona: soy una asistente virtual con respuestas fijas. Elige una opción o escríbenos a ' + MAIL + ' y te contesta una persona.', 'bot'); options(MENU);
  }
  function openPanel(startTour) {
    if (pop) { pop.remove(); pop = null; }
    if (panel) return; ev('Alba abierta');
    root.textContent = '';
    var card = document.getElementById('alba-card'), cbody = card && card.querySelector('.ac-body'); inl = !!cbody;
    panel = el('div', 'alba-p' + (inl ? ' inl' : '')); panel.setAttribute('role', 'dialog'); panel.setAttribute('aria-modal', 'false'); panel.setAttribute('aria-label', 'Chat con Alba, asistente virtual');
    var h = el('div', 'alba-h'); var im = el('img'); im.src = FOTO; im.alt = ''; im.width = 42; im.height = 42; h.appendChild(im);
    var w = el('div'); w.appendChild(el('b', '', 'Alba')); w.appendChild(el('small', '', 'Secretaria virtual de Monzai')); h.appendChild(w);
    var x = el('button', 'alba-x', '×'); x.type = 'button'; x.setAttribute('aria-label', 'Cerrar el chat'); x.addEventListener('click', closePanel); h.appendChild(x);
    msgs = el('div', 'alba-m'); msgs.setAttribute('aria-live', 'polite');
    var f = el('form', 'alba-f'); input = el('input'); input.type = 'text'; input.maxLength = 200; input.placeholder = 'Escribe tu duda, por ejemplo: ¿cuánto cuesta?'; input.setAttribute('aria-label', 'Escribe tu duda'); input.autocomplete = 'off';
    var s = el('button', '', 'Enviar'); s.type = 'submit'; f.appendChild(input); f.appendChild(s);
    f.addEventListener('submit', function (e) { e.preventDefault(); var v = input.value; input.value = ''; free(v); });
    var n = el('div', 'alba-n'); n.appendChild(document.createTextNode('Soy una asistente virtual con respuestas preparadas, no una persona. ')); var pa = el('a', '', 'Privacidad'); pa.href = '/privacidad.html'; n.appendChild(pa);
    panel.appendChild(h); panel.appendChild(msgs); panel.appendChild(f); panel.appendChild(n);
    if (inl) {
      cbody.classList.add('chat'); cbody.appendChild(panel);
      var cta = el('div', 'alba-cta'); cta.className = 'alba-cta ac-btns'; var pr = el('a', 'btn', 'Prueba 14 días gratis'); pr.href = APP; pr.addEventListener('click', function () { ev('Alba CTA'); }); cta.appendChild(pr); cbody.appendChild(cta);
      var vv = document.getElementById('alba-video'); if (vv && !vv.paused) { vv.pause(); vv.dispatchEvent(new Event('ended')); }
      try { card.scrollIntoView({ block: 'center', behavior: 'smooth' }); } catch (e) {}
    } else root.appendChild(panel);
    panel.addEventListener('keydown', function (e) { if (e.key === 'Escape') closePanel(); });
    if (!started) {
      started = true;
      bubble('¡Hola y bienvenido a Monzai! Soy Alba, la secretaria virtual, y estoy encantada de que estés aquí. Te ayudo con cualquier duda y con tu inscripción.', 'bot');
      bubble('¿Quieres que te ayude a conocer nuestra app?', 'bot');
      options(MENU);
    } 
    input.focus();
  }
  function closePanel() {
    if (!panel) return; panel.remove(); panel = null; started = false;
    var bv = document.getElementById('alba-video'); if (bv && bv.getAttribute('src') !== '/alba-saludo.mp4') { bv.pause(); bv.poster = '/img/alba-saludo-poster.jpg'; bv.src = '/alba-saludo.mp4'; bv.dispatchEvent(new Event('ended')); }
    if (inl) { var cb = document.querySelector('#alba-card .ac-body'); if (cb) { cb.classList.remove('chat'); var c = cb.querySelector('.alba-cta'); if (c) c.remove(); } inl = false; }
    launcher(); var l = root.querySelector('.alba-l'); if (l) l.focus();
  }

  /* Vídeo de bienvenida de Alba: empieza solo (sin sonido, porque los navegadores no dejan sonar solos); un aviso pequeño activa el sonido y reinicia el saludo. */
  function initVoice() {
    var card = document.getElementById('alba-card'); var v = card && card.querySelector('#alba-video'); if (!v) return;
    var btn = card.querySelector('.alba-play'); if (!btn) return;
    var sync = function () {
      var silent = !v.paused && !v.ended && v.muted;
      btn.hidden = !(v.paused || v.ended || silent);
      btn.textContent = v.ended ? '↺ Ver otra vez' : (silent ? '🔊 Activar sonido' : '▶ Ver a Alba');
      if (btn.hidden) btn.classList.remove('pulse');
    };
    var withSound = function () { v.muted = false; if (v.ended || v.muted === false) v.currentTime = 0; var p = v.play(); if (p && p.catch) p.catch(function () {}); sync(); };
    btn.addEventListener('click', function (e) { e.stopPropagation(); withSound(); ev('Alba video sonido'); });
    v.addEventListener('click', function () { if (v.muted || v.paused || v.ended) withSound(); else v.pause(); });
    ['play', 'pause', 'ended', 'volumechange'].forEach(function (n) { v.addEventListener(n, sync); });
    var rest = el('img', ''); rest.src = '/img/alba-reposo.jpg'; rest.alt = ''; rest.setAttribute('aria-hidden', 'true'); rest.style.cssText = 'position:absolute;inset:0;width:100%;height:100%;object-fit:cover;object-position:top;pointer-events:none;display:none';
    v.parentNode.insertBefore(rest, v.nextSibling);
    v.addEventListener('ended', function () { rest.style.display = 'block'; });
    v.addEventListener('play', function () { rest.style.display = 'none'; });
    v.addEventListener('error', function () { btn.hidden = true; });
    var first = function () { document.removeEventListener('pointerdown', first, true); document.removeEventListener('keydown', first, true); if (!v.ended && !v.paused && v.muted) { v.muted = false; v.currentTime = 0; sync(); } };
    var start = function () {
      v.muted = false; var p = v.play();
      var fallback = function () { v.muted = true; var q = v.play(); if (q && q.catch) q.catch(function () {}); btn.classList.add('pulse'); sync(); document.addEventListener('pointerdown', first, true); document.addEventListener('keydown', first, true); };
      if (p && p.then) p.then(function () { sync(); ev('Alba video auto'); }).catch(fallback); else fallback();
    };
    sync(); start();
  }
  launcher();
  initVoice();
  document.addEventListener('click', function (e) { if (e.target.closest && e.target.closest('[data-alba-open]')) { ev('Alba tarjeta'); openPanel(true); } });
  if (!document.getElementById('alba-card')) setTimeout(showPop, 6000);
})();
