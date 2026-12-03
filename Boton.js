// ==========================================================
// VOLTRIX · Boton.js (Lógica unificada de toda la tienda)
// Requiere cargar antes productos.js
// ==========================================================

var CLAVE_CARRITO = 'voltrix_carrito';
var CLAVE_CUPON   = 'voltrix_cupon';

var CUPONES = {
  VOLTRIX10:   { tipo: 'porcentaje', valor: 10, minimo: 0,   texto: '10 % de descuento' },
  BIENVENIDO5: { tipo: 'fijo',       valor: 5,  minimo: 50,  texto: '5 € de descuento (compra mínima 50 €)' },
  GAMER15:     { tipo: 'porcentaje', valor: 15, minimo: 300, texto: '15 % de descuento (compra mínima 300 €)' }
};

var CONSEJOS = {
  procesadores:   'Comprueba que el socket coincide con tu placa base. Los modelos con sufijo F no incluyen gráficos integrados, así que necesitarás una tarjeta gráfica.',
  graficas:       'Revisa que tu fuente de alimentación tenga potencia suficiente y los conectores indicados, y que tu caja admita la longitud de la tarjeta.',
  placas:         'El socket debe coincidir con tu procesador, y el tipo de memoria (DDR4 o DDR5) con tus módulos de RAM.',
  ram:            'Compra el kit completo en lugar de mezclar módulos distintos, y activa el perfil XMP o EXPO en la BIOS para alcanzar la velocidad anunciada.',
  almacenamiento: 'Los SSD NVMe se instalan directamente en la placa: confirma que tiene una ranura M.2 libre.',
  equipos:        'Revisa el espacio interior de la caja para la tarjeta gráfica y el disipador, así como el flujo de aire frontal.',
  perifericos:    'Antes de elegir, comprueba las conexiones libres de tu equipo (USB, HDMI o DisplayPort).'
};

var mensajeCupon = '';

// ---------- Utilidades ----------
function $(id) {
  return document.getElementById(id);
}

function formatoPrecio(n) {
  return n.toLocaleString('es-ES', { style: 'currency', currency: 'EUR' });
}

function normalizar(t) {
  return t.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '');
}

function buscarProducto(id) {
  return PRODUCTOS.find(function (p) { return p.id === id; });
}

function rutaImagen(id) {
  return id === 'ram-05b' ? 'img/ram-05.jpg' : 'img/' + id + '.jpg';
}

function imagenProvisional() {
  var svg = '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 400 300">' +
    '<rect width="400" height="300" fill="#171923"/>' +
    '<polyline points="150,110 200,190 250,110" fill="none" stroke="#8b5cf6" stroke-width="16" stroke-linecap="round" stroke-linejoin="round"/></svg>';
  return 'data:image/svg+xml,' + encodeURIComponent(svg);
}

function logoRespaldo() {
  var svg = '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 210 56">' +
    '<rect width="210" height="56" rx="10" fill="#171923"/>' +
    '<polygon points="16,12 31,12 38,34 45,12 60,12 43,46 33,46" fill="#8b5cf6"/>' +
    '<polygon points="41,9 32,27 40,27 35,47 51,25 42,25" fill="#22d3ee"/>' +
    '<text x="72" y="38" fill="#ffffff" font-family="Segoe UI, Arial, sans-serif" font-weight="800" font-size="29" letter-spacing="-0.5">voltrix</text>' +
    '</svg>';
  return 'data:image/svg+xml,' + encodeURIComponent(svg);
}

function estrellas(n) {
  var r = Math.round(n);
  return '★★★★★'.slice(0, r) + '☆☆☆☆☆'.slice(0, 5 - r);
}

function descuento(p) {
  return p.antes ? Math.round((1 - p.precio / p.antes) * 100) : 0;
}

function nota(n) {
  return n.toLocaleString('es-ES', { minimumFractionDigits: 1 });
}

function valoracionHTML(p) {
  return '<p class="valoracion" aria-label="Valoración ' + nota(p.nota) + ' de 5, ' + p.opiniones + ' opiniones">' +
    '<span class="estrellas" aria-hidden="true">' + estrellas(p.nota) + '</span> <span aria-hidden="true">' + nota(p.nota) + ' (' + p.opiniones + ')</span></p>';
}

function precioHTML(p) {
  return '<p class="precio">' + formatoPrecio(p.precio) +
    (p.antes ? ' <span class="precio-antes">' + formatoPrecio(p.antes) + '</span>' : '') + '</p>';
}

function stockHTML(p) {
  return p.stock > 10
    ? '<span class="stock stock--ok">En stock</span>'
    : '<span class="stock stock--poco">Últimas ' + p.stock + ' unidades</span>';
}

// ---------- Carrito ----------
function leerCarrito() {
  try {
    return JSON.parse(localStorage.getItem(CLAVE_CARRITO)) || [];
  } catch (e) {
    return [];
  }
}

function guardarCarrito(carrito) {
  localStorage.setItem(CLAVE_CARRITO, JSON.stringify(carrito));
  actualizarContador();
}

function agregarAlCarrito(id) {
  var prod = buscarProducto(id);
  if (!prod) { return; }
  var carrito = leerCarrito();
  var linea = carrito.find(function (l) { return l.id === id; });
  if (linea) {
    if (linea.cantidad < 10) { linea.cantidad += 1; }
  } else {
    carrito.push({ id: id, cantidad: 1 });
  }
  guardarCarrito(carrito);
  mostrarAviso(prod.nombre + ' añadido al carrito');
}

function actualizarContador() {
  var total = leerCarrito().reduce(function (suma, l) { return suma + l.cantidad; }, 0);
  var el = $('contador-carrito');
  if (el) { el.textContent = total; }
  var enlace = document.querySelector('.carrito');
  if (enlace) { enlace.setAttribute('aria-label', 'Carrito, ' + total + ' artículos'); }
}

function mostrarAviso(texto) {
  var aviso = $('aviso');
  if (!aviso) {
    aviso = document.createElement('div');
    aviso.id = 'aviso';
    aviso.className = 'aviso';
    aviso.setAttribute('role', 'status');
    document.body.appendChild(aviso);
  }
  aviso.textContent = texto;
  aviso.classList.add('visible');
  clearTimeout(aviso.temporizador);
  aviso.temporizador = setTimeout(function () { aviso.classList.remove('visible'); }, 2200);
}

// ---------- Tarjetas y listados ----------
function tarjetaProducto(p) {
  var specs = p.specs.slice(0, 3).map(function (s) {
    return '<li><span>' + s[0] + '</span><strong>' + s[1] + '</strong></li>';
  }).join('');
  var url = 'Detalle.html?id=' + p.id;
  return '<article class="tarjeta">' +
    (descuento(p) ? '<span class="insignia">−' + descuento(p) + ' %</span>' : '') +
    '<a class="tarjeta__foto" href="' + url + '"><img src="' + rutaImagen(p.id) + '" alt="' + p.nombre + '" loading="lazy" onerror="this.onerror=null;this.src=imagenProvisional()"></a>' +
    '<div class="tarjeta__cuerpo">' +
      '<p class="tarjeta__categoria">' + p.marca + ' · ' + CATEGORIAS[p.categoria].nombre + '</p>' +
      '<h3><a href="' + url + '">' + p.nombre + '</a></h3>' +
      valoracionHTML(p) +
      '<ul class="mini-specs">' + specs + '</ul>' +
      precioHTML(p) + stockHTML(p) +
      '<button class="boton boton--principal btn-anadir" type="button" data-id="' + p.id + '">Añadir al carrito</button>' +
    '</div></article>';
}

function pintarProductos(contenedor, lista) {
  if (!contenedor) { return; }
  contenedor.innerHTML = lista.length
    ? lista.map(tarjetaProducto).join('')
    : '<p class="vacio">No hay productos que coincidan con tu búsqueda.</p>';
}

// ---------- Cabecera y pie comunes ----------
function montarEstructura() {
  if (!document.querySelector('link[rel="icon"]')) {
    document.head.insertAdjacentHTML('beforeend',
      '<link rel="icon" type="image/jpeg" href="img/logo-voltrix.jpg">');
  }

  if (!document.querySelector('.franja')) {
    document.body.insertAdjacentHTML('afterbegin',
      '<div class="franja">Envío gratis desde 100 € · Garantía de 3 años · Usa el código VOLTRIX10 y ahorra un 10 %</div>');
  }
  if (document.querySelector('.cabecera')) { return; }

  var cats = Object.keys(CATEGORIAS).map(function (k) {
    return '<li><a href="' + CATEGORIAS[k].pagina + '">' + CATEGORIAS[k].nombre + '</a></li>';
  }).join('');

  var franja = document.querySelector('.franja');
  franja.insertAdjacentHTML('afterend',
    '<a class="saltar" href="#contenido">Saltar al contenido</a>' +
    '<header class="cabecera"><div class="contenedor cabecera__fila">' +
    '<a class="logo" href="index.html" aria-label="Voltrix, ir al inicio">' +
      '<img src="img/logo-voltrix.jpg" alt="Voltrix" onerror="this.onerror=null;this.src=logoRespaldo()">' +
    '</a>' +
    '<form class="buscador-cab" action="Catalogo.html" role="search">' +
    '<input id="buscador-cab" name="q" type="search" placeholder="Buscar componentes, marcas…" aria-label="Buscar en la tienda">' +
    '<button type="submit" aria-label="Buscar"><svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" aria-hidden="true"><circle cx="11" cy="11" r="7"/><path d="M20 20l-3.5-3.5"/></svg></button></form>' +
    '<nav id="menu" class="menu" aria-label="Principal"><div class="desplegable"><a href="Catalogo.html">Catálogo</a><ul class="submenu">' + cats + '</ul></div>' +
    '<a href="index.html#ventajas">Por qué Voltrix</a><a href="Contacto.html">Contacto</a></nav>' +
    '<div class="acciones"><a class="carrito" href="Carrito.html" aria-label="Carrito, 0 artículos">' +
    '<svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="9" cy="20" r="1.5"/><circle cx="18" cy="20" r="1.5"/><path d="M2 3h3l2.7 12.4a1 1 0 0 0 1 .8h8.9a1 1 0 0 0 1-.8L20 8H6"/></svg>' +
    '<span id="contador-carrito" class="carrito__contador">0</span></a>' +
    '<button id="boton-menu" class="boton-menu" type="button" aria-expanded="false" aria-controls="menu" aria-label="Abrir menú"><span></span><span></span><span></span></button></div>' +
    '</div></header>');

  document.body.insertAdjacentHTML('beforeend',
    '<footer class="pie"><div class="contenedor pie__fila"><p>© <span id="anio"></span> Voltrix. Tienda de pruebas en Apache, sin ventas reales.</p><p>contacto@voltrix.test</p></div></footer>');
}

// ---------- Catálogo y páginas de categoría ----------
function iniciarCatalogo() {
  var fija = document.body.dataset.categoria || '';
  var est = {
    cat: fija || 'todos',
    marcas: [],
    max: 0,
    oferta: false,
    orden: 'rel',
    texto: new URLSearchParams(location.search).get('q') || ''
  };

  function pintarPanel() {
    var marcas = PRODUCTOS.filter(function (p) { return est.cat === 'todos' || p.categoria === est.cat; })
      .map(function (p) { return p.marca; })
      .filter(function (m, i, a) { return a.indexOf(m) === i; })
      .sort();

    $('panel-filtros').innerHTML =
      '<fieldset><legend>Marca</legend>' + marcas.map(function (m) {
        return '<label class="check"><input type="checkbox" name="marca" value="' + m + '"> ' + m + '</label>';
      }).join('') + '</fieldset>' +
      '<div class="campo"><label for="filtro-precio">Precio máximo</label><select id="filtro-precio" class="control">' +
      '<option value="0">Cualquiera</option><option value="100">Hasta 100 €</option><option value="250">Hasta 250 €</option><option value="500">Hasta 500 €</option></select></div>' +
      '<label class="check"><input type="checkbox" id="solo-ofertas"> Solo ofertas</label>';

    est.marcas = [];
    est.max = 0;
    est.oferta = false;
  }

  function aplicar() {
    var lista = PRODUCTOS.filter(function (p) {
      return (est.cat === 'todos' || p.categoria === est.cat) &&
             (!est.marcas.length || est.marcas.indexOf(p.marca) !== -1) &&
             (!est.max || p.precio <= est.max) &&
             (!est.oferta || p.antes) &&
             normalizar(p.nombre + ' ' + p.marca + ' ' + p.descripcion).indexOf(normalizar(est.texto)) !== -1;
    });
    if (est.orden === 'asc')  { lista.sort(function (a, b) { return a.precio - b.precio; }); }
    if (est.orden === 'desc') { lista.sort(function (a, b) { return b.precio - a.precio; }); }
    if (est.orden === 'nota') { lista.sort(function (a, b) { return b.nota - a.nota; }); }

    pintarProductos($('productos'), lista);$('resultados').textContent = lista.length + (lista.length === 1 ? ' producto' : ' productos');
  }

  if ($('filtros')) {
    var botones = [['todos', 'Todos']].concat(Object.keys(CATEGORIAS).map(function (k) { return [k, CATEGORIAS[k].nombre]; }));
    $('filtros').innerHTML = botones.map(function (b) {
      return '<button type="button" class="chip" data-cat="' + b[0] + '" aria-pressed="' + (b[0] === 'todos') + '">' + b[1] + '</button>';
    }).join('');

    $('filtros').addEventListener('click', function (e) {
      var b = e.target.closest('.chip');
      if (!b) { return; }
      est.cat = b.dataset.cat;
      document.querySelectorAll('#filtros .chip').forEach(function (c) { c.setAttribute('aria-pressed', c === b); });
      pintarPanel();
      aplicar();
    });
  }

  $('panel-filtros').addEventListener('change', function () {
    est.marcas = Array.prototype.slice.call(document.querySelectorAll('input[name="marca"]:checked')).map(function (c) { return c.value; });
    est.max = Number($('filtro-precio').value);
    est.oferta = $('solo-ofertas').checked;
    aplicar();
  });

  $('buscador').value = est.texto;
  $('buscador').addEventListener('input', function (e) { est.texto = e.target.value.trim(); aplicar(); });$('orden').addEventListener('change', function (e) { est.orden = e.target.value; aplicar(); });

  pintarPanel();
  aplicar();
}

// ---------- Ficha de producto ----------
function iniciarDetalle() {
  var p = buscarProducto(new URLSearchParams(location.search).get('id'));
  var cont = $('detalle');
  if (!p) {
    cont.innerHTML = '<p class="vacio">No hemos encontrado ese producto.</p><a class="boton boton--principal" href="Catalogo.html">Volver al catálogo</a>';
    return;
  }

  document.title = p.nombre + ' · Voltrix';
  var filas = p.specs.map(function (s) {
    return '<tr><th scope="row">' + s[0] + '</th><td>' + s[1] + '</td></tr>';
  }).join('');
  var clave = p.specs.slice(0, 3).map(function (s) {
    return '<li><span>' + s[0] + '</span><strong>' + s[1] + '</strong></li>';
  }).join('');

  cont.innerHTML =
    '<div class="detalle__foto"><img src="' + rutaImagen(p.id) + '" alt="' + p.nombre + '" onerror="this.onerror=null;this.src=imagenProvisional()"></div>' +
    '<div><p class="migas"><a href="' + CATEGORIAS[p.categoria].pagina + '">' + CATEGORIAS[p.categoria].nombre + '</a> · ' + p.marca + '</p>' +
    '<h1>' + p.nombre + '</h1>' + valoracionHTML(p) +
    '<div class="caja-compra">' +
      '<p class="detalle__precio">' + formatoPrecio(p.precio) +
        (p.antes ? ' <span class="precio-antes">' + formatoPrecio(p.antes) + '</span> <span class="insignia insignia--fija">−' + descuento(p) + ' %</span>' : '') + '</p>' +
      '<p>' + stockHTML(p) + '</p>' +
      '<button class="boton boton--principal boton--bloque btn-anadir" type="button" data-id="' + p.id + '">Añadir al carrito</button>' +
      '<ul class="ventajas-compra"><li>Envío gratis desde 100 €</li><li>Garantía de 3 años</li><li>Devolución en 30 días</li></ul>' +
    '</div></div>' +
    '<div class="detalle__extra">' +
      '<section><h2>Lo más importante</h2><ul class="mini-specs mini-specs--grande">' + clave + '</ul></section>' +
      '<section><h2>Descripción</h2><p>' + p.descripcion + '</p></section>' +
      '<section><h2>Antes de comprar</h2><p class="consejo">' + (CONSEJOS[p.categoria] || '') + '</p></section>' +
      '<section><h2>Especificaciones técnicas</h2><table class="tabla-specs"><tbody>' + filas + '</tbody></table></section>' +
    '</div>';

  pintarProductos($('relacionados'), PRODUCTOS.filter(function (x) {
    return x.categoria === p.categoria && x.id !== p.id;
  }).slice(0, 3));
}

// ---------- Cupones y carrito ----------
function calcularTotales() {
  var subtotal = leerCarrito().reduce(function (s, l) {
    var p = buscarProducto(l.id);
    return p ? s + p.precio * l.cantidad : s;
  }, 0);

  var cod = localStorage.getItem(CLAVE_CUPON) || '';
  var c = CUPONES[cod], descuento = 0, aviso = '';
  if (c) {
    if (subtotal >= c.minimo) {
      descuento = c.tipo === 'porcentaje' ? Math.round(subtotal * c.valor) / 100 : Math.min(c.valor, subtotal);
    } else {
      aviso = 'El cupón ' + cod + ' necesita una compra mínima de ' + formatoPrecio(c.minimo) + '.';
    }
  }
  var base = subtotal - descuento;
  var envio = (subtotal === 0 || base >= 100) ? 0 : 5.95;
  return { subtotal: subtotal, descuento: descuento, envio: envio, total: base + envio, cupon: c ? cod : '', aviso: aviso };
}

function filasResumen(t) {
  return '<div class="fila-total"><span>Subtotal</span><span>' + formatoPrecio(t.subtotal) + '</span></div>' +
    (t.descuento ? '<div class="fila-total fila-total--descuento"><span>Cupón ' + t.cupon + '</span><span>−' + formatoPrecio(t.descuento) + '</span></div>' : '') +
    '<div class="fila-total"><span>Envío</span><span>' + (t.envio ? formatoPrecio(t.envio) : 'Gratis') + '</span></div>' +
    '<div class="fila-total fila-total--final"><span>Total</span><span>' + formatoPrecio(t.total) + '</span></div>';
}

function pintarCarrito() {
  var cont = $('carrito-contenido');
  var carrito = leerCarrito().filter(function (l) { return buscarProducto(l.id); });
  if (!carrito.length) {
    cont.innerHTML = '<p class="vacio">Tu carrito está vacío.</p><a class="boton boton--principal" href="Catalogo.html">Ver catálogo</a>';
    return;
  }

  var t = calcularTotales();
  var lineas = carrito.map(function (l) {
    var p = buscarProducto(l.id);
    return '<li class="linea">' +
      '<img src="' + rutaImagen(p.id) + '" alt="" onerror="this.onerror=null;this.src=imagenProvisional()">' +
      '<div><a href="Detalle.html?id=' + p.id + '">' + p.nombre + '</a><p class="linea__unidad">' + formatoPrecio(p.precio) + ' / ud.</p>' +
      '<button class="enlace-boton" type="button" data-accion="quitar" data-id="' + p.id + '">Quitar</button></div>' +
      '<div class="linea__derecha"><div class="cantidad">' +
      '<button type="button" data-accion="menos" data-id="' + p.id + '" aria-label="Quitar una unidad">−</button>' +
      '<span aria-label="Cantidad">' + l.cantidad + '</span>' +
      '<button type="button" data-accion="mas" data-id="' + p.id + '" aria-label="Añadir una unidad">+</button></div>' +
      '<strong>' + formatoPrecio(p.precio * l.cantidad) + '</strong></div></li>';
  }).join('');

  cont.innerHTML =
    '<div class="carrito-layout"><ul class="lineas">' + lineas + '</ul>' +
    '<aside class="resumen"><h2>Resumen</h2>' +
    '<div class="campo"><label for="cupon">Código de descuento</label>' +
    '<div class="cupon-fila"><input id="cupon" class="control" type="text" autocomplete="off" value="' + t.cupon + '">' +
    '<button class="boton boton--secundario" type="button" data-accion="cupon">Aplicar</button></div>' +
    '<p class="mensaje-cupon" role="status">' + (mensajeCupon || t.aviso) + '</p></div>' +
    filasResumen(t) +
    '<a class="boton boton--principal boton--bloque" href="Checkout.html">Finalizar compra</a>' +
    '<button class="enlace-boton" type="button" data-accion="vaciar">Vaciar carrito</button></aside></div>';
}

function iniciarCarrito() {
  pintarCarrito();
  $('carrito-contenido').addEventListener('click', function (e) {
    var b = e.target.closest('[data-accion]');
    if (!b) { return; }
    var a = b.dataset.accion, carrito = leerCarrito();
    var linea = carrito.find(function (l) { return l.id === b.dataset.id; });

    if (a === 'cupon') {
      var cod = $('cupon').value.trim().toUpperCase();
      if (!cod) { localStorage.removeItem(CLAVE_CUPON); mensajeCupon = ''; }
      else if (CUPONES[cod]) { localStorage.setItem(CLAVE_CUPON, cod); mensajeCupon = 'Cupón aplicado: ' + CUPONES[cod].texto + '.'; }
      else { mensajeCupon = 'Ese código no es válido.'; }
      pintarCarrito();
      return;
    }
    if (a === 'mas' && linea && linea.cantidad < 10) { linea.cantidad++; }
    if (a === 'menos' && linea) { linea.cantidad--; }
    if (a === 'quitar') { carrito = carrito.filter(function (l) { return l.id !== b.dataset.id; }); }
    if (a === 'vaciar') { carrito = []; localStorage.removeItem(CLAVE_CUPON); mensajeCupon = ''; }

    guardarCarrito(carrito.filter(function (l) { return l.cantidad > 0; }));
    pintarCarrito();
  });
}

// ---------- Formularios (Contacto y Checkout) ----------
var REGLAS = {
  texto:   { ok: function (v) { return v.length >= 2; }, msg: 'Escribe al menos 2 caracteres.' },
  email:   { ok: function (v) { return /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(v); }, msg: 'Introduce un correo válido, como nombre@correo.com.' },
  cp:      { ok: function (v) { return /^\d{5}$/.test(v); }, msg: 'El código postal tiene 5 números.' },
  mensaje: { ok: function (v) { return v.length >= 10; }, msg: 'Cuéntanos un poco más (mínimo 10 caracteres).' }
};

function validarCampo(campo) {
  var v = campo.value.trim(), regla = REGLAS[campo.dataset.regla], msg = '';
  if (!v) { msg = 'Este campo es obligatorio.'; }
  else if (regla && !regla.ok(v)) { msg = regla.msg; }
  var err = campo.parentElement.querySelector('.error');
  err.id = campo.id + '-error';
  campo.setAttribute('aria-describedby', err.id);
  err.textContent = msg;
  campo.setAttribute('aria-invalid', msg ? 'true' : 'false');
  return !msg;
}

function activarFormulario(form, alEnviar) {
  var campos = Array.prototype.slice.call(form.querySelectorAll('[data-regla], [required]'));
  campos.forEach(function (c) { c.addEventListener('blur', function () { validarCampo(c); }); });
  form.addEventListener('submit', function (e) {
    e.preventDefault();
    var invalidos = campos.filter(function (c) { return !validarCampo(c); });
    if (invalidos.length) { invalidos[0].focus(); return; }
    alEnviar(form);
  });
}

function iniciarContacto() {
  activarFormulario($('form-contacto'), function (form) {
    var nombre = form.elements.nombre.value.trim();
    form.reset();
    $('resultado').textContent = 'Gracias, ' + nombre + '. Hemos recibido tu mensaje y te responderemos en un máximo de 24 horas. (Envío simulado.)';
    $('resultado').focus();
  });
}

function iniciarCheckout() {
  if (!leerCarrito().length) {
    $('checkout-contenido').innerHTML = '<p class="vacio">No hay nada que pagar: tu carrito está vacío.</p><a class="boton boton--principal" href="Catalogo.html">Ver catálogo</a>';
    return;
  }
  $('checkout-resumen').innerHTML = '<h2>Tu pedido</h2>' + filasResumen(calcularTotales());
  activarFormulario($('form-checkout'), function (form) {
    var pedido = 'VX-' + String(Date.now()).slice(-6);
    var correo = form.elements.email.value.trim();
    var total = calcularTotales().total;
    localStorage.removeItem(CLAVE_CUPON);
    guardarCarrito([]);
    $('checkout-contenido').innerHTML =
      '<div class="confirmacion" tabindex="-1" id="confirmacion"><h2>¡Pedido confirmado!</h2>' +
      '<p>Número de pedido: <strong>' + pedido + '</strong></p>' +
      '<p>Total: <strong>' + formatoPrecio(total) + '</strong></p>' +
      '<p>Te enviaremos los detalles a <strong id="correo-confirmacion"></strong>. (Compra simulada: no se ha cobrado nada.)</p>' +
      '<a class="boton boton--principal" href="index.html">Volver al inicio</a></div>';
    $('correo-confirmacion').textContent = correo;
    $('confirmacion').focus();
  });
}

// ---------- Arranque ----------
montarEstructura();

document.addEventListener('DOMContentLoaded', function () {
  var botonMenu = $('boton-menu');
  var menu = $('menu');
  if (botonMenu && menu) {
    botonMenu.addEventListener('click', function () {
      var abierto = menu.classList.toggle('abierto');
      botonMenu.setAttribute('aria-expanded', abierto);
      botonMenu.setAttribute('aria-label', abierto ? 'Cerrar menú' : 'Abrir menú');
    });
  }

  var anio = $('anio');
  if (anio) { anio.textContent = new Date().getFullYear(); }

  pintarProductos($('destacados'), DESTACADOS.map(buscarProducto).filter(Boolean));

  document.addEventListener('click', function (e) {
    var boton = e.target.closest('.btn-anadir');
    if (boton) { agregarAlCarrito(boton.dataset.id); }
  });

  actualizarContador();

  var pagina = document.body.dataset.pagina;
  var inicio = {
    catalogo:  iniciarCatalogo,
    categoria: iniciarCatalogo,
    detalle:   iniciarDetalle,
    carrito:   iniciarCarrito,
    contacto:  iniciarContacto,
    checkout:  iniciarCheckout
  }[pagina];
  if (inicio) { inicio(); }
});
