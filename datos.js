// TODO LO QUE CAMBIA DE UN LOCAL A OTRO ESTÁ AQUÍ.
window.LOCAL = {
  // true = propuesta para el dueño: muestra el aviso de "propuesta" y no se indexa en Google.
  // Ponlo en false cuando el dueño apruebe la web.
  demo: true,
  // true = los pedidos llegan de verdad al WhatsApp del bar. Mientras demo sea true, el mensaje
  // empieza con "PEDIDO DE PRUEBA" para que el bar sepa que es la demo.
  pedidosReales: true,

  direccion: "Avinguda del Baix Penedès, 85",
  cp: "43700",
  ciudad: "El Vendrell",

  // 651 90 62 98: el de su Facebook y el de sus carteles de encargos (con el icono de WhatsApp).
  // Google muestra otro (614 02 33 73) y el CIT otro (977 664 450): se pregunta al dueño.
  telefono: "651 90 62 98",
  whatsapp: "34651906298",

  facebook: "https://www.facebook.com/barGilvendrell/",
  nota: "4,4",
  resenas: 284,
  mapa: "Bar Gil, Avinguda del Baix Penedès 85, 43700 El Vendrell",

  // 0 = domingo ... 6 = sábado. null = cerrado.
  horario: [null, [8,22], [8,22], [8,22], [8,22], [8,22], [8,22]],

  // Carta copiada de las fotos de su Facebook (subidas en septiembre de 2025).
  // Cada plato: [castellano, catalán, precio, precio pequeño (opcional)]
  carta: [
    { es: "Platos combinados", ca: "Plats combinats", fotos: "bistec _ plato-longaniza beicon-huevo pinchos merluza croquetas-plato salchichas pechuga sepia-plato cordero chuleton _ albondigas mar-montana", platos: [
      ["Bistec con patatas y ensalada","Bistec amb patates i amanida",9.5],
      ["Lomo con patatas y pimientos","Llom amb patates i pebrots",8.5],
      ["Longaniza con patatas y ensalada","Llonganissa amb patates i amanida",8.5],
      ["Beicon con huevo frito y patatas","Bacó amb ou ferrat i patates",8],
      ["Pinchos morunos y patatas","Pinxos morunos i patates",9],
      ["Merluza a la plancha con patatas y ensalada","Lluç a la planxa amb patates i amanida",9.5],
      ["Croquetas o nuggets con patatas y huevo","Croquetes o nuggets amb patates i ou",8],
      ["Salchichas con patatas y ensalada","Salsitxes amb patates i amanida",7.5],
      ["Pechuga de pollo con patatas y ensalada","Pit de pollastre amb patates i amanida",8.5],
      ["Sepia con patatas y ensalada","Sípia amb patates i amanida",13],
      ["Cordero con patatas y ensalada","Xai amb patates i amanida",13],
      ["Chuletón con patatas y ensalada","Xuletó amb patates i amanida",13],
      ["Lacón con huevo","Lacón amb ou",8.5],
      ["Albóndigas con salsa","Mandonguilles amb salsa",8.5],
      ["Mar y montaña (jamón + chipirones)","Mar i muntanya (pernil + xipirons)",10.5]
    ]},
    { es: "Tapeo", ca: "Tapes", fotos: "bravas fritas pinchos _ alitas callos croquetas calamares chipirones gambas jamon queso jamon-queso sepia carne-salsa", platos: [
      ["Patatas bravas","Patates braves",5.5],
      ["Patatas fritas","Patates fregides",5],
      ["Pinchos morunos","Pinxos morunos",7],
      ["Morros","Morro",4],
      ["Alitas de pollo","Aletes de pollastre",6.5],
      ["Callos","Tripa",7.5],
      ["Croquetas de cocido","Croquetes de carn d'olla",6.5],
      ["Calamares a la romana","Calamars a la romana",6.5],
      ["Choco / chipirones","Sípia / xipirons",7.9],
      ["Gambas a la plancha","Gambes a la planxa",12.5],
      ["Jamón","Pernil",10],
      ["Queso","Formatge",8],
      ["Jamón y queso","Pernil i formatge",10],
      ["Sepia","Sípia",10],
      ["Carne en salsa","Carn amb salsa",7.25]
    ]},
    { es: "Bocadillos calientes", ca: "Entrepans calents", tamanos: true, fotos: "b-lomo b-lomo-queso b-lomo-pimiento b-beicon b-beicon-queso b-tortilla b-tortilla b-tortilla b-longaniza b-longaniza b-longaniza b-vegetal bikini hamburguesa frankfurt", platos: [
      ["Lomo","Llom",4.5,3.3],["Lomo y queso","Llom i formatge",5,3.8],["Lomo, pimiento y cebolla","Llom, pebrot i ceba",5,3.8],
      ["Beicon","Bacó",4.5,3.3],["Beicon y queso","Bacó i formatge",5,3.8],["Tortilla francesa","Truita a la francesa",4.5,3.3],
      ["Tortilla y queso","Truita i formatge",5,3.8],["Tortilla y atún","Truita i tonyina",5,3.8],["Longaniza","Llonganissa",4.5,3.3],
      ["Longaniza y queso","Llonganissa i formatge",5,3.8],["Longaniza, pimiento y cebolla","Llonganissa, pebrot i ceba",5.5,4.5],
      ["Vegetal de pollo","Vegetal de pollastre",5.5,4],["Bikini","Biquini",3],["Hamburguesa completa","Hamburguesa completa",6],["Frankfurt","Frankfurt",4.5]
    ]},
    { es: "Bocadillos fríos", ca: "Entrepans freds", tamanos: true, fotos: "b-fuet b-jamon b-queso b-atun b-butifarra", platos: [
      // El precio normal del fuet no se lee en la foto (reflejo): preguntar.
      ["Fuet (pequeño)","Fuet (petit)",3.5],["Jamón serrano","Pernil serrà",6.25,4],["Queso","Formatge",5,3.5],
      ["Vegetal de atún","Vegetal de tonyina",5.5,4],["Butifarra blanca","Botifarra blanca",5.5,4]
    ]}
  ]
};
