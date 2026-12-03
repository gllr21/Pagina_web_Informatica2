// ==========================================================
// VOLTRIX · productos.js
// Aquí viven SOLO los datos. Para añadir o cambiar un producto, edita esta lista.
// La foto de cada producto se busca en: img/<id>.jpg  (ej. img/cpu-01.jpg)
// ==========================================================

var CATEGORIAS = {
  procesadores:   { nombre: 'Procesadores',     pagina: 'Procesadores.html' },
  graficas:       { nombre: 'Tarjetas gráficas', pagina: 'Graficas.html' },
  placas:         { nombre: 'Placas base',       pagina: 'Placas.html' },
  ram:            { nombre: 'Memoria RAM',       pagina: 'Ram.html' },
  almacenamiento: { nombre: 'Almacenamiento',    pagina: 'Almacenamiento.html' },
  perifericos:    { nombre: 'Periféricos',       pagina: 'Perifericos.html' }
};

// specs: pares [característica, valor] que se mostrarán en la tabla de la ficha
var PRODUCTOS = [
  // --- Procesadores ---
  { id: 'cpu-01', categoria: 'procesadores', nombre: 'AMD Ryzen 5 7600', precio: 229,
    descripcion: 'Seis núcleos eficientes para jugar en 1080p y 1440p sin cuellos de botella.',
    specs: [['Núcleos / hilos', '6 / 12'], ['Frecuencia máx.', '5,1 GHz'], ['Socket', 'AM5']] },
  { id: 'cpu-02', categoria: 'procesadores', nombre: 'Intel Core i5-13400F', precio: 199,
    descripcion: 'La opción equilibrada para un equipo de juego o trabajo con buen precio.',
    specs: [['Núcleos / hilos', '10 / 16'], ['Frecuencia máx.', '4,6 GHz'], ['Socket', 'LGA1700']] },
  { id: 'cpu-03', categoria: 'procesadores', nombre: 'AMD Ryzen 7 7800X3D', precio: 389,
    descripcion: 'Su caché 3D lo convierte en uno de los mejores procesadores para videojuegos.',
    specs: [['Núcleos / hilos', '8 / 16'], ['Frecuencia máx.', '5,0 GHz'], ['Socket', 'AM5']] },
  { id: 'cpu-04', categoria: 'procesadores', nombre: 'Intel Core i7-14700K', precio: 419,
    descripcion: 'Potencia de sobra para jugar, editar vídeo y hacer varias cosas a la vez.',
    specs: [['Núcleos / hilos', '20 / 28'], ['Frecuencia máx.', '5,6 GHz'], ['Socket', 'LGA1700']] },

  // --- Tarjetas gráficas ---
  { id: 'gpu-01', categoria: 'graficas', nombre: 'NVIDIA GeForce RTX 4060 8 GB', precio: 309,
    descripcion: 'Rendimiento fluido en 1080p con trazado de rayos y bajo consumo.',
    specs: [['Memoria', '8 GB GDDR6'], ['Consumo', '115 W'], ['Salidas', '3x DisplayPort, 1x HDMI']] },
  { id: 'gpu-02', categoria: 'graficas', nombre: 'NVIDIA GeForce RTX 4070 SUPER 12 GB', precio: 629,
    descripcion: 'Ideal para 1440p con ajustes altos y tecnologías de escalado por IA.',
    specs: [['Memoria', '12 GB GDDR6X'], ['Consumo', '220 W'], ['Salidas', '3x DisplayPort, 1x HDMI']] },
  { id: 'gpu-03', categoria: 'graficas', nombre: 'AMD Radeon RX 7600 XT 16 GB', precio: 329,
    descripcion: 'Mucha memoria a un precio contenido, pensada para 1080p y 1440p.',
    specs: [['Memoria', '16 GB GDDR6'], ['Consumo', '190 W'], ['Salidas', '3x DisplayPort, 1x HDMI']] },
  { id: 'gpu-04', categoria: 'graficas', nombre: 'AMD Radeon RX 7800 XT 16 GB', precio: 499,
    descripcion: 'Gran relación calidad-precio para jugar en 1440p con todo al máximo.',
    specs: [['Memoria', '16 GB GDDR6'], ['Consumo', '263 W'], ['Salidas', '3x DisplayPort, 1x HDMI']] },

  // --- Placas base ---
  { id: 'mb-01', categoria: 'placas', nombre: 'ASUS Prime B650M-A', precio: 139,
    descripcion: 'Placa micro-ATX para Ryzen serie 7000, sencilla y fiable.',
    specs: [['Socket', 'AM5'], ['Memoria', 'DDR5'], ['Formato', 'micro-ATX']] },
  { id: 'mb-02', categoria: 'placas', nombre: 'MSI PRO B760M-P DDR4', precio: 119,
    descripcion: 'Perfecta para montar un equipo Intel aprovechando memoria DDR4.',
    specs: [['Socket', 'LGA1700'], ['Memoria', 'DDR4'], ['Formato', 'micro-ATX']] },
  { id: 'mb-03', categoria: 'placas', nombre: 'Gigabyte B650 Aorus Elite AX', precio: 199,
    descripcion: 'Placa completa con Wi-Fi 6E y buena refrigeración de la alimentación.',
    specs: [['Socket', 'AM5'], ['Memoria', 'DDR5'], ['Conectividad', 'Wi-Fi 6E']] },
  { id: 'mb-04', categoria: 'placas', nombre: 'ASUS TUF Gaming Z790-Plus WiFi', precio: 279,
    descripcion: 'Robusta y con margen para overclock, para procesadores Intel de gama alta.',
    specs: [['Socket', 'LGA1700'], ['Memoria', 'DDR5'], ['Formato', 'ATX']] },

  // --- Memoria RAM ---
  { id: 'ram-01', categoria: 'ram', nombre: 'Corsair Vengeance 16 GB DDR4-3200', precio: 49,
    descripcion: 'Kit de 2x8 GB, la mejora más sencilla para un equipo con DDR4.',
    specs: [['Capacidad', '16 GB (2x8)'], ['Velocidad', '3200 MHz'], ['Tipo', 'DDR4']] },
  { id: 'ram-02', categoria: 'ram', nombre: 'Kingston Fury Beast 32 GB DDR4-3600', precio: 79,
    descripcion: 'Kit de 2x16 GB rápido y estable para jugar y trabajar con tranquilidad.',
    specs: [['Capacidad', '32 GB (2x16)'], ['Velocidad', '3600 MHz'], ['Tipo', 'DDR4']] },
  { id: 'ram-03', categoria: 'ram', nombre: 'G.Skill Trident Z5 32 GB DDR5-6000', precio: 119,
    descripcion: 'Memoria DDR5 de alta velocidad, ideal para plataformas AM5.',
    specs: [['Capacidad', '32 GB (2x16)'], ['Velocidad', '6000 MHz'], ['Tipo', 'DDR5']] },
  { id: 'ram-04', categoria: 'ram', nombre: 'Corsair Vengeance 64 GB DDR5-6000', precio: 209,
    descripcion: 'Para edición de vídeo, máquinas virtuales y multitarea sin límites.',
    specs: [['Capacidad', '64 GB (2x32)'], ['Velocidad', '6000 MHz'], ['Tipo', 'DDR5']] },

  // --- Almacenamiento ---
  { id: 'ssd-01', categoria: 'almacenamiento', nombre: 'WD Blue SN580 500 GB', precio: 49,
    descripcion: 'SSD NVMe rápido y asequible para el sistema y tus programas.',
    specs: [['Capacidad', '500 GB'], ['Interfaz', 'NVMe PCIe 4.0'], ['Lectura', '4000 MB/s']] },
  { id: 'ssd-02', categoria: 'almacenamiento', nombre: 'Samsung 990 EVO 1 TB', precio: 99,
    descripcion: 'Velocidad y fiabilidad de sobra para juegos y proyectos grandes.',
    specs: [['Capacidad', '1 TB'], ['Interfaz', 'NVMe PCIe 4.0'], ['Lectura', '5000 MB/s']] },
  { id: 'ssd-03', categoria: 'almacenamiento', nombre: 'Crucial P3 Plus 2 TB', precio: 119,
    descripcion: 'Dos terabytes para tener toda tu biblioteca de juegos instalada.',
    specs: [['Capacidad', '2 TB'], ['Interfaz', 'NVMe PCIe 4.0'], ['Lectura', '5000 MB/s']] },
  { id: 'hdd-01', categoria: 'almacenamiento', nombre: 'Seagate Barracuda 2 TB', precio: 59,
    descripcion: 'Disco duro clásico para copias de seguridad y archivos que pesan mucho.',
    specs: [['Capacidad', '2 TB'], ['Velocidad', '7200 rpm'], ['Interfaz', 'SATA III']] },

  // --- Periféricos ---
  { id: 'per-01', categoria: 'perifericos', nombre: 'Logitech G502 HERO', precio: 49,
    descripcion: 'Ratón gaming con sensor preciso, pesas ajustables y 11 botones.',
    specs: [['Sensor', '25.600 DPI'], ['Botones', '11'], ['Conexión', 'Cable USB']] },
  { id: 'per-02', categoria: 'perifericos', nombre: 'Keychron K2 mecánico', precio: 89,
    descripcion: 'Teclado mecánico compacto, inalámbrico y con retroiluminación.',
    specs: [['Formato', '75 %'], ['Conexión', 'Bluetooth / USB'], ['Switches', 'Gateron']] },
  { id: 'per-03', categoria: 'perifericos', nombre: 'Monitor 27" QHD 165 Hz', precio: 249,
    descripcion: 'Panel rápido y nítido para jugar fluido y trabajar con espacio.',
    specs: [['Resolución', '2560x1440'], ['Frecuencia', '165 Hz'], ['Panel', 'IPS']] },
  { id: 'per-04', categoria: 'perifericos', nombre: 'HyperX Cloud II', precio: 79,
    descripcion: 'Auriculares cómodos con sonido envolvente virtual y micrófono desmontable.',
    specs: [['Sonido', '7.1 virtual'], ['Micrófono', 'Desmontable'], ['Conexión', 'USB / jack 3,5 mm']] }
];

// Productos que se muestran en la portada
var DESTACADOS = ['cpu-03', 'gpu-02', 'ssd-02', 'per-03'];
// ==========================================================
// PASO 4 · PEGAR AL FINAL DE productos.js
// Amplía cada producto con: marca, precio anterior (0 = sin oferta), unidades en
// stock, valoración, nº de opiniones y 3 especificaciones técnicas más.
// Formato: id: [marca, precioAntes, stock, nota, opiniones, [[característica, valor], ...]]
// ==========================================================
var EXTRAS = {
  'cpu-01': ['AMD', 259, 14, 4.7, 318, [['Caché L3', '32 MB'], ['TDP', '65 W'], ['Proceso de fabricación', '5 nm']]],
  'cpu-02': ['Intel', 0, 9, 4.5, 204, [['Caché', '20 MB'], ['TDP', '65 W'], ['Gráficos integrados', 'No (modelo F)']]],
  'cpu-03': ['AMD', 449, 5, 4.9, 612, [['Caché L3', '96 MB (3D V-Cache)'], ['TDP', '120 W'], ['Proceso de fabricación', '5 nm']]],
  'cpu-04': ['Intel', 0, 7, 4.8, 276, [['Caché', '33 MB'], ['TDP base', '125 W'], ['Gráficos integrados', 'Intel UHD 770']]],
  'gpu-01': ['NVIDIA', 349, 11, 4.6, 489, [['Núcleos CUDA', '3072'], ['Bus de memoria', '128 bits'], ['Alimentación', '1 conector de 8 pines']]],
  'gpu-02': ['NVIDIA', 0, 4, 4.8, 355, [['Núcleos CUDA', '7168'], ['Bus de memoria', '192 bits'], ['Alimentación', '1 conector de 16 pines']]],
  'gpu-03': ['AMD', 369, 8, 4.4, 167, [['Unidades de cálculo', '32'], ['Bus de memoria', '128 bits'], ['Alimentación', '1 conector de 8 pines']]],
  'gpu-04': ['AMD', 0, 6, 4.7, 241, [['Unidades de cálculo', '60'], ['Bus de memoria', '256 bits'], ['Alimentación', '2 conectores de 8 pines']]],
  'mb-01': ['ASUS', 0, 13, 4.3, 98, [['Chipset', 'AMD B650'], ['Ranuras de RAM', '4 (máx. 128 GB)'], ['Ranuras M.2', '2']]],
  'mb-02': ['MSI', 129, 10, 4.2, 76, [['Chipset', 'Intel B760'], ['Ranuras de RAM', '2 (máx. 64 GB)'], ['Ranuras M.2', '2']]],
  'mb-03': ['Gigabyte', 0, 6, 4.6, 133, [['Chipset', 'AMD B650'], ['Ranuras de RAM', '4 (máx. 192 GB)'], ['Ranuras M.2', '3']]],
  'mb-04': ['ASUS', 299, 3, 4.7, 88, [['Chipset', 'Intel Z790'], ['Ranuras de RAM', '4 (máx. 192 GB)'], ['Ranuras M.2', '4']]],
  'ram-01': ['Corsair', 0, 40, 4.6, 905, [['Latencia', 'CL16'], ['Voltaje', '1,35 V'], ['Disipador', 'Sí']]],
  'ram-02': ['Kingston', 89, 22, 4.7, 530, [['Latencia', 'CL18'], ['Voltaje', '1,35 V'], ['Perfil de overclock', 'XMP 3.0']]],
  'ram-03': ['G.Skill', 0, 12, 4.8, 410, [['Latencia', 'CL30'], ['Voltaje', '1,35 V'], ['Perfil de overclock', 'EXPO / XMP 3.0']]],
  'ram-04': ['Corsair', 229, 5, 4.7, 142, [['Latencia', 'CL30'], ['Voltaje', '1,35 V'], ['Perfil de overclock', 'EXPO / XMP 3.0']]],
  'ssd-01': ['WD', 0, 35, 4.6, 780, [['Escritura', '3600 MB/s'], ['Formato', 'M.2 2280'], ['Garantía del fabricante', '5 años']]],
  'ssd-02': ['Samsung', 119, 18, 4.8, 640, [['Escritura', '4200 MB/s'], ['Formato', 'M.2 2280'], ['Garantía del fabricante', '5 años']]],
  'ssd-03': ['Crucial', 0, 15, 4.5, 322, [['Escritura', '4200 MB/s'], ['Formato', 'M.2 2280'], ['Garantía del fabricante', '5 años']]],
  'hdd-01': ['Seagate', 0, 27, 4.4, 1210, [['Caché', '256 MB'], ['Formato', '3,5 pulgadas'], ['Garantía del fabricante', '2 años']]],
  'per-01': ['Logitech', 59, 30, 4.7, 2310, [['Peso', '121 g (ajustable)'], ['Iluminación', 'RGB LIGHTSYNC'], ['Longitud del cable', '2,1 m']]],
  'per-02': ['Keychron', 0, 8, 4.6, 365, [['Batería', '4000 mAh'], ['Iluminación', 'LED blanco'], ['Compatibilidad', 'Windows y macOS']]],
  'per-03': ['Voltrix', 299, 6, 4.5, 118, [['Tamaño', '27 pulgadas'], ['Tiempo de respuesta', '1 ms'], ['Conexiones', 'HDMI 2.0 y DisplayPort 1.4']]],
  'per-04': ['HyperX', 0, 20, 4.7, 1850, [['Peso', '320 g'], ['Respuesta en frecuencia', '15 Hz – 25 kHz'], ['Almohadillas', 'Espuma viscoelástica']]]
};

// Fusiona los extras dentro de cada producto
PRODUCTOS.forEach(function (p) {
  var e = EXTRAS[p.id];
  p.marca = e[0]; p.antes = e[1]; p.stock = e[2]; p.nota = e[3]; p.opiniones = e[4];
  p.specs = p.specs.concat(e[5]);
});