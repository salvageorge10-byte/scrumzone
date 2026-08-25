/* SCRUM — catálogo, colecciones y contenido editorial */

const U = (id, w) =>
  `https://images.unsplash.com/photo-${id}?auto=format&fit=crop&w=${w || 900}&q=80`;

const IMG = {
  hero:        '1480099225005-2513c8947aec',
  postes:      '1529663297269-6d349ec39b57',
  bw_mujeres:  '1496224027003-38fc92be458c',
  atletas:     '1495329356033-eb76e0af9fd9',
  pelota_det:  '1676972523246-2ff4125551fb',
  pelota_pas:  '1698746019802-ec43b1b0db29',
  pelota_mano: '1558151507-c1aa3d917dbb',
  pelota_cuero:'1564510182420-10d4538c6e70',
  equipo_rugby:'1512299286776-c18be8ed6a1a',
  reflectores: '1509928015542-fcc9b3bcd048',
  pasto:       '1561457909-cbbf7d732ee6',
  tejido_blanco:'1643313260651-9c335822ecde',
  tejido_rayas:'1600369672890-ac00f1907858',
  tejido_gris: '1636716016297-a7b3f4b5e3e8',
  tejido_marron:'1594350532402-72001d9fe5a0',
  tejido_color:'1581672203752-b7851b1878da',
  tejido_negro:'1636716018862-6f00a2ab375b',
  tejido_hueso:'1602706294170-1fed8eecd9f9',
  buzo_barba:  '1688111421205-a0a85415b224',
  buzo_gris:   '1564557287817-3785e38ec1f5'
};

/* ---------- Colecciones ---------- */
const COLLECTIONS = {
  heritage: {
    slug: 'heritage',
    name: 'Retro Heritage',
    kicker: 'Archivo 1912 — 1987',
    blurb: 'Reediciones fieles del archivo. Molde original, algodón peinado de 320 g, cuello de sarga y botonera de tres ojales. Se tejen en la misma máquina desde hace treinta años.'
  },
  clasicas: {
    slug: 'clasicas',
    name: 'Camisetas Clásicas',
    kicker: 'Línea permanente',
    blurb: 'El molde de siempre, sin fecha. Piezas que no salen de temporada porque nunca entraron en una.'
  },
  campo: {
    slug: 'campo',
    name: 'Pantalones y Shorts',
    kicker: 'Juego y vestuario',
    blurb: 'Cintura reforzada, costura triple en entrepierna, dobladillo que aguanta el tackle y el lavado.'
  },
  abrigo: {
    slug: 'abrigo',
    name: 'Buzos y Camperas',
    kicker: 'Banco de suplentes',
    blurb: 'Lo que se pone cuando termina el partido y empieza el frío. Rústico por fuera, perchado por dentro.'
  },
  accesorios: {
    slug: 'accesorios',
    name: 'Accesorios',
    kicker: 'Detalle de club',
    blurb: 'Lo chico también lleva escudo. Gorras, medias, bufandas y cuero curado a mano.'
  }
};

/* ---------- Productos ---------- */
const PRODUCTS = [
  /* ============ RETRO HERITAGE ============ */
  {
    id: 'rosario-1912',
    name: 'Rosario 1912',
    collection: 'heritage',
    category: 'Camisetas',
    price: 189000,
    images: ['1776269025192-b812d8793d89', IMG.tejido_rayas, IMG.postes],
    colors: [
      { name: 'Granate / Crema', hex: '#8B1F2B' },
      { name: 'Verde botella', hex: '#12291F' }
    ],
    sizes: ['S', 'M', 'L', 'XL', 'XXL'],
    badge: 'Archivo',
    featured: true,
    tagline: 'La primera. La que arrancó todo.',
    story: 'Reedición exacta de la camiseta que el club de Rosario usó en la gira del 12. La franja granate se tiñe en cuba, no se estampa: por eso vira a ladrillo después de veinte lavados, igual que la original.',
    details: [
      'Algodón peinado 320 g/m², tejido en Argentina',
      'Cuello de sarga con botonera de tres ojales de nácar',
      'Franja teñida en cuba — el color evoluciona con el uso',
      'Escudo SCRUM bordado en hilo de seda al pecho izquierdo',
      'Costura doble en hombro y sisa'
    ]
  },
  {
    id: 'puma-andina-1965',
    name: 'Puma Andina 1965',
    collection: 'heritage',
    category: 'Camisetas',
    price: 195000,
    images: ['1729871447983-50996d53db2c', IMG.tejido_marron, IMG.atletas],
    colors: [
      { name: 'Verde botella / Oro', hex: '#12291F' },
      { name: 'Negro / Oro', hex: '#1A1A18' }
    ],
    sizes: ['S', 'M', 'L', 'XL'],
    badge: 'Archivo',
    featured: true,
    tagline: 'Tejida para tres mil metros de altura.',
    story: 'El seleccionado del norte jugó la altura de Salta con esta camiseta en el 65. Le agregamos el refuerzo de hombro que los jugadores pedían a gritos y que el fabricante original nunca les dio.',
    details: [
      'Algodón peinado 340 g/m² — el más pesado de la línea',
      'Refuerzo de hombro en doble capa',
      'Ribete dorado tejido, no estampado',
      'Puño acanalado 2×2',
      'Etiqueta de archivo con año de la pieza original'
    ]
  },
  {
    id: 'tucuman-1978',
    name: 'Tucumán 1978',
    collection: 'heritage',
    category: 'Camisetas',
    price: 182000,
    images: ['1631021825693-64017b6067c1', IMG.tejido_blanco, IMG.bw_mujeres],
    colors: [
      { name: 'Celeste / Blanco', hex: '#7FA3C3' },
      { name: 'Cal', hex: '#F2EFE9' }
    ],
    sizes: ['S', 'M', 'L', 'XL', 'XXL'],
    tagline: 'Barro de julio, sol de octubre.',
    story: 'Hoop celeste de nueve centímetros — la medida exacta que usaba el club antes de que la federación estandarizara todo en el 81. La respetamos al milímetro.',
    details: [
      'Algodón peinado 320 g/m²',
      'Hoop de 9 cm según patrón de archivo 1978',
      'Cuello reforzado con cinta interna de algodón',
      'Corte recto, largo de faldón original',
      'Preencogido — no se achica al lavar'
    ]
  },
  {
    id: 'los-cardos-1987',
    name: 'Los Cardos 1987',
    collection: 'heritage',
    category: 'Camisetas',
    price: 199000,
    images: ['1652107945878-73afa1eba6ad', IMG.tejido_negro, IMG.atletas],
    colors: [
      { name: 'Negro / Granate', hex: '#1A1A18' },
      { name: 'Granate', hex: '#8B1F2B' }
    ],
    sizes: ['S', 'M', 'L', 'XL', 'XXL'],
    badge: 'La fundacional',
    featured: true,
    tagline: 'El año en que SCRUM dejó de ser un taller.',
    story: 'La camiseta con la que empezó todo. Ricardo Anselmi tejió cuarenta unidades en el galpón de calle Ayacucho para un club que no tenía plata para uniformes. Treinta y nueve años después seguimos usando ese molde.',
    details: [
      'Molde fundacional SCRUM, sin modificaciones desde 1987',
      'Algodón peinado 340 g/m²',
      'Numeración de espalda opcional en flock termosellado',
      'Etiqueta conmemorativa tejida en el faldón',
      'Cada pieza lleva número de serie'
    ]
  },
  {
    id: 'invierno-1934',
    name: 'Invierno 1934',
    collection: 'heritage',
    category: 'Camisetas',
    price: 175000,
    images: ['1715313676043-0b1160af0d6a', IMG.tejido_hueso, IMG.pelota_mano],
    colors: [
      { name: 'Crema / Marrón', hex: '#DBD5C8' },
      { name: 'Hueso', hex: '#EDE8DE' }
    ],
    sizes: ['S', 'M', 'L', 'XL'],
    tagline: 'Cuando el rugby se jugaba con abrigo.',
    story: 'La pieza más antigua del archivo. Cuello alto, manga larga y un marrón que en realidad era crema sucio de barro: lo replicamos con tintura vegetal de castaño.',
    details: [
      'Algodón peinado 360 g/m² — peso de invierno',
      'Tintura vegetal de castaño, lote irregular por diseño',
      'Cuello alto abotonado, patrón 1934',
      'Manga larga con puño largo',
      'Edición de 200 unidades por temporada'
    ]
  },
  {
    id: 'torneo-del-norte-1959',
    name: 'Torneo del Norte 1959',
    collection: 'heritage',
    category: 'Camisetas',
    price: 186000,
    images: ['1652107958116-c50793d81b0f', IMG.tejido_color, IMG.postes],
    colors: [
      { name: 'Bordó / Cal', hex: '#6E1B22' },
      { name: 'Verde / Cal', hex: '#1C3A2A' }
    ],
    sizes: ['S', 'M', 'L', 'XL', 'XXL'],
    tagline: 'Cuatro provincias, una sola camiseta.',
    story: 'El torneo duró seis años y lo ganó Tucumán cuatro veces. Esta es la camiseta que usaron los cuatro seleccionados provinciales, cada uno con su franja. Nosotros la hacemos en las dos que sobrevivieron.',
    details: [
      'Algodón peinado 320 g/m²',
      'Doble hoop de cal, patrón de archivo 1959',
      'Cuello de sarga blanca contrastante',
      'Bordado de escudo provincial en manga',
      'Corte holgado de época'
    ]
  },

  /* ============ CLÁSICAS ============ */
  {
    id: 'clasica-hoop',
    name: 'Clásica Hoop',
    collection: 'clasicas',
    category: 'Camisetas',
    price: 145000,
    images: ['1782611538903-e711d32b1f88', IMG.tejido_rayas, IMG.pasto],
    colors: [
      { name: 'Verde botella / Cal', hex: '#12291F' },
      { name: 'Granate / Cal', hex: '#8B1F2B' },
      { name: 'Marino / Cal', hex: '#243447' }
    ],
    sizes: ['XS', 'S', 'M', 'L', 'XL', 'XXL'],
    featured: true,
    tagline: 'El hoop. Sin año, sin excusa.',
    story: 'Nuestra camiseta más vendida desde hace once temporadas. Es la traducción directa del molde de archivo a un corte contemporáneo: mismo peso, mismo cuello, dos centímetros menos de faldón.',
    details: [
      'Algodón peinado 320 g/m²',
      'Corte contemporáneo, ligeramente entallado',
      'Cuello de sarga con botonera de tres ojales',
      'Hoop tejido, nunca estampado',
      'Preencogido y prelavado'
    ]
  },
  {
    id: 'lisa-clubhouse',
    name: 'Lisa Clubhouse',
    collection: 'clasicas',
    category: 'Camisetas',
    price: 132000,
    images: ['1614010966237-74489a16848b', IMG.tejido_negro, IMG.pelota_det],
    colors: [
      { name: 'Verde botella', hex: '#12291F' },
      { name: 'Negro', hex: '#1A1A18' },
      { name: 'Cal', hex: '#F2EFE9' }
    ],
    sizes: ['XS', 'S', 'M', 'L', 'XL', 'XXL'],
    tagline: 'Para los que no quieren explicar nada.',
    story: 'Sin franja, sin número, sin nada. Solo el escudo bordado en tono sobre tono. La camiseta que se pone el que ya no necesita demostrar de qué club es.',
    details: [
      'Algodón peinado 320 g/m²',
      'Escudo bordado tono sobre tono',
      'Cuello de sarga del mismo color',
      'Botonera de nácar teñido a juego',
      'Disponible todo el año'
    ]
  },
  {
    id: 'polo-tercer-tiempo',
    name: 'Polo Tercer Tiempo',
    collection: 'clasicas',
    category: 'Camisetas',
    price: 128000,
    images: ['1620853313566-e91fe0f3b634', IMG.tejido_hueso, IMG.equipo_rugby],
    colors: [
      { name: 'Azul clubhouse', hex: '#2C4257' },
      { name: 'Verde botella', hex: '#12291F' },
      { name: 'Hueso', hex: '#DBD5C8' }
    ],
    sizes: ['S', 'M', 'L', 'XL', 'XXL'],
    tagline: 'Del vestuario a la mesa larga.',
    story: 'Piqué de algodón más liviano que la camiseta de juego, pensado para el after. Cuello que no se dobla ni después de la tercera cerveza.',
    details: [
      'Piqué de algodón 240 g/m²',
      'Cuello tejido con refuerzo interno',
      'Botonera de dos ojales',
      'Faldón trasero levemente extendido',
      'Corte regular'
    ]
  },
  {
    id: 'manga-larga-cal',
    name: 'Manga Larga Cal',
    collection: 'clasicas',
    category: 'Camisetas',
    price: 152000,
    images: ['1652107983841-53be490777ce', IMG.tejido_blanco, IMG.atletas],
    colors: [
      { name: 'Cal / Verde', hex: '#F2EFE9' },
      { name: 'Cal / Granate', hex: '#EDE8DE' }
    ],
    sizes: ['S', 'M', 'L', 'XL', 'XXL'],
    tagline: 'La línea de cal, puesta.',
    story: 'Blanco de línea de cal con hoop fino de contraste. La manga larga aguanta el invierno y el puño acanalado no se estira.',
    details: [
      'Algodón peinado 330 g/m²',
      'Puño acanalado 2×2 de alta recuperación',
      'Hoop fino de 3 cm',
      'Cuello de sarga contrastante',
      'Costura plana en interior'
    ]
  },
  {
    id: 'entrenamiento-pilar',
    name: 'Entrenamiento Pilar',
    collection: 'clasicas',
    category: 'Camisetas',
    price: 118000,
    images: ['1512299286776-c18be8ed6a1a', IMG.tejido_gris, IMG.pelota_pas],
    colors: [
      { name: 'Gris cantera', hex: '#6B7570' },
      { name: 'Verde botella', hex: '#12291F' }
    ],
    sizes: ['S', 'M', 'L', 'XL', 'XXL'],
    tagline: 'Para el que empuja.',
    story: 'Camiseta de entrenamiento con refuerzo de hombro y espalda: las dos zonas que revienta un pilar en la primera temporada. Más liviana, igual de terca.',
    details: [
      'Algodón/poliéster 280 g/m² de secado rápido',
      'Refuerzo de hombro y omóplato en doble capa',
      'Cuello redondo reforzado con cinta',
      'Corte amplio para movilidad',
      'Número de puesto opcional'
    ]
  },
  {
    id: 'capitan-no6',
    name: 'Capitán No. 6',
    collection: 'clasicas',
    category: 'Camisetas',
    price: 158000,
    images: ['1574618471715-61c6b64aaf31', IMG.tejido_marron, IMG.postes],
    colors: [
      { name: 'Verde botella / Bronce', hex: '#12291F' },
      { name: 'Negro / Bronce', hex: '#1A1A18' }
    ],
    sizes: ['S', 'M', 'L', 'XL'],
    badge: 'Bronce',
    tagline: 'El seis lleva la banda.',
    story: 'La única camiseta de la línea permanente con detalle en bronce. El seis es el que ordena el line, el que habla con el referí, el que no se calla. Se merece el metal.',
    details: [
      'Algodón peinado 330 g/m²',
      'Número 6 bordado en hilo de bronce',
      'Banda de capitán tejida en la manga izquierda',
      'Cuello de sarga con vivo de bronce',
      'Producción limitada por temporada'
    ]
  },

  /* ============ PANTALONES Y SHORTS ============ */
  {
    id: 'short-de-juego',
    name: 'Short de Juego',
    collection: 'campo',
    category: 'Shorts',
    price: 86000,
    images: ['1574618519056-4f25ec2711f4', IMG.pasto, IMG.tejido_gris],
    colors: [
      { name: 'Verde botella', hex: '#12291F' },
      { name: 'Negro', hex: '#1A1A18' },
      { name: 'Cal', hex: '#F2EFE9' }
    ],
    sizes: ['28', '30', '32', '34', '36', '38'],
    featured: true,
    tagline: 'Triple costura donde importa.',
    story: 'El short que probamos durante dos temporadas con un club de Buenos Aires antes de venderlo. Volvió sin romperse. Recién ahí lo pusimos a la venta.',
    details: [
      'Sarga de algodón 280 g/m²',
      'Triple costura en entrepierna y tiro',
      'Cintura elástica con cordón de algodón encerado',
      'Dos bolsillos laterales con refuerzo de esquina',
      'Largo 42 cm, corte de juego'
    ]
  },
  {
    id: 'short-clubhouse',
    name: 'Short Clubhouse',
    collection: 'campo',
    category: 'Shorts',
    price: 79000,
    images: ['1779488401655-cf246bdbcfd0', IMG.tejido_hueso, IMG.equipo_rugby],
    colors: [
      { name: 'Caqui', hex: '#8A7F63' },
      { name: 'Marino', hex: '#243447' },
      { name: 'Verde botella', hex: '#12291F' }
    ],
    sizes: ['28', '30', '32', '34', '36', '38'],
    tagline: 'Después del partido, antes del asado.',
    story: 'Más largo que el de juego y con bolsillo trasero con botón. Pensado para el que se cambió pero no se fue del club.',
    details: [
      'Sarga de algodón 260 g/m² prelavada',
      'Largo 48 cm',
      'Bolsillo trasero con cierre de botón',
      'Cintura elástica parcial con pasadores',
      'Escudo bordado en pierna izquierda'
    ]
  },
  {
    id: 'cargo-vestuario',
    name: 'Cargo Vestuario',
    collection: 'campo',
    category: 'Pantalones',
    price: 142000,
    images: ['1785926262431-ad6a88990c2e', IMG.tejido_negro, IMG.postes],
    colors: [
      { name: 'Verde oliva', hex: '#4A503C' },
      { name: 'Negro', hex: '#1A1A18' }
    ],
    sizes: ['28', '30', '32', '34', '36', '38'],
    tagline: 'Seis bolsillos, cero explicaciones.',
    story: 'Copiado del pantalón que usaba el utilero de Los Cardos, que necesitaba llevar tacos de repuesto, cinta, vendas y un cortaplumas al mismo tiempo.',
    details: [
      'Sarga de algodón 320 g/m²',
      'Seis bolsillos, dos con fuelle lateral',
      'Rodilla articulada con pinza',
      'Dobladillo ajustable con cordón interno',
      'Botón metálico grabado'
    ]
  },
  {
    id: 'jogger-tercer-tiempo',
    name: 'Jogger Tercer Tiempo',
    collection: 'campo',
    category: 'Pantalones',
    price: 119000,
    images: ['1587249247014-079373c40427', IMG.tejido_gris, IMG.buzo_gris],
    colors: [
      { name: 'Gris cantera', hex: '#6B7570' },
      { name: 'Verde botella', hex: '#12291F' },
      { name: 'Bordó', hex: '#6E1B22' }
    ],
    sizes: ['S', 'M', 'L', 'XL', 'XXL'],
    tagline: 'Frisa perchada del lado de adentro.',
    story: 'Frisa de algodón perchada a mano, no con cepillo industrial: por eso queda irregular y por eso no se apelmaza después del quinto lavado.',
    details: [
      'Frisa de algodón 380 g/m², perchado manual',
      'Puño acanalado en tobillo',
      'Bolsillo trasero con ojal de ventilación',
      'Cordón plano de algodón con herrajes de metal',
      'Costura plana en interior de pierna'
    ]
  },
  {
    id: 'short-wing',
    name: 'Short Wing',
    collection: 'campo',
    category: 'Shorts',
    price: 72000,
    images: ['1602190420103-683df5093e86', IMG.pasto, IMG.tejido_blanco],
    colors: [
      { name: 'Negro', hex: '#1A1A18' },
      { name: 'Cal', hex: '#F2EFE9' }
    ],
    sizes: ['28', '30', '32', '34', '36'],
    tagline: 'Liviano. El wing no empuja.',
    story: 'El short más corto y liviano de la línea. El wing corre ochenta metros por partido y no mete la cabeza en ningún lado: no necesita el peso.',
    details: [
      'Sarga liviana de algodón 200 g/m²',
      'Largo 38 cm',
      'Cintura elástica completa',
      'Bolsillos laterales sin fuelle',
      'Secado rápido'
    ]
  },

  /* ============ BUZOS Y CAMPERAS ============ */
  {
    id: 'buzo-formacion',
    name: 'Buzo Formación',
    collection: 'abrigo',
    category: 'Buzos',
    price: 168000,
    images: ['1614214191247-5b2d3a734f1b', IMG.tejido_gris, IMG.reflectores],
    colors: [
      { name: 'Gris cantera', hex: '#6B7570' },
      { name: 'Verde botella', hex: '#12291F' },
      { name: 'Negro', hex: '#1A1A18' }
    ],
    sizes: ['S', 'M', 'L', 'XL', 'XXL'],
    featured: true,
    tagline: 'Capucha de doble capa, cordón encerado.',
    story: 'La capucha lleva doble capa de frisa porque una sola no tapa el viento de una cancha vacía a las siete de la tarde en junio. Lo aprendimos a la mala.',
    details: [
      'Frisa de algodón 420 g/m²',
      'Capucha de doble capa forrada',
      'Cordón de algodón encerado con herrajes de bronce',
      'Bolsillo canguro con refuerzo de esquina',
      'Puño y cintura acanalados 2×2'
    ]
  },
  {
    id: 'buzo-1987',
    name: 'Buzo Cuello Redondo 1987',
    collection: 'abrigo',
    category: 'Buzos',
    price: 155000,
    images: ['1620799140188-3b2a02fd9a77', IMG.tejido_hueso, IMG.pelota_cuero],
    colors: [
      { name: 'Hueso', hex: '#DBD5C8' },
      { name: 'Bordó', hex: '#6E1B22' },
      { name: 'Verde botella', hex: '#12291F' }
    ],
    sizes: ['S', 'M', 'L', 'XL', 'XXL'],
    badge: 'Archivo',
    tagline: 'El buzo del galpón de Ayacucho.',
    story: 'Reproducción del buzo que Anselmi le hacía a los socios fundadores. Lleva el "V" de refuerzo en el cuello, un detalle que se dejó de hacer en los noventa porque encarecía la pieza.',
    details: [
      'Frisa de algodón 420 g/m²',
      'Refuerzo en V en el cuello, patrón 1987',
      'Escudo bordado en hilo grueso',
      'Costura lateral sin cierre (tejido tubular)',
      'Puño y cintura acanalados'
    ]
  },
  {
    id: 'rompeviento-linea',
    name: 'Rompeviento Línea',
    collection: 'abrigo',
    category: 'Camperas',
    price: 215000,
    images: ['1615397587950-3cbb55f95b77', IMG.reflectores, IMG.tejido_blanco],
    colors: [
      { name: 'Cal', hex: '#F2EFE9' },
      { name: 'Verde botella', hex: '#12291F' }
    ],
    sizes: ['S', 'M', 'L', 'XL', 'XXL'],
    tagline: 'Se guarda en su propio bolsillo.',
    story: 'Nailon con recubrimiento mate — nada de brillo de chaleco reflectivo. Se pliega dentro del bolsillo del pecho y entra en un bolso de mano.',
    details: [
      'Nailon ripstop con recubrimiento mate',
      'Costuras selladas en hombro y capucha',
      'Se pliega dentro del bolsillo pectoral',
      'Capucha ajustable con tanka interna',
      'Ventilación en axila con ojales'
    ]
  },
  {
    id: 'acolchada-banco',
    name: 'Acolchada Banco',
    collection: 'abrigo',
    category: 'Camperas',
    price: 289000,
    images: ['1614188443402-8b9bf8dc7f97', IMG.reflectores, IMG.tejido_negro],
    colors: [
      { name: 'Negro', hex: '#1A1A18' },
      { name: 'Verde botella', hex: '#12291F' }
    ],
    sizes: ['S', 'M', 'L', 'XL', 'XXL'],
    badge: 'Bronce',
    featured: true,
    tagline: 'Noventa minutos sentado en el frío.',
    story: 'Diseñada con los suplentes en mente: la única gente del estadio que se congela sin moverse. Relleno de 200 g y largo que tapa cuando estás sentado.',
    details: [
      'Relleno sintético 200 g, canaleta horizontal',
      'Exterior de nailon con acabado encerado',
      'Largo extendido — cubre sentado',
      'Bolsillos internos de polar',
      'Cierre principal de doble carro con tapeta'
    ]
  },
  {
    id: 'media-cremallera-apertura',
    name: 'Media Cremallera Apertura',
    collection: 'abrigo',
    category: 'Buzos',
    price: 172000,
    images: ['1611817757591-c3f345024273', IMG.tejido_marron, IMG.postes],
    colors: [
      { name: 'Gris cantera', hex: '#6B7570' },
      { name: 'Marino', hex: '#243447' },
      { name: 'Verde botella', hex: '#12291F' }
    ],
    sizes: ['S', 'M', 'L', 'XL', 'XXL'],
    tagline: 'El diez decide. También cómo abrigarse.',
    story: 'Cremallera de bronce macizo hasta el esternón. Abierta es un cuello suelto, cerrada tapa hasta el mentón. Es la única prenda de la línea que hace dos cosas.',
    details: [
      'Frisa de algodón 400 g/m²',
      'Cremallera de bronce macizo con tirador grabado',
      'Cuello alto con forro de polar',
      'Codo reforzado en doble capa',
      'Puño y cintura acanalados 2×2'
    ]
  },
  {
    id: 'coach-reflector',
    name: 'Campera Coach Reflector',
    collection: 'abrigo',
    category: 'Camperas',
    price: 248000,
    images: ['1680292783974-a9a336c10366', IMG.reflectores, IMG.atletas],
    colors: [
      { name: 'Negro', hex: '#1A1A18' },
      { name: 'Verde botella', hex: '#12291F' }
    ],
    sizes: ['S', 'M', 'L', 'XL', 'XXL'],
    tagline: 'Botones a presión. Como corresponde.',
    story: 'La campera del entrenador: botones a presión que se abren de un tirón, forro de tartán y bolsillos donde entra una planilla doblada en cuatro.',
    details: [
      'Algodón encerado 380 g/m²',
      'Botones a presión de bronce',
      'Forro de tartán tejido en telar',
      'Bolsillos de parche con solapa',
      'Espalda con fuelle de acción'
    ]
  },

  /* ============ ACCESORIOS ============ */
  {
    id: 'gorra-escudo',
    name: 'Gorra Escudo',
    collection: 'accesorios',
    category: 'Gorras',
    price: 48000,
    images: ['1691256676359-20e5c6d4bc92', IMG.tejido_blanco, IMG.pasto],
    colors: [
      { name: 'Cal', hex: '#F2EFE9' },
      { name: 'Verde botella', hex: '#12291F' },
      { name: 'Bordó', hex: '#6E1B22' }
    ],
    sizes: ['Único'],
    tagline: 'Visera curva, no plana.',
    story: 'Seis paneles de sarga de algodón con el escudo bordado en relieve. Visera curva de fábrica: no hay que domarla.',
    details: [
      'Sarga de algodón, seis paneles',
      'Escudo bordado en relieve, 8.400 puntadas',
      'Visera curva preformada',
      'Cierre de hebilla metálica grabada',
      'Cinta interior de algodón absorbente'
    ]
  },
  {
    id: 'trucker-hoop',
    name: 'Trucker Hoop',
    collection: 'accesorios',
    category: 'Gorras',
    price: 45000,
    images: ['1678721938524-1a3ee398de2a', IMG.tejido_gris, IMG.atletas],
    colors: [
      { name: 'Negro / Cal', hex: '#1A1A18' },
      { name: 'Verde / Cal', hex: '#12291F' }
    ],
    sizes: ['Único'],
    tagline: 'Malla atrás. Verano de cancha.',
    story: 'Frente de sarga, espalda de malla y el hoop cruzando el panel delantero. La única gorra de la línea con la franja puesta.',
    details: [
      'Frente de sarga, trasera de malla transpirable',
      'Hoop tejido en panel frontal',
      'Cierre a presión regulable',
      'Visera curva',
      'Etiqueta tejida en el lateral'
    ]
  },
  {
    id: 'medias-de-juego',
    name: 'Medias de Juego',
    collection: 'accesorios',
    category: 'Medias',
    price: 28000,
    images: [IMG.tejido_gris, IMG.tejido_rayas, IMG.pasto],
    colors: [
      { name: 'Verde / Cal', hex: '#12291F' },
      { name: 'Negro / Bordó', hex: '#1A1A18' },
      { name: 'Bordó / Cal', hex: '#6E1B22' }
    ],
    sizes: ['38-40', '41-43', '44-46'],
    tagline: 'Puño que no se cae en el segundo tiempo.',
    story: 'Lana merino con nailon en talón y puntera. El puño lleva elástico doble porque una media caída es lo único que hace ver mal a un equipo bien vestido.',
    details: [
      'Lana merino 70% / nailon 25% / elastano 5%',
      'Talón y puntera reforzados',
      'Puño con elástico doble de alta recuperación',
      'Franjas tejidas, no teñidas',
      'Se vende por par'
    ]
  },
  {
    id: 'bolso-vestuario',
    name: 'Bolso de Vestuario',
    collection: 'accesorios',
    category: 'Bolsos',
    price: 135000,
    images: ['1511301813671-6283d5fba583', IMG.pelota_cuero, IMG.postes],
    colors: [
      { name: 'Lona verde / Cuero', hex: '#4A503C' },
      { name: 'Lona negra / Cuero', hex: '#1A1A18' }
    ],
    sizes: ['Único'],
    badge: 'Cuero',
    tagline: 'Lona de 18 onzas y cuero de vaqueta.',
    story: 'Base de cuero de vaqueta curtido al vegetal para que apoye en el piso del vestuario sin arruinarse. Se pone lindo con los años, no feo.',
    details: [
      'Lona de algodón 18 oz, base de cuero vacuno',
      'Curtido vegetal — desarrolla pátina',
      'Compartimento inferior ventilado para botines',
      'Correa de hombro desmontable y regulable',
      'Herrajes de bronce macizo'
    ]
  },
  {
    id: 'pelota-heritage',
    name: 'Pelota de Cuero Heritage',
    collection: 'accesorios',
    category: 'Objetos',
    price: 98000,
    images: [IMG.pelota_cuero, IMG.pelota_det, IMG.pelota_mano],
    colors: [{ name: 'Cuero natural', hex: '#8A6A45' }],
    sizes: ['Talle 5'],
    badge: 'Cuero',
    featured: true,
    tagline: 'Cosida a mano. Cuatro paneles.',
    story: 'No es para jugar: es para tener. Cuatro paneles de cuero cosidos a mano con hilo encerado, cordón de cuero en la válvula y el escudo grabado a fuego.',
    details: [
      'Cuero vacuno curtido al vegetal',
      'Cuatro paneles cosidos a mano con hilo encerado',
      'Cordón de cuero en válvula, estilo 1930',
      'Escudo SCRUM grabado a fuego',
      'Incluye soporte de madera de guatambú'
    ]
  },
  {
    id: 'bufanda-de-club',
    name: 'Bufanda de Club',
    collection: 'accesorios',
    category: 'Bufandas',
    price: 62000,
    images: [IMG.tejido_color, IMG.tejido_marron, IMG.postes],
    colors: [
      { name: 'Verde / Bordó / Cal', hex: '#12291F' },
      { name: 'Negro / Bronce', hex: '#1A1A18' }
    ],
    sizes: ['180 cm'],
    tagline: 'Uno ochenta de lana. Como debe ser.',
    story: 'Tejida en telar en Trelew con lana de oveja patagónica. Un metro ochenta, con fleco anudado a mano y el año de fundación tejido en un extremo.',
    details: [
      'Lana de oveja patagónica 100%',
      'Tejida en telar en Trelew, Chubut',
      '180 × 22 cm, fleco anudado a mano',
      '"1987" tejido en el extremo',
      'Franjas tejidas en ambas caras'
    ]
  },
  {
    id: 'gorro-invierno',
    name: 'Gorro de Lana Invierno',
    collection: 'accesorios',
    category: 'Gorros',
    price: 42000,
    images: ['1737666636073-f15d9762cf83', IMG.tejido_negro, IMG.reflectores],
    colors: [
      { name: 'Negro', hex: '#1A1A18' },
      { name: 'Verde botella', hex: '#12291F' },
      { name: 'Hueso', hex: '#DBD5C8' }
    ],
    sizes: ['Único'],
    tagline: 'Doblez ancho. Tapa las orejas de verdad.',
    story: 'Punto acanalado grueso con doblez de siete centímetros. Probado en la tribuna de un partido de julio en Bariloche, que es el único test que nos importa.',
    details: [
      'Lana merino 100%, punto acanalado grueso',
      'Doblez de 7 cm — cubre las orejas',
      'Etiqueta tejida en el doblez',
      'Sin pompón, por decisión',
      'Lavable a mano en agua fría'
    ]
  }
];

/* ---------- Journal ---------- */
const JOURNAL = [
  {
    id: 'la-linea-de-cal',
    kicker: 'Ensayo',
    title: 'La línea de cal no se pisa',
    excerpt: 'Sobre por qué el rugby sigue siendo uno de los pocos deportes donde el árbitro se llama "señor" y nadie discute. Una lectura del código no escrito desde el vestuario.',
    author: 'Malena Ferreyra',
    date: '12 de agosto, 2026',
    read: '8 min',
    image: '1509928015542-fcc9b3bcd048'
  },
  {
    id: 'trescientos-veinte-gramos',
    kicker: 'Oficio',
    title: 'Trescientos veinte gramos',
    excerpt: 'Fuimos a la tejeduría de Pérez, Santa Fe, donde ocho máquinas de 1970 siguen produciendo el algodón de nuestras camisetas. Nadie ahí usa la palabra "artesanal".',
    author: 'Tomás Bruzzone',
    date: '29 de julio, 2026',
    read: '12 min',
    image: '1688111421205-a0a85415b224'
  },
  {
    id: 'el-tercer-tiempo',
    kicker: 'Cultura',
    title: 'El tercer tiempo es el partido',
    excerpt: 'Ochenta minutos de golpes y después una mesa larga con el rival. Crónica de una tradición que ninguna otra disciplina logró copiar sin que suene falso.',
    author: 'Malena Ferreyra',
    date: '3 de julio, 2026',
    read: '10 min',
    image: '1550995694-3f5f4a7e1bd2'
  },
  {
    id: 'archivo-1912',
    kicker: 'Archivo',
    title: 'Cómo se reconstruye una camiseta de 1912',
    excerpt: 'Sin patrones, sin fotos en color y con una sola pieza sobreviviente guardada en una caja de zapatos. El proceso completo de la reedición Rosario 1912.',
    author: 'Ricardo Anselmi (h)',
    date: '18 de junio, 2026',
    read: '15 min',
    image: '1732464517792-7385024242a6'
  },
  {
    id: 'numeros-que-significan',
    kicker: 'Ensayo',
    title: 'Números que todavía significan algo',
    excerpt: 'En rugby el 10 no es una preferencia: es un puesto, una responsabilidad y casi un carácter. Contra la moda de los dorsales arbitrarios.',
    author: 'Tomás Bruzzone',
    date: '2 de junio, 2026',
    read: '7 min',
    image: '1631021825693-64017b6067c1'
  },
  {
    id: 'barro-de-julio',
    kicker: 'Fotografía',
    title: 'Barro de julio',
    excerpt: 'Cuatro fines de semana siguiendo al plantel de un club de ascenso del interior. Sin plata, sin público y con la mejor tercera línea que vimos en años.',
    author: 'Estudio Anselmi',
    date: '14 de mayo, 2026',
    read: '5 min',
    image: '1496224027003-38fc92be458c'
  }
];

/* ---------- Historia ---------- */
const TIMELINE = [
  { year: '1987', title: 'El galpón de Ayacucho', text: 'Ricardo Anselmi teje cuarenta camisetas para Los Cardos, un club de Rosario que no tenía presupuesto para uniformes. Le pagan en asados.' },
  { year: '1994', title: 'La primera tejeduría', text: 'SCRUM compra ocho máquinas circulares de segunda mano en Pérez, Santa Fe. Siete de ellas siguen funcionando hoy.' },
  { year: '2003', title: 'El archivo', text: 'Un socio dona una camiseta de 1912 guardada en una caja de zapatos. Es el primer objeto del archivo, que hoy tiene 340 piezas catalogadas.' },
  { year: '2011', title: 'Retro Heritage', text: 'Primera reedición de archivo. Se agota en once días y obliga a duplicar la producción de la tejeduría.' },
  { year: '2018', title: 'Fuera de la cancha', text: 'La marca entra en lifestyle sin salir del rugby: buzos, camperas y accesorios con el mismo criterio de construcción que la camiseta de juego.' },
  { year: '2026', title: 'Treinta y nueve temporadas', text: 'Once mil socios, cuatro locales propios y el mismo molde fundacional. Nada se terceriza fuera del país.' }
];

if (typeof module !== 'undefined') module.exports = { PRODUCTS, COLLECTIONS, JOURNAL, TIMELINE, U, IMG };
