// Estadios de LaLiga 2026-27. Capacidades aproximadas. lat/lon se sustituyen por el centro exacto de OSM (footprints.js).
window.STADIUMS = [
  {id:'racing',club:'Real Racing Club',short:'Racing',name:'El Sardinero',city:'Santander',lat:43.4764,lon:-3.7932,cap:22222,year:1988},
  {id:'deportivo',club:'RC Deportivo',short:'Dépor',name:'Abanca-Riazor',city:'A Coruña',lat:43.3687,lon:-8.4174,cap:32490,year:1944},
  {id:'malaga',club:'Málaga CF',short:'Málaga',name:'La Rosaleda',city:'Málaga',lat:36.7342,lon:-4.4266,cap:30044,year:1941},
  {id:'alaves',club:'Deportivo Alavés',short:'Alavés',name:'Mendizorroza',city:'Vitoria-Gasteiz',lat:42.8372,lon:-2.6880,cap:19840,year:1924},
  {id:'athletic',club:'Athletic Club',short:'Athletic',name:'San Mamés',city:'Bilbao',lat:43.2641,lon:-2.9494,cap:53289,year:2013},
  {id:'atletico',club:'Atlético de Madrid',short:'Atleti',name:'Riyadh Air Metropolitano',city:'Madrid',lat:40.4362,lon:-3.5995,cap:70460,year:2017},
  {id:'barcelona',club:'FC Barcelona',short:'Barça',name:'Spotify Camp Nou',city:'Barcelona',lat:41.3809,lon:2.1228,cap:99354,year:1957},
  {id:'celta',club:'RC Celta',short:'Celta',name:'Abanca-Balaídos',city:'Vigo',lat:42.2119,lon:-8.7399,cap:24870,year:1928},
  {id:'elche',club:'Elche CF',short:'Elche',name:'Martínez Valero',city:'Elche',lat:38.2671,lon:-0.6634,cap:31388,year:1976},
  {id:'espanyol',club:'RCD Espanyol',short:'Espanyol',name:'RCDE Stadium',city:'Cornellà de Llobregat',lat:41.3479,lon:2.0756,cap:40000,year:2009},
  {id:'getafe',club:'Getafe CF',short:'Getafe',name:'Coliseum',city:'Getafe',lat:40.3257,lon:-3.7147,cap:16500,year:1998},
  {id:'levante',club:'Levante UD',short:'Levante',name:'Ciutat de València',city:'Valencia',lat:39.4949,lon:-0.3642,cap:26354,year:1969},
  {id:'osasuna',club:'CA Osasuna',short:'Osasuna',name:'El Sadar',city:'Pamplona',lat:42.7967,lon:-1.6370,cap:23576,year:1967},
  {id:'rayo',club:'Rayo Vallecano',short:'Rayo',name:'Estadio de Vallecas',city:'Madrid',lat:40.3919,lon:-3.6589,cap:14708,year:1976},
  {id:'betis',club:'Real Betis',short:'Betis',name:'Benito Villamarín',city:'Sevilla',lat:37.3565,lon:-5.9817,cap:60721,year:1929},
  {id:'real-madrid',club:'Real Madrid',short:'Madrid',name:'Santiago Bernabéu',city:'Madrid',lat:40.4531,lon:-3.6883,cap:83186,year:1947},
  {id:'real-sociedad',club:'Real Sociedad',short:'Real',name:'Reale Arena',city:'San Sebastián',lat:43.3014,lon:-1.9736,cap:39500,year:1993},
  {id:'sevilla',club:'Sevilla FC',short:'Sevilla',name:'Ramón Sánchez-Pizjuán',city:'Sevilla',lat:37.3840,lon:-5.9706,cap:43883,year:1958},
  {id:'valencia',club:'Valencia CF',short:'Valencia',name:'Mestalla',city:'Valencia',lat:39.4746,lon:-0.3583,cap:49430,year:1923},
  {id:'villarreal',club:'Villarreal CF',short:'Villarreal',name:'Estadio de la Cerámica',city:'Vila-real',lat:39.9441,lon:-0.1036,cap:23500,year:1923},
  // Prueba fuera de España (cerca de Luxemburgo)
  {id:'metz',club:'FC Metz',short:'Metz',name:'Stade Saint-Symphorien',city:'Metz',country:'Francia',league:'Ligue 2',lat:49.1098,lon:6.1597,cap:30000,year:1923},
  {id:'strasbourg',club:'RC Strasbourg Alsace',short:'Racing',name:'Stade de la Meinau',city:'Estrasburgo',country:'Francia',league:'Ligue 1',lat:48.5601,lon:7.7550,cap:26280,year:1914},
  {id:'mainz',club:'1. FSV Mainz 05',short:'Mainz',name:'MEWA Arena',city:'Maguncia',country:'Alemania',league:'Bundesliga',lat:49.9839,lon:8.2244,cap:33305,year:2011}
];

// Datos de ejemplo (ficticios) para bares, alojamiento y comida
window.POOL = {
  local:[['Taberna La Grada','Bar de peña'],['Bar El Ambigú','Bar clásico'],['Cervecería del Fondo','Cervecería'],['Bar La Peña','Bar de peña'],['Bodega El Córner','Bodega'],['Bar Los Tres Palos','Bar de tapas']],
  visitante:[['Cervecería Puerta Sur','Cervecería'],['The Corner Pub','Pub'],['Bar Zona Neutral','Bar'],['Pub El Desplazado','Pub'],['Cervecería La Estación','Cervecería'],['Bar El Andén','Bar de tapas']],
  dormir:[['Hostal Parque Sur','Hostal'],['Hotel Centro','Hotel'],['Albergue La Estación','Albergue'],['Apartamentos El Estadio','Apartamentos'],['Hotel Plaza Mayor','Hotel'],['Pensión La Esquina','Pensión']],
  comer:[['Casa Manolo','Cocina casera'],['Asador El Fogón','Asador'],['Restaurante La Tribuna','Restaurante'],['Mesón del Gol','Mesón'],['Tasca La Previa','Tasca'],['Pizzería El Descuento','Pizzería']]
};
window.TAGS = {
  local:['Ambiente local','Peña del club','Pantallas','Terraza'],
  visitante:['Acepta visitantes','Grupos grandes','Zona neutral','Pantallas'],
  dormir:['Cerca del estadio','Bien comunicado','Económico','Admite grupos'],
  comer:['Menú de partido','Abre tras el partido','Para llevar','Reserva grupos']
};
window.CATS = [['oficial','Oficial'],['economia','Economía'],['aficion','Afición'],['analisis','Análisis'],['humor','Humor']];

// Previa y afición: datos investigados, con confianza (alta/media/baja) y fuente. type: local | visitante | aviso
window.GUIDES = {
  metz: [
    {type:'local', conf:'alta', text:'La animación está en la grada de Horda Frénétik (ultras, desde 1997) y Gradins Populaires Ouest.', src:'https://en.wikipedia.org/wiki/FC_Metz'},
    {type:'local', conf:'media', text:'Los ultras (Horda Frénétik, Gruppa Metz) se han concentrado en la Place de la République antes de ir juntos al estadio.', src:'https://www.hommedumatch.fr/p-2862805'},
    {type:'visitante', conf:'baja', text:'No hay fuente fiable sobre un bar de previa para visitantes. Pendiente de comprobar en persona.', src:''},
    {type:'aviso', conf:'alta', text:'Esta temporada el Metz juega en Ligue 2 tras descender.', src:'https://fflose.com/?p=84307'}
  ],
  strasbourg: [
    {type:'local', conf:'media', text:'La previa empieza en el propio estadio: el «90+4», una buvette enorme que funciona como fan zone, con miles de aficionados en la explanada horas antes.', src:'https://xgwise.com/news/inside-europe-s-biggest-fan-zone-strasbourg-s-90-4-bar-transforms-matchday'},
    {type:'local', conf:'alta', text:'Ultra Boys 90 anima desde el cuarto de curva noroeste.', src:'https://fr.wikipedia.org/wiki/Supporters_du_Racing_Club_de_Strasbourg_Alsace'},
    {type:'visitante', conf:'media', text:'Llegada recomendada en tranvía o en los trenes especiales TER «Fluo» hasta Krimmeri-Meinau (4 min desde la estación central).', src:'https://www.ter.sncf.com/grand-est/tarifs-cartes/bons-plans/train-du-racing'},
    {type:'visitante', conf:'media', text:'El folleto para aficionados visitantes cita el «Fan’s Bar Le Repère». Sector visitante vallado, al que se accede por el aparcamiento de visitantes.', src:'https://www.fclorient.bzh/voy_content/uploads/2025/12/LIVRET_ACCUEIL-SUPPORTERS-7_RCSA-OK.pdf'}
  ],
  mainz: [
    {type:'visitante', conf:'alta', text:'Información oficial para visitantes: no hay aparcamiento en el estadio. P+R en la Messe (Genfer Allee) con lanzaderas, y autobuses de aficionados en el P9, junto al sector visitante.', src:'https://www.mainz05.de/getmedia/75cffceb-1fe4-486d-8b70-b82217aa5051/Gasteinfo_Homepage.pdf'},
    {type:'visitante', conf:'alta', text:'Lanzadera cada pocos minutos desde la estación central (Hauptbahnhof) hasta el estadio; también tranvías 51 y 53.', src:'https://www.mainz05.de/Tickets/Infos-zum-Stadionbesuch'},
    {type:'local', conf:'baja', text:'Habitual quedar en los bares de alrededor de la estación central y subir en la lanzadera. La fuente habla de un partido de la selección, no del Mainz.', src:'https://www.dfb.de/news/detail/spielort-check-mainz-mehr-als-deutschlands-weinhauptstadt-249183'},
    {type:'aviso', conf:'media', text:'El cupo de visitantes suele agotarse en preventa; el día de partido puede no haber taquilla para visitantes.', src:'https://fans.eintracht.de/news/auswaerts-in-mainz-1-fsv-mainz-05-eintracht-frankfurt-27-spieltag-bundesliga-saison-2025-26-176528/'}
  ]
};
