/* Contenido de la app. Los resúmenes son redacción propia; el texto oficial está en los enlaces.
   leido:true  = resumen hecho a partir de la página (o su versión en inglés).
   leido:false = orientación para abrir y leer la publicación. */
const W  = id => `https://wol.jw.org/es/wol/d/r4/lp-s/${id}`;
const F  = id => `https://www.jw.org/finder?wtlocale=S&docid=${id}`;
const P  = pub => `https://www.jw.org/finder?wtlocale=S&pub=${pub}`;
const EXP = 'https://www.jw.org/es/testigos-de-jehov%C3%A1/experiencias/hablan-verdad-biblica/';
const GUIA = 'https://www.jw.org/es/biblioteca/guia-actividades-reunion-testigos-jehova/';

const PRINCIPAL = {
  titulo: 'Consejos para que las reuniones para el servicio del campo sean prácticas',
  puntos: [
    'La reunión completa (organizar grupos, asignar territorio y oración incluidos) debe durar de 5 a 7 minutos.',
    'Si se hace al terminar otra reunión, debe ser todavía más corta.',
    'Quien la dirige prepara algo útil para los que van a predicar ese día.',
    'Los sábados puede bastar con repasar qué decir, pues muchos no han salido en la semana.'
  ],
  texto: 'Hebreos 10:24, 25',
  url: F(202021411)
};

const TEMAS = [
{ id:'guia', ico:'💬', titulo:'Ideas para conversar', sub:'De la Guía de actividades Vida y Ministerio', buscar:'Guía de actividades empiece conversaciones', tarjetas:[
  { t:'La Guía de actividades actual', ref:'Guía de actividades', leido:false, r:'Abra el número de este mes y busque la sección de ministerio. Elija una sola idea para conversar.', i:['Lea la pregunta y el texto propuestos.','Pida a un publicador que la diga con sus palabras.'], p:'¿Cómo adaptaríamos esta idea a nuestro territorio?', u:GUIA },
  { t:'Cómo usar las conversaciones de ejemplo', ref:'mwb22 julio pág. 16', leido:false, r:'Las conversaciones de ejemplo son una ayuda: en el ministerio se puede usar otro enfoque u otro tema que atraiga más a la gente del lugar.', i:['No memorice; converse.','Piense qué tema interesa hoy en la zona.'], p:'¿Qué enfoque le está dando resultado?', u:W(202022247) },
  { t:'Más alegría al predicar', ref:'w24 abril págs. 14-19', leido:true, r:'Prepararse, orar por valor, ser flexible y centrarse en el amor a Dios y al prójimo ayudan a disfrutar el ministerio.', i:['Prepare dos o tres reacciones frecuentes y cómo responder.','El éxito no depende de la respuesta que se reciba.'], p:'¿Cuál de estas sugerencias aplicará hoy?', x:'Salmo 100:2; Lucas 10:1-11; Hechos 4:29, 31', u:F(2024360) }
]},
{ id:'noticias', ico:'📰', titulo:'Sucesos y noticias recientes', sub:'Para comenzar una conversación', buscar:'comenzar conversaciones noticias predicación', tarjetas:[
  { t:'Interés por los demás', ref:'Amemos a la gente (lmd), lección 1', leido:true, r:'Conviene empezar con lo que la otra persona tiene en mente, no con el tema que nosotros traíamos. Hay que observar y escuchar.', i:['¿Qué está en las noticias?','¿De qué hablan los vecinos o compañeros?','Haga preguntas y no hable demasiado.'], p:'¿Qué suceso reciente preocupa en nuestra zona y qué texto ofrece consuelo?', x:'Juan 4:6-9; 1 Corintios 9:20-23; Santiago 1:19', u:F(1102023301) },
  { t:'Adaptarse a cada persona', ref:'mwb19 diciembre pág. 7', leido:false, r:'Se puede elegir un tema y un texto que lleguen al corazón de la gente del territorio, teniendo en cuenta la actualidad y la situación de cada uno.', i:['Elija una noticia que no divida.','Evite opinar de política: dirija la atención a la Biblia.'], p:'¿Cómo cambiaría su introducción si la persona está de duelo?', x:'1 Corintios 9:19-23', u:W(202019453) }
]},
{ id:'objeciones', ico:'🧩', titulo:'Vencer una objeción común', sub:'“No me interesa”, “Estoy ocupado”, “Tengo mi religión”', buscar:'cómo responder objeciones predicación', tarjetas:[
  { t:'Responder y seguir conversando', ref:'Nuestro Ministerio del Reino', leido:false, r:'Antes de salir, piense en las respuestas que suele oír y en cómo continuar con amabilidad. Elija hoy una sola objeción.', i:['Felicite a la persona por algo sincero.','Pregunte qué le hace pensar así.','Después, comente con su compañero cómo mejorar.'], p:'¿Qué diría si le contestan “Tengo mi propia religión”?', x:'Proverbios 15:1; Colosenses 4:6', u:W(201986126) },
  { t:'Cómo “dar una respuesta a cada uno”', ref:'La Atalaya, 15 de mayo de 2014', leido:false, r:'Este número presenta métodos para razonar con las Escrituras cuando surgen preguntas difíciles.', i:['Haga una pregunta antes de contestar.','Busque un punto en común.'], p:'¿Qué pregunta ayudaría a que la persona razone?', x:'Colosenses 4:6', u:'https://www.jw.org/es/biblioteca/revistas/w20140515/' }
]},
{ id:'perfiles', ico:'🌍', titulo:'Ateos, evolucionistas, otros idiomas y religiones', sub:'Cómo responder a cada uno', buscar:'predicar a personas no religiosas ateos otro idioma', tarjetas:[
  { t:'Llegar al corazón de quienes no son religiosos', ref:'w19 julio págs. 20-24', leido:true, r:'Sea positivo, bondadoso y prudente. Escuche para entender a la persona. Si desconfía de la Biblia, empiece por algo que ya le interese.', i:['Hable de la naturaleza y de quién la diseñó.','Pregunte por sus esperanzas para el futuro.','Comparta un principio práctico sin presionar.'], p:'¿Cómo imitaríamos a Pablo en Atenas?', x:'Hechos 17:22-31; 1 Corintios 9:22; Salmo 94:9, 10', u:W(2019482) },
  { t:'¿Qué le dirá a un ateo?', ref:'km 12/99 pág. 8', leido:true, r:'Primero averigüe por qué no cree: estudios, problemas personales o decepción con la religión. La respuesta depende de la causa.', i:['“¿Siempre ha pensado así?”','Escuche antes de razonar.'], p:'¿Qué motivo encontramos más a menudo?', x:'Jeremías 10:23; Hebreos 4:12', u:W(201999443) },
  { t:'Si habla otro idioma', ref:'jw.org en muchos idiomas', leido:false, r:'En jw.org puede cambiar el idioma y mostrar un video o artículo en la lengua de la persona. Si muestra interés, haga que alguien que hable su idioma la visite.', i:['Antes de salir, descargue publicaciones en los idiomas de la zona.','Practique cómo cambiar el idioma en el teléfono.'], p:'¿Qué idiomas encontramos en nuestro territorio?', x:'Hechos 2:8; Revelación 14:6', u:'https://www.jw.org/es/' }
]},
{ id:'digital', ico:'📱', titulo:'jw.org, JW Library y la Biblia', sub:'Herramientas digitales en la predicación', buscar:'usar jw.org en el ministerio', tarjetas:[
  { t:'Use jw.org en el ministerio', ref:'km 9/14 pág. 3', leido:true, r:'Mucha gente no conoce el sitio hasta que alguien se lo muestra. Un video corto en el teléfono puede abrir la conversación y llevar a un curso bíblico.', i:['Tenga un video descargado.','Después del video, ofrezca mostrar cómo es el curso.'], p:'¿Qué video le gusta mostrar?', x:'Hechos 1:8', u:W(202014325) },
  { t:'Ayuda para JW Library', ref:'Ayuda en línea', leido:false, r:'Guías para descargar Biblias y usar las funciones de la aplicación.', i:['Descargue la Biblia y los videos para usarlos sin conexión.','Marque textos favoritos para hallarlos rápido.'], p:'¿Sabemos todos encontrar un texto en pocos segundos?', x:'2 Timoteo 2:15', u:'https://www.jw.org/es/ayuda-en-l%C3%ADnea/jw-library/' }
]},
{ id:'kit', ico:'🧰', titulo:'Kit de enseñanza', sub:'Cómo usar cada herramienta', buscar:'kit de enseñanza herramientas predicación', tarjetas:[
  { t:'Enseñemos la verdad', ref:'w18 octubre págs. 11-16', leido:true, r:'La Biblia es la herramienta principal. Cada publicación y video tiene un propósito: presentarse, iniciar conversaciones, despertar interés, motivar o enseñar. El objetivo no es repartir publicaciones, sino hacer discípulos. Algunas publicaciones que menciona han sido sustituidas.', i:['Elija una herramienta y practique un minuto.','Los tratados comparten el mismo formato.'], p:'¿Qué herramienta necesita manejar mejor cada uno?', x:'2 Timoteo 2:15; Hechos 13:48', u:W(2018604) },
  { t:'Disfrute de la vida para siempre', ref:'Libro y folleto (lff)', leido:false, r:'Publicación para dirigir cursos bíblicos. Muestre la primera lección o uno de sus videos.', i:['Practique cómo ofrecer un curso en menos de un minuto.'], p:'¿Cómo ofreceríamos hoy un curso?', x:'Mateo 28:19, 20', u:P('lff') }
]},
{ id:'metodos', ico:'☎️', titulo:'Aspectos del ministerio', sub:'Teléfono, cartas, pública, revisitas y cursos', buscar:'predicación por carta teléfono pública revisitas', tarjetas:[
  { t:'Cartas que se agradecen', ref:'Experiencias', leido:false, r:'Relatos sobre los buenos resultados de predicar por carta.', i:['Carta breve, cálida y con un solo texto.'], p:'¿Qué incluiría en una carta?', u:EXP+'agradecieron-sus-cartas/' },
  { t:'Predicación por teléfono', ref:'“Estaba esperando su llamada”', leido:false, r:'La experiencia de un matrimonio que reunió valor para predicar por teléfono.', i:['Salude, diga su nombre y el motivo.','Tenga a la vista lo que va a decir.'], p:'¿Qué ayuda a vencer los nervios?', x:'Hechos 4:29', u:EXP+'predicacion-telefono-valor/' },
  { t:'Predicación pública', ref:'La Atalaya, abril de 2022', leido:false, r:'Un matrimonio que predica con el carrito muestra amabilidad a un hombre y a sus perros.', i:['Sonría y espere sin presionar.','Muestre interés personal.'], p:'¿Cómo hacemos que la gente se sienta cómoda al acercarse?', u:'https://www.jw.org/es/biblioteca/revistas/atalaya-estudio-abril-2022/Galletitas-para-mis-terriers/' },
  { t:'Revisitas y cursos bíblicos', ref:'w25 junio págs. 20-25', leido:false, r:'Cómo ayudar a un estudiante a decidirse a servir a Dios.', i:['Deje una pregunta pendiente para volver.','Regrese cuando quedó de hacerlo.'], p:'¿A quién podríamos volver a visitar hoy?', x:'1 Corintios 3:6, 7', u:'https://www.jw.org/es/biblioteca/revistas/atalaya-estudio-junio-2025/C%C3%B3mo-ayudar-a-un-estudiante-a-tomar-la-decisi%C3%B3n-de-servirle-a-Jehov%C3%A1/' }
]},
{ id:'recordatorios', ico:'🛡️', titulo:'Recordatorios', sub:'Seguridad, adaptabilidad, modales y actitud positiva', buscar:'seguridad y precaución en el ministerio', tarjetas:[
  { t:'Predique con precaución', ref:'km 5/12 pág. 1', leido:true, r:'Esté alerta a cambios en la zona y retírese si hay peligro. Trabaje acompañado cuando sea necesario, avise si se va y siga la guía de los ancianos.', i:['Acuerden punto y hora de encuentro.','No pierdan de vista a los demás del grupo.'], p:'¿Qué precaución requiere el territorio de hoy?', x:'Proverbios 22:3; Eclesiastés 4:9, 10; Mateo 10:16', u:W(202012164) },
  { t:'Flexibles y positivos', ref:'w24 abril págs. 14-19', leido:true, r:'Si hay poca gente en casa, pruebe otro horario o lugar. Cada testimonio cuenta, aunque no haya respuesta.', i:['Pregúntese dónde está la gente a esta hora.','Alégrese de los logros de otros publicadores.'], p:'¿Qué cambio de horario o lugar podría ayudar?', x:'Efesios 5:15, 16; Proverbios 27:11', u:F(2024360) },
  { t:'Trato amable', ref:'w19 julio págs. 20-24', leido:true, r:'A menudo la gente responde más a la manera de decir las cosas que a las palabras. La cortesía y el tacto abren puertas.', i:['Respete su tiempo y su casa.','Despídase bien aunque no acepte.'], p:'¿Qué gesto de cortesía se aprecia en nuestra zona?', x:'2 Timoteo 2:24; Mateo 7:12', u:W(2019482) }
]},
{ id:'folletos', ico:'📘', titulo:'Lecciones para mejorar', sub:'Seamos mejores lectores y maestros · Amemos a la gente', buscar:'Seamos mejores lectores y maestros lección', tarjetas:[
  { t:'Seamos mejores lectores y maestros', ref:'Folleto (th)', leido:false, r:'Elija una lección, lea su principio y practique la sugerencia con un compañero. Puede ver también su video.', i:['Una sola lección por reunión.'], p:'¿En qué situación de hoy podemos aplicarla?', x:'1 Timoteo 4:13', u:P('th') },
  { t:'Amemos a la gente y hagamos discípulos', ref:'Folleto (lmd), lecciones 1 a 12', leido:true, r:'Trata cualidades como el interés por los demás, la naturalidad, la amabilidad, la humildad, el tacto y la valentía, además de la perseverancia y la empatía.', i:['Relacione la cualidad con un ejemplo de Jesús.','Practiquen la escena en parejas.'], p:'¿Qué cualidad queremos mostrar hoy?', x:'1 Corintios 13:4, 5', u:P('lmd') }
]},
{ id:'companero', ico:'🤝', titulo:'Animar al compañero', sub:'Cómo ayudar a quien sale con nosotros', buscar:'ser buen compañero en el ministerio', tarjetas:[
  { t:'Sea un buen compañero', ref:'km 4/14 pág. 1', leido:true, r:'Preste atención mientras el otro habla e intervenga solo cuando ayude, sin interrumpir ni cambiar de tema. Dé sugerencias de vez en cuando y con tacto. Entre puertas, converse de cosas que edifiquen.', i:['“¿Cómo cree que salió?”','Al terminar, diga qué hizo bien su compañero.'], p:'¿Qué ha hecho un compañero que le ayudó mucho?', x:'Lucas 10:1; Eclesiastés 4:9, 10; Proverbios 27:17', u:W(202014122) },
  { t:'Muestre empatía', ref:'mwb21 julio pág. 3', leido:false, r:'Ponerse en el lugar del otro ayuda tanto con las personas del territorio como con el compañero.', i:['Elogie el esfuerzo, sobre todo de los tímidos y nuevos.'], p:'¿Quién de nuestro grupo necesita ánimo?', x:'1 Tesalonicenses 5:11', u:W(202021243) }
]},
{ id:'texto', ico:'✨', titulo:'Texto o experiencia animadora', sub:'Relacionados con el ministerio', buscar:'experiencias animadoras predicación', tarjetas:[
  { t:'Nunca imaginó lo que iba a pasar', ref:'Experiencias', leido:false, r:'Cómo una hermana de Venezuela se adaptó para predicar durante la pandemia.', i:['Léala antes y cuéntela en un minuto.'], p:'¿Qué nos enseña sobre adaptarnos?', x:'1 Corintios 9:23', u:EXP+'adaptarse-predicacion-nunca-imagino/' },
  { t:'Por un acto de bondad', ref:'La Atalaya, octubre de 2017', leido:false, r:'Cómo un gesto amable ayudó a que un opositor se interesara en la Biblia.', i:['Piense en una bondad que pueda hacer hoy.'], p:'¿Ha visto un caso parecido?', x:'Mateo 5:16', u:'https://www.jw.org/es/biblioteca/revistas/atalaya-estudio-octubre-2017/acto-de-bondad/' },
  { t:'¡Nunca pierda la esperanza!', ref:'La Atalaya, 15 de marzo de 2013', leido:false, r:'Ejemplos de personas que tardaron en aceptar la verdad y al final lo hicieron.', i:['Anime a seguir aunque el territorio responda poco.'], p:'¿Por qué no debemos prejuzgar a nadie?', x:'Eclesiastés 11:6', u:'https://www.jw.org/es/biblioteca/revistas/w20130315/nunca-pierda-la-esperanza/' },
  { t:'Más experiencias', ref:'Hablan de la verdad bíblica', leido:true, r:'Colección de relatos de publicadores que hablan de la Biblia de muchas maneras.', i:['Elija una reciente y breve.'], p:'¿Qué experiencia del grupo vale la pena contar?', x:'Hechos 15:3', u:EXP }
]}
];
