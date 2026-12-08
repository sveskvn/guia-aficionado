// Estadios de LaLiga (plantilla 2025-26; revisar ascensos/descensos). Capacidades aproximadas.
window.STADIUMS = [
  {id:'alaves',club:'Deportivo Alavés',short:'Alavés',name:'Mendizorroza',city:'Vitoria-Gasteiz',lat:42.8372,lon:-2.6880,cap:19840,year:1924},
  {id:'athletic',club:'Athletic Club',short:'Athletic',name:'San Mamés',city:'Bilbao',lat:43.2641,lon:-2.9494,cap:53289,year:2013},
  {id:'atletico',club:'Atlético de Madrid',short:'Atleti',name:'Riyadh Air Metropolitano',city:'Madrid',lat:40.4362,lon:-3.5995,cap:70460,year:2017},
  {id:'barcelona',club:'FC Barcelona',short:'Barça',name:'Spotify Camp Nou',city:'Barcelona',lat:41.3809,lon:2.1228,cap:99354,year:1957},
  {id:'celta',club:'RC Celta',short:'Celta',name:'Abanca-Balaídos',city:'Vigo',lat:42.2119,lon:-8.7399,cap:24870,year:1928},
  {id:'elche',club:'Elche CF',short:'Elche',name:'Martínez Valero',city:'Elche',lat:38.2671,lon:-0.6634,cap:31388,year:1976},
  {id:'espanyol',club:'RCD Espanyol',short:'Espanyol',name:'RCDE Stadium',city:'Cornellà de Llobregat',lat:41.3479,lon:2.0756,cap:40000,year:2009},
  {id:'getafe',club:'Getafe CF',short:'Getafe',name:'Coliseum',city:'Getafe',lat:40.3257,lon:-3.7147,cap:16500,year:1998},
  {id:'girona',club:'Girona FC',short:'Girona',name:'Montilivi',city:'Girona',lat:41.9612,lon:2.8287,cap:14624,year:1970},
  {id:'levante',club:'Levante UD',short:'Levante',name:'Ciutat de València',city:'Valencia',lat:39.4949,lon:-0.3642,cap:26354,year:1969},
  {id:'mallorca',club:'RCD Mallorca',short:'Mallorca',name:'Son Moix',city:'Palma',lat:39.5900,lon:2.6300,cap:23142,year:1999},
  {id:'osasuna',club:'CA Osasuna',short:'Osasuna',name:'El Sadar',city:'Pamplona',lat:42.7967,lon:-1.6370,cap:23576,year:1967},
  {id:'rayo',club:'Rayo Vallecano',short:'Rayo',name:'Estadio de Vallecas',city:'Madrid',lat:40.3919,lon:-3.6589,cap:14708,year:1976},
  {id:'betis',club:'Real Betis',short:'Betis',name:'Benito Villamarín',city:'Sevilla',lat:37.3565,lon:-5.9817,cap:60721,year:1929},
  {id:'real-madrid',club:'Real Madrid',short:'Madrid',name:'Santiago Bernabéu',city:'Madrid',lat:40.4531,lon:-3.6883,cap:83186,year:1947},
  {id:'oviedo',club:'Real Oviedo',short:'Oviedo',name:'Carlos Tartiere',city:'Oviedo',lat:43.3605,lon:-5.8703,cap:30500,year:2000},
  {id:'real-sociedad',club:'Real Sociedad',short:'Real',name:'Reale Arena',city:'San Sebastián',lat:43.3014,lon:-1.9736,cap:39500,year:1993},
  {id:'sevilla',club:'Sevilla FC',short:'Sevilla',name:'Ramón Sánchez-Pizjuán',city:'Sevilla',lat:37.3840,lon:-5.9706,cap:43883,year:1958},
  {id:'valencia',club:'Valencia CF',short:'Valencia',name:'Mestalla',city:'Valencia',lat:39.4746,lon:-0.3583,cap:49430,year:1923},
  {id:'villarreal',club:'Villarreal CF',short:'Villarreal',name:'Estadio de la Cerámica',city:'Vila-real',lat:39.9441,lon:-0.1036,cap:23500,year:1923}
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
