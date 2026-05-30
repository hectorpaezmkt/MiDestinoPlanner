/* =========================================================
   MI DESTINO VIAJES — PLANNER DE CONTENIDOS
   Datos del calendario de JUNIO 2026
   -----------------------------------------------------------
   Este archivo es la fuente de verdad del planner.
   Podés editarlo directamente acá O usar la edición inline
   desde el navegador (que guarda en localStorage).
   Para volver a estos valores: botón "Restaurar defaults".
   ========================================================= */

const DATA_DEFAULT = {
  meta: {
    mes: "Junio",
    anio: 2026,
    diferenciales: [
      "Enfermería profesional en cada salida (servicio exclusivo)",
      "Coordinador permanente durante todo el paseo",
      "Modelo de proyecto educativo del viaje",
      "Micro a la puerta de la escuela",
      "Documentación CNRT y seguro al día"
    ]
  },

  pilares: [
    { id: "destinos",   nombre: "🎒 Destinos",         color: "#1D9E75", desc: "Mostrar lugares, despertar el deseo. Scroll-stopper visual.",                                  freqJunio: 4 },
    { id: "educativo",  nombre: "📚 Educativo",        color: "#185FA5", desc: "Curiosidades, historia, naturaleza. Compartible, útil para docentes.",                          freqJunio: 4 },
    { id: "confianza",  nombre: "👨‍👩‍👧 Confianza",     color: "#534AB7", desc: "Enfermería, coordinador, testimonios, detrás de escena. El pilar que cierra ventas.",        freqJunio: 5 },
    { id: "entrete",    nombre: "😂 Entretenimiento", color: "#993C1D", desc: "Humor cálido, situaciones de viaje. Amplifica el alcance orgánico.",                            freqJunio: 3 },
    { id: "oferta",     nombre: "💰 Oferta",           color: "#854F0B", desc: "Precios, fechas, CTAs directos. Incluye sub-pilar Jubilados (campaña activa).",                freqJunio: 5 },
    { id: "comunidad",  nombre: "🏆 Comunidad",        color: "#3B6D11", desc: "Fotos de grupos en viaje, reconocimientos. Prueba social pasiva.",                              freqJunio: 2 }
  ],

  // Cada post tiene id, fecha, día, formato, pilar, titulo (ángulo), hook, copy, objetivo, tipo (ads/orgánico), estado
  posts: [
    // ============ SEMANA 1 ============
    {
      id: "p1",
      fecha: "2026-06-01", dia: "Lun 1/6", semana: 1,
      formato: "Imagen gráfica",
      pilar: "destinos",
      titulo: "Tafí del Valle en invierno: escarcha, niebla y paisaje único",
      hook: "¿Sabías que en junio Tafí amanece con escarcha sobre los pastizales?",
      copy: "Cuando todos hablan de ir al norte en verano, los que más saben eligen Tafí del Valle en invierno. La niebla baja a las 7 de la mañana, el frío te pega seco y el paisaje queda detenido como una postal. A 2.000 metros de altura, en plena Ruta 307, es uno de los destinos preferidos por las escuelas tucumanas para el segundo semestre.\n\n¿Querés que tu grado conozca Tafí distinto? Comentá \"TAFI\" o escribinos al 381 647-1096. 🏔️",
      objetivo: "Despertar deseo",
      tipo: "organico",
      estado: "pendiente",
      notas: "Idea visual: foto de Tafí con bruma matinal + texto sobre la imagen. Podés usar archivo propio o stock con licencia. Mantener paleta naranja/teal."
    },
    {
      id: "p2",
      fecha: "2026-06-02", dia: "Mar 2/6", semana: 1,
      formato: "Carrusel (5 slides)",
      pilar: "educativo",
      titulo: "5 datos que tus alumnos van a aprender en Ruinas de Quilmes que el libro no enseña",
      hook: "Slide 1: ¿Sabías que un pueblo originario de Tucumán resistió 130 años a los conquistadores?",
      copy: "Las Ruinas de Quilmes no son solo piedras. Son la historia de uno de los pueblos que más resistió a la conquista en toda América. Acá te dejamos 5 datos que tus alumnos no van a olvidar después de visitarlas 👇\n\n👉 ¿Querés llevar tu grado? Comentá \"QUILMES\" y te armamos la propuesta. Incluye guía especializado en el sitio.",
      objetivo: "Valor docente / leads B2B",
      tipo: "organico",
      estado: "pendiente",
      slides: [
        { num: 1, texto: "El pueblo Quilme resistió 130 años a los españoles. Solo los Mapuches resistieron más tiempo en toda América." },
        { num: 2, texto: "Llegaron a ser 10.000 habitantes en sus alrededores y 3.000 en el área urbana. Una ciudad enorme para su tiempo (siglo XVII)." },
        { num: 3, texto: "Estaban a 1.850 metros de altura, en el cerro Alto del Rey. Tenían fortalezas de piedra (pucarás) que dominaban todo el valle." },
        { num: 4, texto: "En 1666, después de la derrota, fueron obligados a caminar 1.500 km hasta Buenos Aires. Solo 400 sobrevivieron. Esa ciudad de Quilmes (y la cerveza) llevan su nombre por ese destierro." },
        { num: 5, texto: "Las ruinas ocupan 100 hectáreas. Hay museo antropológico en la entrada. Está a 20 km de Amaicha del Valle, sobre la Ruta 40." }
      ],
      notas: "Diseño sugerido: cada slide con foto de las ruinas + texto blanco sobre fondo naranja oscuro. Slide 6 cierre: 'Mi Destino Viajes — paseos educativos con guía especializado.'"
    },
    {
      id: "p3",
      fecha: "2026-06-03", dia: "Mié 3/6", semana: 1,
      formato: "REEL",
      pilar: "entrete",
      titulo: "POV: les confirmaste a tus alumnos que el paseo está confirmado",
      hook: "POV: hoy les dijiste a tus alumnos que el paseo está confirmado 🤩",
      copy: "Esa cara cuando saben que se viene el paseo no tiene precio. Si tu grado todavía está esperando esa noticia, mandanos un WhatsApp y arrancamos a armarlo. 📲 381 647-1096\n\n#tucuman #paseoescolar #docentes #viajedeegresados",
      objetivo: "Viralidad / alcance orgánico",
      tipo: "organico",
      estado: "pendiente",
      reel: {
        duracion: "25-35 segundos",
        broll: [
          "Caras felices de alumnos (de archivos propios con autorización o stock genérico)",
          "Aula con docente hablando (sin foco en cara)",
          "Manos aplaudiendo, abrazos grupales",
          "Tomas de fondo: pizarra, mochilas, micros llegando a la escuela",
          "Cierre: logo Mi Destino sobre fondo naranja"
        ],
        vozEnOff: "Hay un momento específico en el año escolar que ningún docente olvida. (pausa) Es ese momento donde entrás al aula, mirás a los chicos, y les decís: \"El paseo está confirmado.\" (pausa, música sube) Lo que viene después no se explica. Se vive. (pausa) En Mi Destino Viajes lo sabemos. Por eso preparamos cada paseo escolar como si fuera el de tu propio hijo. (cierre) Mi Destino. Tu paseo, sin sorpresas.",
        textoPantalla: [
          "0:00–0:03 — \"POV: hoy les confirmaste el paseo\" (texto grande)",
          "0:10–0:15 — \"Esa cara no se olvida 🥹\"",
          "0:20–0:25 — \"Mi Destino Viajes\"",
          "0:25–0:35 — \"📲 381 647-1096\""
        ],
        musica: "Música emotiva tipo \"feel good\" — sin letra. Buscar en biblioteca de Instagram: \"warm pop\", \"emotional inspiring\". Recomendado: género indie folk instrumental.",
        notasProduccion: "Si tienen archivo propio de paseos anteriores con autorización de imagen de los padres, USAR ESO. Si no, usar tomas genéricas de stock (Pexels, Unsplash video) que muestren caras tapadas o desde atrás. Evitar mostrar caras de menores identificables sin autorización firmada."
      }
    },
    {
      id: "p4",
      fecha: "2026-06-04", dia: "Jue 4/6", semana: 1,
      formato: "Imagen gráfica",
      pilar: "oferta",
      titulo: "Termas de Río Hondo para jubilados — junio, precio congelado",
      hook: "Termas de Río Hondo · 2 días/1 noche · $149.000",
      copy: "¿Te vas a quedar en casa este invierno? Termas de Río Hondo te espera con sus aguas a 35°C, hotel cómodo y todo incluido.\n\n✅ Micro desde Tucumán y regreso\n✅ Hotel con pileta termal\n✅ Desayuno y cena\n✅ Coordinador permanente\n✅ Enfermería en el viaje\n\nSalidas los viernes de junio. Comentá \"TERMAS\" o escribinos al 381 349-4438. 🌡️",
      objetivo: "Leads jubilados",
      tipo: "ads",
      estado: "pendiente",
      notas: "Diseño: fondo cálido (naranja/dorado), foto de termas o spa, precio grande, lista de inclusiones con tildes verdes. Mantener tipografía legible para adultos mayores."
    },
    {
      id: "p5",
      fecha: "2026-06-05", dia: "Vie 5/6", semana: 1,
      formato: "REEL",
      pilar: "confianza",
      titulo: "Lo que hace distinto a Mi Destino: enfermería profesional en cada salida",
      hook: "Hay algo que ninguna otra agencia de viajes ofrece en Tucumán. 👇",
      copy: "Llevar 40 chicos a 200 km de Tucumán es una responsabilidad enorme. Por eso desde que existimos llevamos un enfermero o enfermera profesional en cada salida con pernocte. Cualquier dolor de panza, golpe, alergia o emergencia se atiende en el lugar, sin esperar.\n\nNo es un extra. Está siempre. Es lo que nos hace distintos. 🩺\n\n📲 381 647-1096",
      objetivo: "Diferenciación / confianza",
      tipo: "ads",
      estado: "pendiente",
      reel: {
        duracion: "30-40 segundos",
        broll: [
          "Tomas del botiquín profesional siendo preparado",
          "Enfermero/a con uniforme cargando el equipo al micro (puede ser de archivo si tienen)",
          "Vista del micro saliendo de la escuela",
          "Tomas del grupo en destino (con autorización o caras no identificables)",
          "Cierre: equipo de Mi Destino sonriendo, logo"
        ],
        vozEnOff: "Llevar a tus alumnos de viaje es una responsabilidad enorme. (pausa) Cualquier cosa puede pasar: un dolor de panza, una alergia, un golpe en la rodilla. (pausa) Por eso, desde que existimos, en cada salida con pernocte va un enfermero o enfermera profesional. (pausa) No es un extra. Está siempre. Es lo que nos hace distintos. (cierre) Mi Destino Viajes. Tu paseo, sin sorpresas.",
        textoPantalla: [
          "0:00–0:03 — \"Lo que ninguna otra agencia ofrece 👇\"",
          "0:10–0:15 — \"Enfermería profesional en CADA salida con pernocte\"",
          "0:20–0:25 — \"Atención inmediata. Sin esperar.\"",
          "0:30–0:38 — \"Mi Destino Viajes · 381 647-1096\""
        ],
        musica: "Música institucional cálida pero seria. Tono \"care\", no épico. Sin letra.",
        notasProduccion: "Pueden filmar al enfermero/a real del equipo en formato documental sin que hable a cámara. Si no quieren mostrar a la persona, basta con tomas del botiquín, el equipo médico, manos preparando insumos. Lo importante es que la voz en off transmita la confianza."
      }
    },

    // ============ SEMANA 2 ============
    {
      id: "p6",
      fecha: "2026-06-08", dia: "Lun 8/6", semana: 2,
      formato: "Imagen/Foto",
      pilar: "comunidad",
      titulo: "Foto de grupo en un viaje anterior (con autorización de imagen)",
      hook: "Acá están 🙌 — [Nombre del grado o escuela, con permiso]",
      copy: "Gracias a [Nombre del colegio] y a [Nombre del docente o directora] por confiar en nosotros para el paseo de [destino]. Esta foto vale más que cualquier publicidad. 💛\n\n#midestinoviajes #paseoescolar #tucuman",
      objetivo: "Social proof",
      tipo: "organico",
      estado: "pendiente",
      notas: "Importante: SOLO usar foto si hay autorización firmada de imagen de los menores y/o de la institución. Si no, usar foto del grupo de espaldas o desde lejos."
    },
    {
      id: "p7",
      fecha: "2026-06-09", dia: "Mar 9/6", semana: 2,
      formato: "REEL",
      pilar: "destinos",
      titulo: "48 horas en San Pedro de Colalao con tu grado",
      hook: "Si todavía no llevaste a tu grado acá, te estás perdiendo algo grande 👇",
      copy: "San Pedro de Colalao es uno de esos destinos que los chicos no se olvidan. Río Santa María, reserva natural, primer pernocte fuera de casa y mucha naturaleza. Todo en 2 días, a pocas horas de Tucumán.\n\n$149.000 por alumno — incluye traslado, alojamiento, guía, coordinador y enfermería. 📩 381 647-1096 o comentá \"COLALAO\".",
      objetivo: "Captación colegios",
      tipo: "organico",
      estado: "pendiente",
      reel: {
        duracion: "45-60 segundos",
        broll: [
          "Tomas aéreas o de paisaje del Río Santa María",
          "Vista de la reserva natural y cerros",
          "Imágenes del zoológico de San Pedro (animales autóctonos)",
          "Foto/video del alojamiento usado habitualmente",
          "Tomas de fogón nocturno (puede ser stock)",
          "Cierre: logo + datos de contacto"
        ],
        vozEnOff: "Día 1. Nueve de la mañana. El micro sale de la escuela. (pausa) Dos horas después, San Pedro de Colalao. El río Santa María corre fresco y los chicos ya bajaron a tocarlo. (pausa) A la tarde, reserva natural. Animales autóctonos, caminatas suaves, primer contacto con la fauna del norte. (pausa) A la noche, fogón. Lo más esperado del viaje. (cambio) Día 2. Caminata por los cerros al amanecer. Avistamiento de aves. (pausa) Al mediodía, almuerzo en grupo. (pausa) A la tarde, vuelven al micro. Y vuelven distintos. (cierre) San Pedro de Colalao. Dos días que quedan para siempre. Mi Destino Viajes.",
        textoPantalla: [
          "0:00–0:02 — \"48 horas en San Pedro de Colalao\"",
          "0:04 — \"Día 1\" + \"09:00 hs\"",
          "0:08 — \"12:00 hs — Río Santa María\"",
          "0:15 — \"15:00 hs — Reserva Natural\"",
          "0:22 — \"21:00 hs — Fogón nocturno\"",
          "0:30 — \"Día 2\" + \"08:00 hs\"",
          "0:38 — \"13:00 hs — Regreso\"",
          "0:50 — \"$149.000 por alumno · Todo incluido\"",
          "0:55 — \"📲 381 647-1096\""
        ],
        musica: "Música tranquila, ambient o folk acústico. Tono \"discovery\" sin ser épica. Sin letra para no chocar con la voz en off.",
        notasProduccion: "Si tienen tomas propias del destino, mejor. Si no, complementar con stock de Pexels/Unsplash del paisaje del NOA argentino. La voz en off es la columna vertebral; el B-roll acompaña el ritmo."
      }
    },
    {
      id: "p8",
      fecha: "2026-06-10", dia: "Mié 10/6", semana: 2,
      formato: "Carrusel (6 slides)",
      pilar: "educativo",
      titulo: "Observatorio de Ampimpa: astronomía en vivo para tus alumnos",
      hook: "Slide 1: ¿Sabías que hay un telescopio a 90 km de Tucumán que abre sus puertas a las escuelas?",
      copy: "Ampimpa es uno de los pocos lugares del país donde alumnos de primaria y secundaria pueden ver planetas, llamaradas solares y constelaciones en vivo, con astrónomos guiando la experiencia. Forma parte del programa pedagógico que armamos para los viajes a Valles Calchaquíes.\n\n¿Querés que tu grado lo viva? Comentá \"AMPIMPA\" o escribinos. 🔭",
      objetivo: "Diferenciación / destino",
      tipo: "organico",
      estado: "pendiente",
      slides: [
        { num: 1, texto: "El Observatorio de Ampimpa está a 90 km de San Miguel de Tucumán, en el camino a los Valles Calchaquíes." },
        { num: 2, texto: "Tiene un cronógrafo solar único en la región: permite ver las llamaradas del sol en directo, sin riesgo." },
        { num: 3, texto: "De noche, telescopios para observar Júpiter, Saturno y las constelaciones del hemisferio sur." },
        { num: 4, texto: "Recibe campamentos científicos formales: los alumnos duermen ahí y se levantan al amanecer para la observación." },
        { num: 5, texto: "Conecta dos cosas que se enseñan por separado en la escuela: la astronomía moderna y la cosmovisión de los pueblos originarios del valle." },
        { num: 6, texto: "Forma parte de nuestro paseo a Valles Calchaquíes (2-3 días). Mi Destino Viajes." }
      ],
      notas: "Diseño: cada slide con fondo oscuro (cielo nocturno) + texto blanco/teal. Usar fotos del observatorio o tomas del cielo nocturno del NOA."
    },
    {
      id: "p9",
      fecha: "2026-06-11", dia: "Jue 11/6", semana: 2,
      formato: "Imagen gráfica",
      pilar: "oferta",
      titulo: "Grilla de precios viajes escolares — segundo semestre",
      hook: "Agosto ya está acá nomás. Estos son los precios para reservar y congelar el valor 👇",
      copy: "Reservás con seña 1 mes antes del paseo y el precio queda congelado. Estos son los valores actuales:\n\n📍 Tafí del Valle (día completo) — $70.000\n📍 Amaicha + Ruinas de Quilmes — $95.000\n📍 Tafí 2 días/1 noche — $170.000\n📍 San Pedro de Colalao 2 días/1 noche — $149.000\n📍 Salta y Jujuy 3 días/2 noches — $349.000\n\nIncluye traslado, alojamiento (en pernoctes), guía, coordinador y enfermería profesional.\n\n📲 381 647-1096",
      objetivo: "Captación colegios",
      tipo: "ads",
      estado: "pendiente",
      notas: "Diseño: tipo flyer ordenado, paleta naranja/teal, precios bien grandes y legibles. Pie con CTA y datos de contacto."
    },
    {
      id: "p10",
      fecha: "2026-06-12", dia: "Vie 12/6", semana: 2,
      formato: "REEL",
      pilar: "confianza",
      titulo: "El detrás de escena: cómo preparamos un paseo escolar",
      hook: "Esto es lo que hacemos los 30 días antes de un paseo escolar 👇",
      copy: "Antes de que tus alumnos suban al micro, hay un trabajo silencioso que nadie ve. Auditoría del micro, control de la enfermería, repaso del itinerario, contacto con cada lugar a visitar, charla con el coordinador asignado. Nada queda librado al azar.\n\nPor eso cuando el día llega, vos solo tenés que disfrutar con tu grado. 🚌\n\n📲 381 647-1096",
      objetivo: "Confianza / B2B docentes",
      tipo: "ads",
      estado: "pendiente",
      reel: {
        duracion: "40-50 segundos",
        broll: [
          "Tomas de oficina: planillas, calendario, computadora",
          "Llamada telefónica (mano y teléfono)",
          "Auditoría del micro: ruedas, motor, asientos, cinturones",
          "Preparación del botiquín de enfermería",
          "Mapa del itinerario con marcas",
          "Coordinador hablando con un grupo (de archivo)",
          "Cierre: micro saliendo de la escuela al amanecer"
        ],
        vozEnOff: "Treinta días antes de tu paseo, empezamos. (pausa) Llamamos al destino, confirmamos cada parada del itinerario. (pausa) Auditamos el micro: ruedas, motor, papeles, seguro. (pausa) Preparamos el botiquín del enfermero o enfermera que va a viajar con ustedes. (pausa) Repasamos cada minuto del recorrido con el coordinador. (pausa) Cuando el día llega, vos solo tenés que disfrutar con tus alumnos. Todo lo demás, lo tenemos cubierto. (cierre) Mi Destino Viajes. Tu paseo, sin sorpresas.",
        textoPantalla: [
          "0:00–0:03 — \"30 días antes del paseo, empezamos\"",
          "0:08 — \"Llamamos al destino\"",
          "0:15 — \"Auditamos el micro\"",
          "0:22 — \"Preparamos enfermería\"",
          "0:30 — \"Repasamos cada minuto\"",
          "0:38 — \"Y el día del paseo, vos solo disfrutás\"",
          "0:45 — \"Mi Destino Viajes · 381 647-1096\""
        ],
        musica: "Música tipo \"working montage\" suave, ritmo medio. Tono profesional pero cálido. Sin letra.",
        notasProduccion: "Este es uno de los reels más fuertes para campaña paga. Buscar autenticidad: filmar en la oficina real, con planillas reales, equipo real. No usar stock de oficina genérico. El detrás de escena REAL es lo que vende."
      }
    },

    // ============ SEMANA 3 ============
    {
      id: "p11",
      fecha: "2026-06-15", dia: "Lun 15/6", semana: 3,
      formato: "Imagen gráfica",
      pilar: "entrete",
      titulo: "Los 4 tipos de padres en la asamblea del viaje escolar",
      hook: "¿A cuál de estos te parecés? 😅",
      copy: "Tipo 1: El que llega 10 minutos antes y ya tiene anotadas todas las preguntas. 📝\nTipo 2: El que pregunta todo lo que ya respondiste. 🤷\nTipo 3: El que pide pagar la cuota en 12 cuotas sin interés. 💳\nTipo 4: El que manda la abuela a la asamblea. 👵\n\n¿Cuál sos? Etiquetá al otro padre/madre del curso en los comentarios 👇\n\n#midestinoviajes #padresdeescuela #tucuman",
      objetivo: "Viralidad / comunidad padres",
      tipo: "organico",
      estado: "pendiente",
      notas: "Diseño tipo meme/ilustración con 4 caricaturas o íconos. Mantener tono cariñoso, no burlón. Idealmente formato cuadrado 1080x1080."
    },
    {
      id: "p12",
      fecha: "2026-06-16", dia: "Mar 16/6", semana: 3,
      formato: "Carrusel (5 slides)",
      pilar: "destinos",
      titulo: "Amaicha del Valle + Ruinas de Quilmes: el combo perfecto para secundaria",
      hook: "Dos mundos en un solo viaje: el más árido y el más ancestral del norte argentino.",
      copy: "Amaicha del Valle tiene 360 días de sol al año. Las Ruinas de Quilmes guardan la historia del pueblo originario que más resistió a la conquista en todo el norte. Juntos, son el viaje más completo que tu grado puede hacer en 1 o 2 días.\n\n📍 $95.000 por alumno (día completo) o $185.000 (2 días/1 noche en Tafí).\n📲 381 647-1096",
      objetivo: "Despertar deseo / leads",
      tipo: "ads",
      estado: "pendiente",
      slides: [
        { num: 1, texto: "Amaicha del Valle: 360 días de sol al año. Pueblo que conserva su cosmovisión calchaquí." },
        { num: 2, texto: "Ruinas de Quilmes: 100 hectáreas de historia. El pueblo que resistió 130 años a los españoles." },
        { num: 3, texto: "Geografía: Valle árido, cardones gigantes, cerros del cordón Calchaquí. Una clase de geografía a cielo abierto." },
        { num: 4, texto: "Historia: Pueblos originarios, conquista, destierro. Una clase de historia que ninguna escuela puede igualar." },
        { num: 5, texto: "Dos días, dos mundos, un viaje. Mi Destino Viajes — $95.000 día completo · $185.000 pernocte. 📲 381 647-1096" }
      ],
      notas: "Diseño: tomas del paisaje árido (cardones, montañas), colores cálidos del valle. Slide 5 con el CTA grande."
    },
    {
      id: "p13",
      fecha: "2026-06-17", dia: "Mié 17/6", semana: 3,
      formato: "REEL",
      pilar: "oferta",
      titulo: "Jubilados: junio en Termas de Río Hondo por $149.000",
      hook: "$149.000 · 2 días · Termas de Río Hondo. Esto es lo que incluye 👇",
      copy: "Si este invierno te merecés un descanso, Termas de Río Hondo te espera. Aguas a 35°C, hotel cómodo, comidas, micro desde Tucumán y coordinador permanente. Salidas los viernes de junio.\n\nSin letras chicas. Sin sorpresas. Comentá \"TERMAS\" o escribinos al 381 349-4438. 🌡️",
      objetivo: "Ventas jubilados",
      tipo: "ads",
      estado: "pendiente",
      reel: {
        duracion: "30-40 segundos",
        broll: [
          "Tomas de las piletas termales (con vapor, ambiente invernal)",
          "Vista del hotel utilizado habitualmente",
          "Plano de un desayuno servido",
          "Coordinador acompañando al grupo (de archivo)",
          "Toma del micro llegando a Termas",
          "Cierre: logo + datos de contacto"
        ],
        vozEnOff: "Termas de Río Hondo. Dos días. Una noche. Ciento cuarenta y nueve mil pesos por persona. (pausa) Esto es lo que incluye. (pausa) Micro desde Tucumán y regreso. Hotel con acceso a pileta termal. Desayuno y cena. Coordinador permanente. Enfermería en el viaje. Seguro incluido. (pausa) Sin letras chicas. Sin sorpresas. (pausa) Salidas los viernes de junio. Lugares limitados. (cierre) Mi Destino Viajes. Tres ocho uno tres cuatro nueve cuatro cuatro tres ocho.",
        textoPantalla: [
          "0:00–0:03 — \"$149.000 · 2 días · Termas\"",
          "0:08 — \"✅ Micro ida y vuelta\"",
          "0:12 — \"✅ Hotel + pileta termal\"",
          "0:16 — \"✅ Desayuno y cena\"",
          "0:20 — \"✅ Coordinador + enfermería\"",
          "0:25 — \"Salidas viernes de junio\"",
          "0:30 — \"📲 381 349-4438\""
        ],
        musica: "Música cálida, tipo \"comfort\". Tono que comunique descanso, tranquilidad. Sin letra.",
        notasProduccion: "Este reel va A CAMPAÑA PAGA con audiencia 55-70 años. Recomendado: testear las 3 variantes de copy (A/B/C) en el ads manager. Variante A: precio al frente. Variante B: comunidad/descanso. Variante C: urgencia."
      },
      variantes: [
        { letra: "A", titulo: "Precio al frente", copy: "$149.000 por persona. 2 días, 1 noche, pileta termal, micro desde Tucumán, hotel, desayuno y cena. Sin letras chicas. Las salidas de junio salen los viernes. Quedan pocos lugares. Comentá \"TERMAS\" y te reservamos el tuyo. 🌡️" },
        { letra: "B", titulo: "Descanso/comunidad", copy: "Este invierno, que el frío no te gane. Las aguas termales de Río Hondo curan el cuerpo y el alma, y este junio las llevamos desde Tucumán con todo incluido. Micro + hotel + pileta + comidas = $149.000. Salidas los viernes de junio. 📲 381 349-4438" },
        { letra: "C", titulo: "Urgencia", copy: "Quedan pocos lugares para junio en Termas de Río Hondo. Si lo estabas pensando, es ahora. 2 días completos desde $149.000 — micro, hotel, pileta y comidas incluidas. Comentá \"TERMAS\" o escribinos por WhatsApp 👇" }
      ]
    },
    {
      id: "p14",
      fecha: "2026-06-18", dia: "Jue 18/6", semana: 3,
      formato: "Imagen gráfica",
      pilar: "educativo",
      titulo: "Dato curioso: la Casa Histórica de Tucumán fue demolida y reconstruida",
      hook: "¿Sabías que el lugar exacto donde se firmó la Independencia fue demolido y reconstruido años después?",
      copy: "La Casa Histórica que visitamos hoy no es exactamente la misma de 1816. En 1903 se demolió por su mal estado, y solo se conservó la famosa Sala de la Jura. El resto se reconstruyó respetando los planos originales.\n\nEs uno de los datos que más sorprende a los chicos en nuestro Circuito Histórico de Tucumán. Y siempre se quedan con la pregunta: ¿qué es lo que vale más en un edificio histórico, las paredes o lo que pasó adentro?\n\n📲 381 647-1096",
      objetivo: "Educación / alcance orgánico",
      tipo: "organico",
      estado: "pendiente",
      notas: "Diseño: imagen de la Casa Histórica con texto sobre ella. Tipo \"fact card\". Puede ser una serie si funciona — abre la posibilidad de \"Datos curiosos de Tucumán\" como sub-serie."
    },
    {
      id: "p15",
      fecha: "2026-06-19", dia: "Vie 19/6", semana: 3,
      formato: "REEL",
      pilar: "confianza",
      titulo: "Testimonio de docente / directora post-paseo (entrevista grabada)",
      hook: "\"No sé cómo lo hacían antes sin esta agencia\" — [Nombre de la docente]",
      copy: "Esto lo dijo [Nombre], docente de [Colegio], después del paseo a [destino]. Y lo grabamos exactamente como salió.\n\nNuestro trabajo se mide por lo que dicen las escuelas que ya viajaron con nosotros. No por lo que decimos nosotros. 💛\n\n📲 381 647-1096",
      objetivo: "Prueba social / leads",
      tipo: "ads",
      estado: "pendiente",
      reel: {
        duracion: "30-50 segundos",
        broll: [
          "Plano principal: docente entrevistada hablando a cámara (la única toma con persona reconocible, con autorización)",
          "B-roll cortado encima: tomas del paseo en cuestión",
          "Cierre: logo + datos"
        ],
        vozEnOff: "No hay voz en off — es testimonio directo. Pero el equipo debe preparar las preguntas guía para la entrevista.",
        textoPantalla: [
          "0:00–0:03 — \"Testimonio real\"",
          "0:05 — Nombre + cargo de la entrevistada",
          "Mid: subtítulos con frases destacadas",
          "Cierre — \"Mi Destino Viajes · 381 647-1096\""
        ],
        musica: "Música muy baja al fondo, casi imperceptible. Lo importante es que se escuche bien la voz.",
        notasProduccion: "Preguntas guía para la entrevista (preparar antes):\n1. ¿Por qué eligieron Mi Destino para el paseo de este año?\n2. ¿Qué fue lo que más te sorprendió del viaje?\n3. ¿Qué les dirías a otros docentes que están pensando en organizar un paseo y todavía no se animan?\n4. ¿Qué notaste vos del servicio de enfermería y el coordinador?\n5. ¿Volverías a contratarnos?\n\nFilmar en buen ambiente (luz natural, no contraluz), con micrófono externo si es posible. Editar luego para que dure 30-50 seg max.\n\nIMPORTANTE: tener autorización firmada por la docente y, si el colegio aparece en pantalla, también del colegio."
      }
    },

    // ============ SEMANA 4 ============
    {
      id: "p16",
      fecha: "2026-06-22", dia: "Lun 22/6", semana: 4,
      formato: "Imagen gráfica",
      pilar: "comunidad",
      titulo: "Dato del mes: [N] colegios ya reservaron su paseo para el segundo semestre",
      hook: "Ya van [N] escuelas tucumanas con su paseo confirmado para julio/agosto. ¿La tuya cuándo? 👀",
      copy: "Cada semana se nos llenan más reservas para el segundo semestre. Las primeras escuelas que reservaron en abril/mayo ya tienen el precio congelado. Las que esperen hasta julio probablemente paguen más.\n\nSi tenés pensado el paseo de tu grado, escribinos antes de fin de mes. 📲 381 647-1096",
      objetivo: "Urgencia / comunidad",
      tipo: "organico",
      estado: "pendiente",
      notas: "Actualizar el número real antes de publicar. Diseño: tipográfico, número grande en color naranja sobre fondo claro. Estilo dashboard/reporte."
    },
    {
      id: "p17",
      fecha: "2026-06-23", dia: "Mar 23/6", semana: 4,
      formato: "REEL",
      pilar: "entrete",
      titulo: "5 cosas que SIEMPRE pasan en un viaje escolar a Tafí del Valle",
      hook: "Si tu grado fue a Tafí, sabés que estas 5 cosas no fallan 😅",
      copy: "1️⃣ Alguien se olvida la campera (siempre).\n2️⃣ Hay un alumno que ya \"se siente mal\" antes de salir.\n3️⃣ A media ruta, alguien pregunta \"¿cuánto falta?\".\n4️⃣ Cuando ven el Indio, todos sacan el celular al mismo tiempo.\n5️⃣ A la vuelta, todos están dormidos antes de los 30 minutos.\n\n¿Te pasó? Comentá si reconocés alguna 👇\n\n#tafidelvalle #paseoescolar #docentes",
      objetivo: "Viralidad / alcance",
      tipo: "organico",
      estado: "pendiente",
      reel: {
        duracion: "30-40 segundos",
        broll: [
          "Tomas de Tafí del Valle: ruta, El Indio, paisajes",
          "Plano de mochilas, camperas en una percha",
          "Vista de chicos en micro (de espaldas o sin rostros identificables)",
          "Toma de El Indio (monumento) con varios celulares apuntando",
          "Cierre: logo Mi Destino"
        ],
        vozEnOff: "Cinco cosas que SIEMPRE pasan en un viaje escolar a Tafí del Valle. (pausa) Una. (pausa) Siempre hay alguien que se olvida la campera. SIEMPRE. (pausa) Dos. Hay un alumno que ya se siente mal antes de subir al micro. (pausa) Tres. A media ruta, alguien pregunta cuánto falta. (pausa) Cuatro. Cuando llegan al monumento del Indio, los 40 sacan el celular AL MISMO TIEMPO. (pausa) Y cinco. A la vuelta, antes de los 30 minutos, están todos dormidos. (cierre) ¿Te pasó? Mi Destino Viajes.",
        textoPantalla: [
          "0:00–0:03 — \"5 cosas que SIEMPRE pasan en Tafí\"",
          "0:05 — \"1. La campera olvidada 🧥\"",
          "0:10 — \"2. El que se siente mal antes de salir 🤢\"",
          "0:15 — \"3. '¿Cuánto falta?' 🚌\"",
          "0:22 — \"4. Cuando ven al Indio 📸\"",
          "0:30 — \"5. Dormidos a los 30 min 😴\"",
          "0:35 — \"Mi Destino Viajes\""
        ],
        musica: "Música upbeat tipo \"comedy montage\". Ritmo rápido. Sin letra.",
        notasProduccion: "El humor está en el reconocimiento. Cualquier docente que llevó un grado a Tafí se va a ver reflejado. La clave es el ritmo: cortes rápidos, voz en off seca y cariñosa. Si tienen archivo propio de paseos (con tomas no identificables de menores), úsenlo. Si no, stock genérico del NOA."
      }
    },
    {
      id: "p18",
      fecha: "2026-06-24", dia: "Mié 24/6", semana: 4,
      formato: "Carrusel (5 slides)",
      pilar: "educativo",
      titulo: "Por qué una salida educativa enseña más que 10 clases en el aula",
      hook: "Slide 1: la memoria episódica retiene 7 veces más que la memoria declarativa. Dicho de otra forma: un viaje vale por 10 clases.",
      copy: "No lo decimos nosotros, lo dice la neurociencia educativa. Cuando un alumno toca una piedra que tiene 800 años, recorre una ruta que cruzó San Martín o ve un planeta por primera vez con sus propios ojos, ese aprendizaje se guarda distinto.\n\nPor eso los paseos escolares no son un \"premio\", son una herramienta pedagógica. 📚\n\n📲 381 647-1096",
      objetivo: "Valor pedagógico B2B",
      tipo: "organico",
      estado: "pendiente",
      slides: [
        { num: 1, texto: "La memoria episódica (lo que vivís) retiene hasta 7 veces más información que la memoria declarativa (lo que leés en un libro)." },
        { num: 2, texto: "Cuando un alumno TOCA una piedra de las Ruinas de Quilmes, no solo aprende la fecha. Aprende la sensación, el sonido, el contexto." },
        { num: 3, texto: "Las emociones son el pegamento de la memoria. Un viaje genera emociones. Una clase, rara vez." },
        { num: 4, texto: "El cerebro adolescente está cableado para aprender en grupo. Por eso los paseos consolidan conocimiento mucho mejor que el aula tradicional." },
        { num: 5, texto: "Por eso en Mi Destino preparamos los viajes con criterio pedagógico. No vendemos turismo. Diseñamos experiencias de aprendizaje. 📲 381 647-1096" }
      ],
      notas: "Diseño limpio, casi tipo paper académico pero accesible. Cada slide con un dato grande + breve explicación. Tipografía seria para los datos, cálida para la conclusión."
    },
    {
      id: "p19",
      fecha: "2026-06-25", dia: "Jue 25/6", semana: 4,
      formato: "Imagen gráfica",
      pilar: "destinos",
      titulo: "Buenos Aires + Mar del Plata: el viaje que les cambia la perspectiva",
      hook: "El Congreso, la Casa Rosada y después el mar. El viaje que ningún alumno olvida.",
      copy: "Para muchos chicos del norte argentino, este es el primer contacto con la Capital y con el océano. Siete días entre la ciudad y la costa. Visitas al Congreso, la Casa Rosada, museos, y después tres días en Mar del Plata o Chapadmalal.\n\nEl viaje de egresados de séptimo grado o quinto año que les cambia la perspectiva para siempre. Desde $500.000 por alumno.\n\n📲 381 647-1096",
      objetivo: "Captación temprana egresados",
      tipo: "organico",
      estado: "pendiente",
      notas: "Diseño: split image — mitad Buenos Aires (Congreso/obelisco), mitad mar. Tipografía editorial elegante."
    },
    {
      id: "p20",
      fecha: "2026-06-26", dia: "Vie 26/6", semana: 4,
      formato: "REEL",
      pilar: "oferta",
      titulo: "Si tenés paseo en agosto, este es el momento de reservar",
      hook: "Agosto está a 5 semanas. Los micros para paseos escolares se llenan 4 semanas antes. Esto es lo que tenés que hacer hoy 👇",
      copy: "Cada año pasa lo mismo: las escuelas que reservan en junio tienen el paseo asegurado y el precio congelado. Las que esperan a julio se quedan sin micro o pagan más.\n\nSi tu grado tiene paseo en agosto, escribinos esta semana. En 24 horas tenés la propuesta completa.\n\n📲 381 647-1096",
      objetivo: "Urgencia / cierre B2B",
      tipo: "ads",
      estado: "pendiente",
      reel: {
        duracion: "30-40 segundos",
        broll: [
          "Calendario marcado con días tachándose",
          "Tomas de micros saliendo, llegando, lleno",
          "Plano de mapa con destinos",
          "Vista de oficina trabajando rápido",
          "Cierre: logo + CTA"
        ],
        vozEnOff: "Agosto está a cinco semanas. (pausa) Si tu grado tiene paseo en agosto y todavía no reservó, esto te va a interesar. (pausa) Cada año pasa lo mismo. Las escuelas que reservan en junio tienen el paseo asegurado. Las que esperan a julio se quedan sin micro o pagan más. (pausa) En 24 horas te armamos la propuesta completa. Traslado, destino, alojamiento si corresponde, coordinador y enfermería. Todo en un solo presupuesto. (cierre) Mi Destino Viajes. Escribinos al 381 647-1096.",
        textoPantalla: [
          "0:00–0:03 — \"Agosto está a 5 semanas\"",
          "0:08 — \"Los micros se llenan 4 semanas antes\"",
          "0:15 — \"En 24hs tenés tu propuesta lista\"",
          "0:22 — \"Traslado + Alojamiento + Coordinador + Enfermería\"",
          "0:30 — \"📲 381 647-1096\""
        ],
        musica: "Música con sensación de urgencia pero no agresiva. Tic-tac sutil al fondo si queda bien.",
        notasProduccion: "Este es el reel de cierre del mes. Va A CAMPAÑA PAGA con segmentación: retargeting de personas que interactuaron con contenidos previos."
      }
    },

    // ============ SEMANA 5 ============
    {
      id: "p21",
      fecha: "2026-06-29", dia: "Lun 29/6", semana: 5,
      formato: "Carrusel (5 slides)",
      pilar: "confianza",
      titulo: "Cómo organizamos tu paseo en 5 pasos",
      hook: "Slide 1: Pensás que organizar un paseo escolar es un lío. Te mostramos cómo lo hacemos nosotros 👇",
      copy: "Cinco pasos. Eso es todo. Desde que nos escribís hasta que el micro llega a la puerta de la escuela.\n\n¿Querés arrancar? 📲 381 647-1096",
      objetivo: "Captación y fidelización",
      tipo: "ads",
      estado: "pendiente",
      slides: [
        { num: 1, texto: "Paso 1 — Nos escribís por WhatsApp con el grado, la cantidad aprox. de alumnos y el destino que te interesa." },
        { num: 2, texto: "Paso 2 — En menos de 24 horas te mandamos el presupuesto detallado: traslado, alojamiento, guía, coordinador, enfermería, horarios. Precio final." },
        { num: 3, texto: "Paso 3 — Si te sirve, reservás con seña 1 mes antes. Eso congela el precio y bloquea el micro y el destino." },
        { num: 4, texto: "Paso 4 — Te entregamos un modelo de proyecto del viaje para que adjuntes a tu planificación. Los demás trámites los maneja la escuela/dirección como siempre." },
        { num: 5, texto: "Paso 5 — El día del paseo, el micro llega a la puerta de tu escuela. Vos solo tenés que disfrutar con tus alumnos. Mi Destino Viajes." }
      ],
      notas: "Diseño: cada slide con un número grande tipo \"1\" en círculo naranja + texto al lado. Slide 6 final con CTA. Mantener mucho aire blanco."
    },
    {
      id: "p22",
      fecha: "2026-06-30", dia: "Mar 30/6", semana: 5,
      formato: "Imagen gráfica",
      pilar: "oferta",
      titulo: "Anticipo Día del Niño — agosto está cerca",
      hook: "El Día del Niño es el 16 de agosto. Esto es lo que estamos preparando 🎈",
      copy: "Falta poco más de un mes para el Día del Niño y ya estamos armando los paseos especiales para colegios, clubes y grupos familiares. Salidas de día completo, propuesta lúdica y educativa, todo incluido desde $35.000 por chico.\n\nSi tu institución quiere reservar una fecha exclusiva, escribinos antes que se llenen los micros. 📲 381 647-1096 🎈\n\n#diadelniño #tucuman #paseos",
      objetivo: "Abrir embudo julio/agosto",
      tipo: "organico",
      estado: "pendiente",
      notas: "Diseño: paleta festiva (naranja vibrante + acentos teal), tipografía amigable, ilustraciones simples (globos, sol, micro). Tipo \"save the date\". La fecha (16/8) bien grande y el precio chiquito al pie."
    }
  ],

  campanasAds: [
    {
      id: "ads-jubilados",
      nombre: "Campaña A — Jubilados · Termas de Río Hondo",
      activa: true,
      audiencia: "Mujeres y hombres 55-70 años, residentes en Tucumán y zona metropolitana. Intereses: descanso, salud, viajes en grupo.",
      objetivo: "Mensajes WhatsApp",
      cta: "Enviar mensaje",
      piezas: [
        { postId: "p13", rol: "Principal · Reel" },
        { postId: "p4",  rol: "Soporte · Imagen estática (A/B test)" }
      ],
      presupuestoSugerido: "$25.000-40.000 ARS para 5-7 días iniciales · luego escalar según costo por lead",
      notas: "Testear las 3 variantes A/B/C del copy del Reel 4. La que tenga mejor costo por lead se escala el resto del mes."
    },
    {
      id: "ads-colegios",
      nombre: "Campaña B — Captación colegios (segundo semestre)",
      activa: true,
      audiencia: "Docentes y directivos 28-55 años, en Tucumán provincia. Intereses: educación, padres con hijos en edad escolar.",
      objetivo: "Leads (formulario nativo IG/FB) o Mensajes",
      cta: "Solicitar información",
      piezas: [
        { postId: "p10", rol: "Principal · Reel (detrás de escena)" },
        { postId: "p5",  rol: "Soporte · Reel enfermería" },
        { postId: "p9",  rol: "Soporte · Imagen precios" },
        { postId: "p12", rol: "Soporte · Carrusel Amaicha + Quilmes" }
      ],
      presupuestoSugerido: "$40.000-70.000 ARS distribuido en las 4 piezas según performance",
      notas: "El reel de enfermería (p5) y el del detrás de escena (p10) son los que mejor convierten para B2B docente. El carrusel funciona como top-of-funnel."
    },
    {
      id: "ads-cierre",
      nombre: "Campaña C — Retargeting y urgencia de cierre",
      activa: true,
      audiencia: "Retargeting: personas que interactuaron con posts orgánicos del mes O visitaron la web midestinoviajes.netlify.app",
      objetivo: "Mensajes WhatsApp",
      cta: "Reservar ahora",
      piezas: [
        { postId: "p20", rol: "Principal · Reel urgencia" },
        { postId: "p21", rol: "Soporte · Carrusel 5 pasos" },
        { postId: "p15", rol: "Soporte · Testimonio docente" }
      ],
      presupuestoSugerido: "$15.000-25.000 ARS — campaña corta de cierre (última semana)",
      notas: "Audiencia caliente. Esperar conversión más alta. CTA directo al WhatsApp con respuesta rápida del equipo."
    }
  ]
};

// Exportamos para que el resto del planner lo pueda usar
if (typeof module !== 'undefined' && module.exports) {
  module.exports = DATA_DEFAULT;
}
