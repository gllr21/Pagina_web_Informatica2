// ==========================================================
// VOLTRIX · productos.js (Catálogo ajustado a img/)
// ==========================================================

var CATEGORIAS = {
  procesadores: { nombre: 'Procesadores',    pagina: 'Procesadores.html', descripcion: 'CPUs AMD Ryzen e Intel Core para gaming y trabajo.' },
  graficas:     { nombre: 'Tarjetas gráficas', pagina: 'Graficas.html',     descripcion: 'GPUs NVIDIA GeForce y AMD Radeon de última generación.' },
  placas:       { nombre: 'Placas base',     pagina: 'Placas.html',       descripcion: 'Placas ATX y Micro-ATX con chipsets AM4, AM5 y LGA1700.' },
  equipos:      { nombre: 'PCs y cajas',     pagina: 'Catalogo.html',     descripcion: 'Equipos montados y torres gaming con buen flujo de aire.' },
  ram:          { nombre: 'Memoria RAM',     pagina: 'RAM.html',          descripcion: 'Kits DDR4 y DDR5 de baja latencia y alta frecuencia.' },
  perifericos:  { nombre: 'Periféricos',     pagina: 'Perifericos.html',  descripcion: 'Ratones gaming y teclados mecánicos para competitivos.' }
};

var DESTACADOS = ['cpu-01', 'gpu-01', 'ram-01', 'teclado-01'];

var PRODUCTOS = [
  // ---------- PROCESADORES (cpu-01 .. cpu-06) ----------
  {
    id: 'cpu-01',
    nombre: 'AMD Ryzen 7 5700X 3.4 GHz',
    categoria: 'procesadores',
    marca: 'AMD',
    precio: 159.90,
    antes: 199.00,
    stock: 18,
    nota: 4.9,
    opiniones: 342,
    descripcion: 'Procesador de 8 núcleos y 16 hilos con arquitectura Zen 3 y bajo consumo (65W TDP), ideal para gaming competitivo.',
    specs: [
      ['Socket', 'AM4'],
      ['Núcleos / Hilos', '8 / 16'],
      ['Frecuencia Turbo', '4.6 GHz']
    ]
  },
  {
    id: 'cpu-02',
    nombre: 'AMD Ryzen 5 7600X 4.7 GHz',
    categoria: 'procesadores',
    marca: 'AMD',
    precio: 214.90,
    antes: null,
    stock: 7,
    nota: 4.8,
    opiniones: 189,
    descripcion: 'Arquitectura Zen 4 en plataforma AM5 con soporte para memoria DDR5 y gráficos integrados Radeon.',
    specs: [
      ['Socket', 'AM5'],
      ['Núcleos / Hilos', '6 / 12'],
      ['Frecuencia Turbo', '5.3 GHz']
    ]
  },
  {
    id: 'cpu-03',
    nombre: 'Intel Core i5-14600KF 3.5 GHz',
    categoria: 'procesadores',
    marca: 'Intel',
    precio: 269.00,
    antes: 319.00,
    stock: 12,
    nota: 4.7,
    opiniones: 124,
    descripcion: '14 núcleos híbridos (6 P-Cores + 8 E-Cores) pensados para exprimir GPUs exigentes.',
    specs: [
      ['Socket', 'LGA 1700'],
      ['Núcleos / Hilos', '14 / 20'],
      ['Frecuencia Turbo', '5.3 GHz']
    ]
  },
  {
    id: 'cpu-04',
    nombre: 'Intel Core i7-14700K 3.4 GHz',
    categoria: 'procesadores',
    marca: 'Intel',
    precio: 389.00,
    antes: 439.00,
    stock: 5,
    nota: 4.8,
    opiniones: 94,
    descripcion: '20 núcleos totales para multitarea pesada, streaming y altos fotogramas en títulos competitivos.',
    specs: [
      ['Socket', 'LGA 1700'],
      ['Núcleos / Hilos', '20 / 28'],
      ['Frecuencia Turbo', '5.6 GHz']
    ]
  },
  {
    id: 'cpu-05',
    nombre: 'AMD Ryzen 5 5600X 3.7 GHz',
    categoria: 'procesadores',
    marca: 'AMD',
    precio: 129.90,
    antes: 159.00,
    stock: 24,
    nota: 4.9,
    opiniones: 615,
    descripcion: 'Clásico infalible en AM4 de 6 núcleos y 12 hilos con excelente relación rendimiento/precio.',
    specs: [
      ['Socket', 'AM4'],
      ['Núcleos / Hilos', '6 / 12'],
      ['Frecuencia Turbo', '4.6 GHz']
    ]
  },
  {
    id: 'cpu-06',
    nombre: 'AMD Ryzen 9 7900X 4.7 GHz',
    categoria: 'procesadores',
    marca: 'AMD',
    precio: 419.00,
    antes: null,
    stock: 6,
    nota: 4.9,
    opiniones: 78,
    descripcion: '12 núcleos y 24 hilos en AM5 para renderizado, compilación y sesiones exigentes.',
    specs: [
      ['Socket', 'AM5'],
      ['Núcleos / Hilos', '12 / 24'],
      ['Frecuencia Turbo', '5.6 GHz']
    ]
  },

  // ---------- TARJETAS GRÁFICAS (gpu-01 .. gpu-06) ----------
  {
    id: 'gpu-01',
    nombre: 'Sapphire Pulse AMD Radeon RX 7600 8GB GDDR6',
    categoria: 'graficas',
    marca: 'AMD',
    precio: 269.90,
    antes: 299.90,
    stock: 9,
    nota: 4.7,
    opiniones: 98,
    descripcion: 'Tarjeta gráfica de doble ventilador optimizada para jugar a 1080p con gran fluidez.',
    specs: [
      ['Memoria', '8 GB GDDR6'],
      ['Interfaz', 'PCIe 4.0 x8'],
      ['Fuente recomendada', '550 W']
    ]
  },
  {
    id: 'gpu-02',
    nombre: 'MSI GeForce RTX 4060 Ventus 2X Black OC 8GB',
    categoria: 'graficas',
    marca: 'NVIDIA',
    precio: 309.00,
    antes: null,
    stock: 15,
    nota: 4.8,
    opiniones: 215,
    descripcion: 'Arquitectura Ada Lovelace con DLSS 3 y consumo muy ajustado para fuentes de 550W-650W.',
    specs: [
      ['Memoria', '8 GB GDDR6'],
      ['Boost Clock', '2505 MHz'],
      ['Consumo', '115 W']
    ]
  },
  {
    id: 'gpu-03',
    nombre: 'XFX Speedster QICK 319 Radeon RX 6750 XT 12GB',
    categoria: 'graficas',
    marca: 'AMD',
    precio: 349.90,
    antes: 399.00,
    stock: 4,
    nota: 4.9,
    opiniones: 164,
    descripcion: '12 GB de VRAM y disipador de triple ventilador para dar el salto a 1440p.',
    specs: [
      ['Memoria', '12 GB GDDR6'],
      ['Bus', '192-bit'],
      ['Fuente recomendada', '650 W']
    ]
  },
  {
    id: 'gpu-04',
    nombre: 'Gigabyte GeForce RTX 4060 Ti WINDFORCE OC 8GB',
    categoria: 'graficas',
    marca: 'NVIDIA',
    precio: 389.00,
    antes: 429.00,
    stock: 11,
    nota: 4.7,
    opiniones: 132,
    descripcion: 'Mayor ancho de banda y rendimiento extra en 1080p/1440p con refrigeración WINDFORCE.',
    specs: [
      ['Memoria', '8 GB GDDR6'],
      ['Boost Clock', '2580 MHz'],
      ['Fuente recomendada', '550 W']
    ]
  },
  {
    id: 'gpu-05',
    nombre: 'ASUS Dual Radeon RX 7700 XT OC Edition 12GB',
    categoria: 'graficas',
    marca: 'AMD',
    precio: 419.90,
    antes: null,
    stock: 8,
    nota: 4.8,
    opiniones: 67,
    descripcion: '12 GB GDDR6 y diseño de doble ventilador con rodamientos duales.',
    specs: [
      ['Memoria', '12 GB GDDR6'],
      ['Interfaz', 'PCIe 4.0 x16'],
      ['Fuente recomendada', '700 W']
    ]
  },
  {
    id: 'gpu-06',
    nombre: 'MSI GeForce RTX 4070 SUPER Gaming X Slim 12GB',
    categoria: 'graficas',
    marca: 'NVIDIA',
    precio: 599.00,
    antes: 649.00,
    stock: 3,
    nota: 4.9,
    opiniones: 151,
    descripcion: 'Rendimiento sobrado en 1440p con formato estilizado y disipación Tri Frozr 3.',
    specs: [
      ['Memoria', '12 GB GDDR6X'],
      ['Boost Clock', '2655 MHz'],
      ['Fuente recomendada', '650 W']
    ]
  },

  // ---------- PLACAS BASE (mb-01 .. mb-06) ----------
  {
    id: 'mb-01',
    nombre: 'Gigabyte B550M K Micro-ATX',
    categoria: 'placas',
    marca: 'Gigabyte',
    precio: 84.90,
    antes: 99.00,
    stock: 22,
    nota: 4.6,
    opiniones: 143,
    descripcion: 'Placa Micro-ATX para procesadores AM4 con doble ranura M.2 NVMe y 4 slots DDR4.',
    specs: [
      ['Socket', 'AM4'],
      ['Formato', 'Micro-ATX'],
      ['Memoria', '4x DDR4']
    ]
  },
  {
    id: 'mb-02',
    nombre: 'MSI B650 Gaming Plus WiFi',
    categoria: 'placas',
    marca: 'MSI',
    precio: 169.90,
    antes: null,
    stock: 11,
    nota: 4.8,
    opiniones: 87,
    descripcion: 'Placa ATX para Ryzen AM5 con Wi-Fi 6E, Bluetooth 5.3 y disipadores VRM.',
    specs: [
      ['Socket', 'AM5'],
      ['Formato', 'ATX'],
      ['Memoria', '4x DDR5']
    ]
  },
  {
    id: 'mb-03',
    nombre: 'ASUS TUF GAMING B550-PLUS WIFI II',
    categoria: 'placas',
    marca: 'ASUS',
    precio: 139.90,
    antes: 159.90,
    stock: 9,
    nota: 4.8,
    opiniones: 204,
    descripcion: 'Construcción reforzada TUF para AM4 con Wi-Fi 6, PCIe 4.0 y excelente VRM.',
    specs: [
      ['Socket', 'AM4'],
      ['Formato', 'ATX'],
      ['Conectividad', 'Wi-Fi 6 + 2.5G LAN']
    ]
  },
  {
    id: 'mb-04',
    nombre: 'Gigabyte B760M DS3H DDR4',
    categoria: 'placas',
    marca: 'Gigabyte',
    precio: 109.90,
    antes: null,
    stock: 16,
    nota: 4.6,
    opiniones: 73,
    descripcion: 'Base económica y sólida para Intel LGA 1700 aprovechando memorias DDR4.',
    specs: [
      ['Socket', 'LGA 1700'],
      ['Formato', 'Micro-ATX'],
      ['Memoria', '4x DDR4']
    ]
  },
  {
    id: 'mb-05',
    nombre: 'NZXT N7 B650E White',
    categoria: 'placas',
    marca: 'NZXT',
    precio: 279.00,
    antes: 319.00,
    stock: 5,
    nota: 4.7,
    opiniones: 41,
    descripcion: 'Cubierta metálica limpia en blanco para builds ordenados en plataforma AM5.',
    specs: [
      ['Socket', 'AM5'],
      ['Formato', 'ATX'],
      ['Memoria', '4x DDR5']
    ]
  },
  {
    id: 'mb-06',
    nombre: 'MSI MAG Z790 Tomahawk WiFi',
    categoria: 'placas',
    marca: 'MSI',
    precio: 239.90,
    antes: null,
    stock: 7,
    nota: 4.9,
    opiniones: 112,
    descripcion: 'Placa Z790 de gama alta para procesadores Intel K con soporte DDR5 y Wi-Fi 6E.',
    specs: [
      ['Socket', 'LGA 1700'],
      ['Formato', 'ATX'],
      ['Chipset', 'Intel Z790']
    ]
  },

  // ---------- EQUIPOS / TORRES (pc-01 .. pc-06) ----------
  {
    id: 'pc-01',
    nombre: 'Voltrix Pulse R5 · Ryzen 5 5600X / RX 7600 / 32GB',
    categoria: 'equipos',
    marca: 'Voltrix',
    precio: 789.00,
    antes: 869.00,
    stock: 6,
    nota: 4.8,
    opiniones: 54,
    descripcion: 'Equipo equilibrado listo para 1080p competitivo y creador de contenido.',
    specs: [
      ['CPU / GPU', 'R5 5600X / RX 7600'],
      ['RAM', '32 GB DDR4 3200 MHz'],
      ['Almacenamiento', '1 TB NVMe PCIe 4.0']
    ]
  },
  {
    id: 'pc-02',
    nombre: 'Voltrix Vortex R7 · Ryzen 7 5700X / RTX 4060 / 32GB',
    categoria: 'equipos',
    marca: 'Voltrix',
    precio: 949.00,
    antes: null,
    stock: 4,
    nota: 4.9,
    opiniones: 38,
    descripcion: 'Configuración afinada con 8 núcleos y DLSS 3 para exprimir monitores de altos Hz.',
    specs: [
      ['CPU / GPU', 'R7 5700X / RTX 4060'],
      ['RAM', '32 GB DDR4 3200 MHz'],
      ['Almacenamiento', '1 TB NVMe PCIe 4.0']
    ]
  },
  {
    id: 'pc-03',
    nombre: 'Voltrix Phantom AM5 · Ryzen 5 7600X / RX 7700 XT / 32GB',
    categoria: 'equipos',
    marca: 'Voltrix',
    precio: 1149.00,
    antes: 1249.00,
    stock: 3,
    nota: 4.9,
    opiniones: 29,
    descripcion: 'Plataforma AM5 con memoria DDR5 y 12 GB de VRAM para 1440p sin rodeos.',
    specs: [
      ['CPU / GPU', 'R5 7600X / RX 7700 XT'],
      ['RAM', '32 GB DDR5 6000 MHz'],
      ['Almacenamiento', '1 TB NVMe PCIe 4.0']
    ]
  },
  {
    id: 'pc-04',
    nombre: 'Voltrix Titan i7 · i7-14700K / RTX 4070 SUPER / 32GB',
    categoria: 'equipos',
    marca: 'Voltrix',
    precio: 1599.00,
    antes: null,
    stock: 2,
    nota: 5.0,
    opiniones: 19,
    descripcion: 'Máxima potencia para juegos exigentes, edición y multitarea intensiva.',
    specs: [
      ['CPU / GPU', 'i7-14700K / RTX 4070 S'],
      ['RAM', '32 GB DDR5 6000 MHz'],
      ['Almacenamiento', '2 TB NVMe PCIe 4.0']
    ]
  },
  {
    id: 'pc-05',
    nombre: 'Voltrix Airflow Mesh Tower',
    categoria: 'equipos',
    marca: 'Voltrix',
    precio: 74.90,
    antes: 89.90,
    stock: 19,
    nota: 4.7,
    opiniones: 86,
    descripcion: 'Chasis con frontal mallado y ventiladores incluidos para mantener frescas CPU y GPU.',
    specs: [
      ['Formato placa', 'ATX / Micro-ATX'],
      ['Longitud máx. GPU', '340 mm'],
      ['Ventiladores', '4x 120 mm preinstalados']
    ]
  },
  {
    id: 'pc-06',
    nombre: 'Voltrix Crystal Compact',
    categoria: 'equipos',
    marca: 'Voltrix',
    precio: 84.90,
    antes: null,
    stock: 13,
    nota: 4.8,
    opiniones: 47,
    descripcion: 'Torre compacta con panel lateral de cristal templado y buen enrutamiento de cables.',
    specs: [
      ['Formato placa', 'Micro-ATX / Mini-ITX'],
      ['Altura disipador', '165 mm'],
      ['Bahías SSD', '2x 2.5" + M.2 en placa']
    ]
  },

  // ---------- MEMORIA RAM (ram-01 .. ram-06) ----------
  {
    id: 'ram-01',
    nombre: 'Corsair Vengeance LPX DDR4 3200MHz 32GB (2x16GB) CL16',
    categoria: 'ram',
    marca: 'Corsair',
    precio: 68.90,
    antes: 82.00,
    stock: 30,
    nota: 4.9,
    opiniones: 410,
    descripcion: 'Perfil bajo compatible con disipadores grandes y soporte XMP 2.0.',
    specs: [
      ['Capacidad', '32 GB (2 x 16 GB)'],
      ['Velocidad', '3200 MT/s DDR4'],
      ['Latencia', 'CL16']
    ]
  },
  {
    id: 'ram-02',
    nombre: 'Kingston FURY Beast DDR4 3600MHz 16GB (2x8GB) CL17',
    categoria: 'ram',
    marca: 'Kingston',
    precio: 42.90,
    antes: null,
    stock: 28,
    nota: 4.8,
    opiniones: 275,
    descripcion: 'Kit de 16 GB en doble canal listo para activar XMP en placas DDR4.',
    specs: [
      ['Capacidad', '16 GB (2 x 8 GB)'],
      ['Velocidad', '3600 MT/s DDR4'],
      ['Latencia', 'CL17']
    ]
  },
  {
    id: 'ram-03',
    nombre: 'G.SKILL Ripjaws V DDR4 3200MHz 32GB (2x16GB) CL16',
    categoria: 'ram',
    marca: 'G.SKILL',
    precio: 66.90,
    antes: 74.90,
    stock: 17,
    nota: 4.8,
    opiniones: 193,
    descripcion: 'Módulos DDR4 fiables y con estética sobria para plataformas AM4 y LGA 1700 DDR4.',
    specs: [
      ['Capacidad', '32 GB (2 x 16 GB)'],
      ['Velocidad', '3200 MT/s DDR4'],
      ['Latencia', 'CL16']
    ]
  },
  {
    id: 'ram-04',
    nombre: 'Corsair Vengeance RGB DDR5 6000MHz 32GB (2x16GB) CL30',
    categoria: 'ram',
    marca: 'Corsair',
    precio: 129.90,
    antes: 149.00,
    stock: 10,
    nota: 4.9,
    opiniones: 118,
    descripcion: 'DDR5 a 6000 MT/s con baja latencia CL30 e iluminación RGB direccionable.',
    specs: [
      ['Capacidad', '32 GB (2 x 16 GB)'],
      ['Velocidad', '6000 MT/s DDR5'],
      ['Latencia', 'CL30']
    ]
  },
  {
    id: 'ram-05',
    nombre: 'Kingston FURY Beast DDR5 5600MHz 32GB (2x16GB) CL36',
    categoria: 'ram',
    marca: 'Kingston',
    precio: 109.90,
    antes: null,
    stock: 14,
    nota: 4.7,
    opiniones: 62,
    descripcion: 'Kit DDR5 Plug & Play con perfiles AMD EXPO e Intel XMP 3.0.',
    specs: [
      ['Capacidad', '32 GB (2 x 16 GB)'],
      ['Velocidad', '5600 MT/s DDR5'],
      ['Latencia', 'CL36']
    ]
  },
  {
    id: 'ram-05b',
    nombre: 'Kingston FURY Beast RGB DDR5 6000MHz 32GB (2x16GB) CL36',
    categoria: 'ram',
    marca: 'Kingston',
    precio: 124.90,
    antes: 139.90,
    stock: 8,
    nota: 4.8,
    opiniones: 51,
    descripcion: 'Variante con barra de luz RGB y sincronización mediante software de placa base.',
    specs: [
      ['Capacidad', '32 GB (2 x 16 GB)'],
      ['Velocidad', '6000 MT/s DDR5'],
      ['Latencia', 'CL36']
    ]
  },
  {
    id: 'ram-06',
    nombre: 'G.SKILL Trident Z5 Neo RGB DDR5 6000MHz 32GB (2x16GB) CL30',
    categoria: 'ram',
    marca: 'G.SKILL',
    precio: 134.90,
    antes: null,
    stock: 9,
    nota: 4.9,
    opiniones: 146,
    descripcion: 'Optimizada para AMD EXPO con latencias ajustadas CL30 y acabado bicolor.',
    specs: [
      ['Capacidad', '32 GB (2 x 16 GB)'],
      ['Velocidad', '6000 MT/s DDR5'],
      ['Latencia', 'CL30']
    ]
  },

  // ---------- PERIFÉRICOS (raton, raton-01, raton-03, teclado, teclado-01, teclado-03) ----------
  {
    id: 'raton',
    nombre: 'Ratón Gaming Óptico Ergonomía Clásica 6400 DPI',
    categoria: 'perifericos',
    marca: 'Voltrix',
    precio: 19.90,
    antes: null,
    stock: 35,
    nota: 4.5,
    opiniones: 92,
    descripcion: 'Ratón ligero para uso diario y partidas rápidas sin complicaciones.',
    specs: [
      ['Sensor', 'Óptico hasta 6400 DPI'],
      ['Conexión', 'USB cableado'],
      ['Botones', '6 botones']
    ]
  },
  {
    id: 'raton-01',
    nombre: 'Logitech G203 Lightsync Ratón Gaming 8000 DPI',
    categoria: 'perifericos',
    marca: 'Logitech',
    precio: 24.90,
    antes: 34.90,
    stock: 40,
    nota: 4.8,
    opiniones: 830,
    descripcion: 'Muy popular en shooters por su ligereza (85 g), precisión y respuesta firme.',
    specs: [
      ['Sensor', 'Óptico hasta 8000 DPI'],
      ['Peso', '85 g'],
      ['Iluminación', 'RGB Lightsync']
    ]
  },
  {
    id: 'raton-03',
    nombre: 'Ratón Gaming Ultraligero 12000 DPI',
    categoria: 'perifericos',
    marca: 'Voltrix',
    precio: 39.90,
    antes: 49.90,
    stock: 15,
    nota: 4.7,
    opiniones: 74,
    descripcion: 'Pensado para movimientos amplios a baja sensibilidad con cable flexible.',
    specs: [
      ['Sensor', 'Óptico hasta 12000 DPI'],
      ['Tasa de sondeo', '1000 Hz'],
      ['Botones', '6 programables']
    ]
  },
  {
    id: 'teclado',
    nombre: 'Teclado Mecánico Compacto TKL Switch Red',
    categoria: 'perifericos',
    marca: 'Voltrix',
    precio: 49.90,
    antes: null,
    stock: 21,
    nota: 4.6,
    opiniones: 108,
    descripcion: 'Formato sin teclado numérico para ganar espacio en el escritorio para el ratón.',
    specs: [
      ['Formato', 'TKL (87 teclas)'],
      ['Switches', 'Mecánicos lineales (Red)'],
      ['Anti-ghosting', 'N-Key Rollover']
    ]
  },
  {
    id: 'teclado-01',
    nombre: 'Teclado Mecánico RGB Switches Tactiles',
    categoria: 'perifericos',
    marca: 'Voltrix',
    precio: 59.90,
    antes: 74.90,
    stock: 14,
    nota: 4.8,
    opiniones: 165,
    descripcion: 'Retroiluminación RGB por tecla y chasis metálico para escribir y jugar.',
    specs: [
      ['Switches', 'Mecánicos táctiles'],
      ['Iluminación', 'RGB configurable'],
      ['Conexión', 'USB-C extraíble']
    ]
  },
  {
    id: 'teclado-03',
    nombre: 'Teclado Mecánico Full-Size Silent Switch',
    categoria: 'perifericos',
    marca: 'Voltrix',
    precio: 64.90,
    antes: null,
    stock: 9,
    nota: 4.7,
    opiniones: 58,
    descripcion: 'Distribución completa con pulsación contenida para uso nocturno o estudio.',
    specs: [
      ['Formato', 'Full-Size con pad numérico'],
      ['Switches', 'Mecánicos silenciosos'],
      ['Reposamuñecas', 'Incluido']
    ]
  }
];