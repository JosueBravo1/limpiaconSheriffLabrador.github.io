// Clase principal del juego con Sheriff Labrador
class JuegosInfantiles {
    constructor() {
        // Elementos del DOM
        this.pantallas = {
            menu: document.getElementById('pantallaMenu'),
            juguetes: document.getElementById('pantallaJuguetes'),
            limpiar: document.getElementById('pantallaLimpiar'),
            camino: document.getElementById('pantallaCamino')
        };
        
        this.personaje = {
            imagen: document.getElementById('personajeImagen'),
            burbuja: document.getElementById('burbujaHabla'),
            titulo: document.querySelector('.sheriff-titulo'),
            mensaje: document.querySelector('.sheriff-mensaje')
        };
        
        this.estrellasContainer = document.getElementById('estrellasContainer');
        this.background = document.getElementById('background');
        this.mensajeAyuda = document.getElementById('ayudaTexto');
        
        // Sonidos
        this.sonidos = {
            pop: document.getElementById('sonido-pop'),
            aplausos: document.getElementById('sonido-aplausos'),
            error: document.getElementById('sonido-error'),
            agua: document.getElementById('sonido-agua'),
            lapiz: document.getElementById('sonido-lapiz')
        };
        
        // Música de fondo
        this.musicaFondo = document.getElementById('musicaFondo');
        this.btnMusica = document.getElementById('btnMusica');
        this.musicaIcono = document.getElementById('musicaIcono');
        this.musicaTexto = document.getElementById('musicaTexto');
        this.volumenControl = document.getElementById('volumenControl');
        this.volumenSlider = document.getElementById('volumenSlider');
        
        this.musicaActivada = false;
        this.musicaDisponible = false;
        this.primerClicRealizado = false;
        
        // Estado del juego
        this.juegoActual = null;
        this.niveles = {
            juguetes: 1,
            limpiar: 1
        };
        
        // Frases del Sheriff Labrador
        this.frasesSheriff = {
            bienvenida: [
                "¡Hola amiguitos! Soy el Sheriff Labrador",
                "¿Jugamos juntos?",
                "¡Vamos a divertirnos!",
                "Hoy vamos a aprender jugando"
            ],
            acierto: [
                "¡Muy bien!",
                "¡Excelente!",
                "¡Así se hace!",
                "¡Eres muy listo!"
            ],
            error: [
                "Ups, intenta de nuevo",
                "No te preocupes, sigue intentando",
                "Tú puedes hacerlo",
                "¡Otra vez!"
            ],
            fase1: [
                "Guarda los lápices en la cartuchera",
                "Los lápices van dentro de la cartuchera"
            ],
            fase2: [
                "¡Muy bien! Ahora echa agua en las manchas",
                "Pon agua en las manchas"
            ],
            fase3: [
                "¡Último paso! Usa la esponja",
                "Limpia las manchas con la esponja"
            ],
            nivelCompleto: [
                "¡Lo lograste!",
                "¡Muy bien hecho!",
                "Eres un campeón"
            ]
        };
        
        // Configuración de voz
        this.synth = window.speechSynthesis;
        
        // Inicializar
        this.init();
    }
    
    init() {
        this.configurarEventListeners();
        this.inicializarMusica();
        this.mostrarPantalla('menu');
        this.hablar(this.frasesSheriff.bienvenida[0]);
        this.animarSheriff();
        
        // Esperar el primer clic para la música
        this.esperarPrimerClic();
    }
    
    esperarPrimerClic() {
        const iniciarMusicaConClic = () => {
            if (!this.primerClicRealizado && this.musicaDisponible) {
                this.reproducirMusicaInmediata();
                this.primerClicRealizado = true;
            }
        };
        
        document.addEventListener('click', iniciarMusicaConClic, { once: true });
        document.addEventListener('touchstart', iniciarMusicaConClic, { once: true });
        
        document.getElementById('btnJugarJuguetes').addEventListener('click', iniciarMusicaConClic, { once: true });
        document.getElementById('btnJugarLimpiar').addEventListener('click', iniciarMusicaConClic, { once: true });
        document.getElementById('btnJugarCamino').addEventListener('click', iniciarMusicaConClic, { once: true });
    }
    
    reproducirMusicaInmediata() {
        this.musicaFondo.volume = 0.4;
        this.musicaFondo.loop = true;
        
        const playPromise = this.musicaFondo.play();
        
        if (playPromise !== undefined) {
            playPromise.then(() => {
                this.musicaActivada = true;
                this.btnMusica.classList.remove('off');
                this.musicaIcono.textContent = '🔊';
                this.musicaTexto.textContent = 'Música ON';
                console.log('Música iniciada');
            }).catch(error => {
                console.log('Error al reproducir música:', error);
            });
        }
    }
    
    hablar(texto) {
        if (!this.synth) return;
        
        this.synth.cancel();
        
        const utterance = new SpeechSynthesisUtterance(texto);
        utterance.lang = 'es-ES';
        utterance.rate = 0.9;
        utterance.pitch = 1.3;
        utterance.volume = 1;
        
        if (this.personaje.mensaje) {
            this.personaje.mensaje.textContent = texto;
        }
        
        this.personaje.burbuja.style.animation = 'none';
        this.personaje.burbuja.offsetHeight;
        this.personaje.burbuja.style.animation = 'aparecer 0.3s ease';
        
        this.synth.speak(utterance);
        
        setTimeout(() => {
            if (this.personaje.mensaje && this.personaje.mensaje.textContent === texto) {
                this.personaje.burbuja.style.opacity = '0.8';
            }
        }, 3000);
    }
    
    animarSheriff() {
        setInterval(() => {
            this.personaje.imagen.style.animation = 'none';
            this.personaje.imagen.offsetHeight;
            this.personaje.imagen.style.animation = 'sheriff-flotar 3s ease infinite';
        }, 3000);
    }
    
    configurarEventListeners() {
        document.getElementById('btnJugarJuguetes').addEventListener('click', () => {
            this.reproducirSonido('pop');
            this.cargarJuegoJuguetes();
        });
        
        document.getElementById('btnJugarLimpiar').addEventListener('click', () => {
            this.reproducirSonido('pop');
            this.cargarJuegoLimpiar();
        });
        
        document.getElementById('btnJugarCamino').addEventListener('click', () => {
            this.reproducirSonido('pop');
            this.cargarJuegoCamino();
        });
        
        document.getElementById('btnVolverJuguetes').addEventListener('click', () => {
            this.reproducirSonido('pop');
            this.mostrarPantalla('menu');
        });
        
        document.getElementById('btnVolverLimpiar').addEventListener('click', () => {
            this.reproducirSonido('pop');
            this.mostrarPantalla('menu');
        });
        
        document.getElementById('btnVolverCamino').addEventListener('click', () => {
            this.reproducirSonido('pop');
            this.mostrarPantalla('menu');
        });
        
        this.personaje.imagen.addEventListener('click', () => {
            const frases = this.frasesSheriff.bienvenida;
            const randomFrase = frases[Math.floor(Math.random() * frases.length)];
            this.hablar(randomFrase);
        });
    }
    
    // ========== MÉTODOS DE MÚSICA ==========
    inicializarMusica() {
        this.musicaFondo.addEventListener('canplaythrough', () => {
            this.musicaDisponible = true;
            console.log('Música de fondo disponible');
        });
        
        this.musicaFondo.addEventListener('error', () => {
            console.log('No se pudo cargar la música de fondo');
            this.btnMusica.style.opacity = '0.5';
            this.btnMusica.style.pointerEvents = 'none';
        });
        
        this.musicaFondo.load();
        
        this.btnMusica.addEventListener('click', () => this.toggleMusica());
        
        this.volumenSlider.addEventListener('input', (e) => {
            const volumen = parseFloat(e.target.value);
            this.musicaFondo.volume = volumen;
            
            if (volumen === 0) {
                this.musicaIcono.textContent = '🔇';
            } else if (volumen < 0.3) {
                this.musicaIcono.textContent = '🔈';
            } else if (volumen < 0.7) {
                this.musicaIcono.textContent = '🔉';
            } else {
                this.musicaIcono.textContent = '🔊';
            }
        });
        
        this.btnMusica.addEventListener('mouseenter', () => {
            this.volumenControl.classList.add('visible');
        });
        
        this.btnMusica.addEventListener('mouseleave', () => {
            setTimeout(() => {
                if (!this.volumenControl.matches(':hover')) {
                    this.volumenControl.classList.remove('visible');
                }
            }, 300);
        });
        
        this.volumenControl.addEventListener('mouseleave', () => {
            this.volumenControl.classList.remove('visible');
        });
        
        this.btnMusica.addEventListener('touchstart', (e) => {
            e.preventDefault();
            this.volumenControl.classList.toggle('visible');
        });
    }
    
    toggleMusica() {
        if (!this.musicaDisponible) return;
        
        if (this.musicaActivada) {
            this.musicaFondo.pause();
            this.btnMusica.classList.add('off');
            this.musicaIcono.textContent = '🔇';
            this.musicaTexto.textContent = 'Música OFF';
            this.musicaActivada = false;
        } else {
            const playPromise = this.musicaFondo.play();
            
            if (playPromise !== undefined) {
                playPromise.then(() => {
                    this.musicaActivada = true;
                    this.btnMusica.classList.remove('off');
                    
                    const vol = this.musicaFondo.volume;
                    if (vol === 0) {
                        this.musicaIcono.textContent = '🔇';
                    } else if (vol < 0.3) {
                        this.musicaIcono.textContent = '🔈';
                    } else if (vol < 0.7) {
                        this.musicaIcono.textContent = '🔉';
                    } else {
                        this.musicaIcono.textContent = '🔊';
                    }
                    
                    this.musicaTexto.textContent = 'Música ON';
                }).catch(error => {
                    console.log('No se pudo reproducir música:', error);
                });
            }
        }
    }
    
    mostrarPantalla(pantalla) {
        Object.values(this.pantallas).forEach(p => p.classList.remove('active'));
        
        if (pantalla === 'menu') {
            this.pantallas.menu.classList.add('active');
            this.background.style.backgroundImage = "url('imagenes/fondo-casa.png')";
            this.juegoActual = null;
        } else if (pantalla === 'juguetes') {
            this.pantallas.juguetes.classList.add('active');
            this.background.style.backgroundImage = "url('imagenes/fondo-casa.png')";
            this.juegoActual = 'juguetes';
            this.iniciarJuegoJuguetes();
        } else if (pantalla === 'limpiar') {
            this.pantallas.limpiar.classList.add('active');
            this.background.style.backgroundImage = "url('imagenes/fondo-aula.jpg')";
            this.juegoActual = 'limpiar';
            this.iniciarJuegoLimpiar();
        } else if (pantalla === 'camino') {
            this.pantallas.camino.classList.add('active');
            this.background.style.backgroundImage = "url('imagenes/fondo-aula.jpg')";
            this.juegoActual = 'camino';
            this.iniciarJuegoCamino();
        }
    }
    
    reproducirSonido(nombre, volumen = 0.5) {
        try {
            const sonido = this.sonidos[nombre];
            if (sonido) {
                sonido.volume = volumen;
                sonido.currentTime = 0;
                sonido.play().catch(e => console.log('Error al reproducir sonido:', e));
            }
        } catch (error) {
            console.log('Sonido no disponible:', nombre);
        }
    }
    
    crearEstrella(x, y) {
        const estrella = document.createElement('div');
        estrella.className = 'estrella';
        estrella.textContent = '⭐';
        estrella.style.left = (x - 50) + 'px';
        estrella.style.top = (y - 50) + 'px';
        this.estrellasContainer.appendChild(estrella);
        
        setTimeout(() => estrella.remove(), 1200);
    }
    
    celebrar() {
        this.reproducirSonido('aplausos', 0.7);
        
        const frase = this.frasesSheriff.nivelCompleto[
            Math.floor(Math.random() * this.frasesSheriff.nivelCompleto.length)
        ];
        this.hablar(frase);
        
        for (let i = 0; i < 25; i++) {
            setTimeout(() => {
                const x = Math.random() * window.innerWidth;
                const y = Math.random() * window.innerHeight;
                this.crearEstrella(x, y);
            }, i * 80);
        }
    }
    
    // ============ JUEGO DE JUGUETES ============
    cargarJuegoJuguetes() {
        this.mostrarPantalla('juguetes');
    }
    
    iniciarJuegoJuguetes() {
        this.juegoJuguetes = new JuegoGuardarJuguetes(this);
        document.getElementById('nivelJuguetes').textContent = `NIVEL ${this.niveles.juguetes}/3`;
    }
    
    // ============ JUEGO DE LIMPIAR ============
    cargarJuegoLimpiar() {
        this.mostrarPantalla('limpiar');
    }
    
    iniciarJuegoLimpiar() {
        this.juegoLimpiar = new JuegoLimpiarAula(this);
        document.getElementById('nivelLimpiar').textContent = `NIVEL ${this.niveles.limpiar}/3`;
    }
    
    // ============ JUEGO DEL CAMINO ============
    cargarJuegoCamino() {
        this.mostrarPantalla('camino');
    }
    
    iniciarJuegoCamino() {
        this.juegoCamino = new JuegoCaminoSheriff(this);
    }
}

// ============================================
// JUEGO 1: GUARDAR JUGUETES
// ============================================
class JuegoGuardarJuguetes {
    constructor(app) {
        this.app = app;
        this.nivel = app.niveles.juguetes;
        this.juguetesPorNivel = { 1: 3, 2: 6, 3: 9 };
        this.juguetesColocados = 0;
        this.juguetes = [];
        this.arrastrando = null;
        this.offsetX = 0;
        this.offsetY = 0;
        
        this.cajas = {
            pelota: document.getElementById('caja-pelotas'),
            bloques: document.getElementById('caja-bloques'),
            libro: document.getElementById('caja-libros')
        };
        
        this.slots = {
            pelotas: document.getElementById('slot-pelotas'),
            bloques: document.getElementById('slot-bloques'),
            libros: document.getElementById('slot-libros')
        };
        
        this.juguetesContainer = document.getElementById('juguetesContainer');
        
        this.init();
    }
    
    init() {
        this.crearJuguetes();
        this.agregarEventListeners();
        this.app.hablar("Guarda los juguetes en sus cajas");
    }
    
    crearJuguetes() {
        this.juguetesContainer.innerHTML = '';
        const total = this.juguetesPorNivel[this.nivel];
        const tipos = ['pelota', 'bloques', 'libro'];
        
        for (let i = 0; i < total; i++) {
            const tipo = tipos[i % 3];
            const div = document.createElement('div');
            div.className = 'juguete';
            div.dataset.tipo = tipo;
            div.dataset.id = `juguete-${i}`;
            
            const img = document.createElement('img');
            img.src = `imagenes/${tipo}.png`;
            img.alt = tipo;
            img.draggable = false;
            
            div.appendChild(img);
            this.juguetesContainer.appendChild(div);
            
            this.juguetes.push({
                elemento: div,
                tipo: tipo,
                colocado: false
            });
        }
    }
    
    agregarEventListeners() {
        this.juguetes.forEach(juguete => {
            const el = juguete.elemento;
            
            el.addEventListener('mousedown', (e) => this.iniciarArrastre(e, juguete));
            el.addEventListener('touchstart', (e) => {
                e.preventDefault();
                this.iniciarArrastre(e.touches[0], juguete);
            });
        });
        
        document.addEventListener('mousemove', (e) => this.arrastrar(e));
        document.addEventListener('mouseup', (e) => this.finalizarArrastre(e));
        
        document.addEventListener('touchmove', (e) => {
            e.preventDefault();
            this.arrastrar(e.touches[0]);
        });
        document.addEventListener('touchend', (e) => this.finalizarArrastre(e));
    }
    
    iniciarArrastre(e, juguete) {
        if (juguete.colocado) return;
        
        e.preventDefault();
        this.arrastrando = juguete;
        const rect = juguete.elemento.getBoundingClientRect();
        this.offsetX = e.clientX - rect.left;
        this.offsetY = e.clientY - rect.top;
        
        juguete.elemento.classList.add('arrastrando');
        juguete.elemento.style.position = 'fixed';
        juguete.elemento.style.left = rect.left + 'px';
        juguete.elemento.style.top = rect.top + 'px';
        juguete.elemento.style.width = rect.width + 'px';
        
        this.app.reproducirSonido('lapiz', 0.3);
    }
    
    arrastrar(e) {
        if (!this.arrastrando) return;
        
        e.preventDefault();
        const x = e.clientX - this.offsetX;
        const y = e.clientY - this.offsetY;
        
        this.arrastrando.elemento.style.left = x + 'px';
        this.arrastrando.elemento.style.top = y + 'px';
        
        this.verificarBrilloCajas(x, y);
    }
    
    verificarBrilloCajas(x, y) {
        Object.values(this.cajas).forEach(caja => caja.classList.remove('brillar'));
        
        for (let tipo in this.cajas) {
            const caja = this.cajas[tipo];
            const rect = caja.getBoundingClientRect();
            
            if (x > rect.left && x < rect.right && y > rect.top && y < rect.bottom) {
                caja.classList.add('brillar');
                break;
            }
        }
    }
    
    finalizarArrastre(e) {
        if (!this.arrastrando) return;
        
        e.preventDefault();
        const juguete = this.arrastrando;
        const x = e.clientX || (e.changedTouches?.[0]?.clientX || 0);
        const y = e.clientY || (e.changedTouches?.[0]?.clientY || 0);
        
        Object.values(this.cajas).forEach(caja => caja.classList.remove('brillar'));
        
        let cajaDestino = null;
        for (let tipo in this.cajas) {
            const rect = this.cajas[tipo].getBoundingClientRect();
            if (x > rect.left && x < rect.right && y > rect.top && y < rect.bottom) {
                cajaDestino = tipo;
                break;
            }
        }
        
        if (cajaDestino && cajaDestino === juguete.tipo) {
            this.colocarJuguete(juguete, cajaDestino);
        } else if (cajaDestino) {
            this.app.reproducirSonido('error');
            const frasesError = this.app.frasesSheriff.error;
            const frase = frasesError[Math.floor(Math.random() * frasesError.length)];
            this.app.hablar(frase);
            this.regresarJuguete(juguete);
        } else {
            this.regresarJuguete(juguete);
        }
        
        juguete.elemento.classList.remove('arrastrando');
        juguete.elemento.style.position = '';
        juguete.elemento.style.left = '';
        juguete.elemento.style.top = '';
        juguete.elemento.style.width = '';
        this.arrastrando = null;
    }
    
    colocarJuguete(juguete, tipoCaja) {
        juguete.colocado = true;
        this.juguetesColocados++;
        
        const rect = juguete.elemento.getBoundingClientRect();
        this.app.crearEstrella(rect.left + rect.width/2, rect.top);
        this.app.reproducirSonido('pop');
        
        const frasesAcierto = this.app.frasesSheriff.acierto;
        const frase = frasesAcierto[Math.floor(Math.random() * frasesAcierto.length)];
        this.app.hablar(frase);
        
        this.cajas[tipoCaja].classList.add('rebotar');
        setTimeout(() => this.cajas[tipoCaja].classList.remove('rebotar'), 400);
        
        let slotNombre = tipoCaja === 'pelota' ? 'pelotas' : 
                        tipoCaja === 'bloques' ? 'bloques' : 'libros';
        
        const slotImg = document.createElement('img');
        slotImg.src = `imagenes/${juguete.tipo}.png`;
        slotImg.className = 'juguete-colocado';
        this.slots[slotNombre].appendChild(slotImg);
        
        juguete.elemento.style.display = 'none';
        
        if (this.juguetesColocados === this.juguetesPorNivel[this.nivel]) {
            this.completarNivel();
        }
    }
    
    regresarJuguete(juguete) {
        juguete.elemento.style.transition = 'all 0.3s ease';
        juguete.elemento.style.transform = 'scale(1)';
        juguete.elemento.style.position = '';
        juguete.elemento.style.left = '';
        juguete.elemento.style.top = '';
        
        setTimeout(() => {
            juguete.elemento.style.transition = '';
        }, 300);
    }
    
    completarNivel() {
        this.app.celebrar();
        
        if (this.nivel < 3) {
            this.app.niveles.juguetes++;
            setTimeout(() => {
                this.app.hablar("¡Siguiente nivel!");
                this.app.cargarJuegoJuguetes();
            }, 2000);
        } else {
            this.app.hablar("¡Ganaste! Eres el mejor");
            setTimeout(() => {
                this.app.mostrarPantalla('menu');
            }, 3000);
        }
    }
}

// ============================================
// JUEGO 2: LIMPIAR EL AULA
// ============================================
class JuegoLimpiarAula {
    constructor(app) {
        this.app = app;
        this.nivel = app.niveles.limpiar;
        this.fase = 1;
        
        this.config = {
            1: { lapices: 3, crayones: 2, manchas: 3 },
            2: { lapices: 4, crayones: 3, manchas: 5 },
            3: { lapices: 5, crayones: 4, manchas: 7 }
        };
        
        this.elementosEnMesa = [];
        this.manchas = [];
        this.manchasMojadas = 0;
        this.arrastrando = null;
        this.offsetX = 0;
        this.offsetY = 0;
        this.cartucheraLlena = false;
        
        this.elementosContainer = document.getElementById('elementosSobreMesa');
        this.aguaCanvas = document.getElementById('aguaCanvas');
        this.ctx = this.aguaCanvas.getContext('2d');
        this.mensajeAyuda = document.getElementById('ayudaTexto');
        
        this.init();
    }
    
    init() {
        this.limpiarMesa();
        this.crearCartuchera();
        this.crearUtilesEscolares();
        this.crearManchas();
        this.agregarEventListeners();
        this.iniciarFase1();
    }
    
    limpiarMesa() {
        this.elementosContainer.innerHTML = '';
        this.elementosEnMesa = [];
        this.manchas = [];
        this.manchasMojadas = 0;
        
        this.aguaCanvas.width = this.aguaCanvas.offsetWidth;
        this.aguaCanvas.height = this.aguaCanvas.offsetHeight;
        this.ctx.clearRect(0, 0, this.aguaCanvas.width, this.aguaCanvas.height);
    }
    
    crearCartuchera() {
        const cartuchera = document.createElement('div');
        cartuchera.className = 'cartuchera-mesa';
        cartuchera.id = 'cartucheraMesa';
        cartuchera.style.left = '70%';
        cartuchera.style.top = '40%';
        cartuchera.style.transform = 'translate(-50%, -50%)';
        
        const img = document.createElement('img');
        img.src = 'imagenes/cartuchera.png';
        img.alt = 'Cartuchera';
        
        cartuchera.appendChild(img);
        this.elementosContainer.appendChild(cartuchera);
        this.cartucheraElemento = cartuchera;
    }
    
    crearUtilesEscolares() {
        const config = this.config[this.nivel];
        
        for (let i = 0; i < config.lapices; i++) {
            this.crearElemento('lapiz', `lapiz-${i}`);
        }
        
        for (let i = 0; i < config.crayones; i++) {
            this.crearElemento('crayon', `crayon-${i}`);
        }
    }
    
    crearElemento(tipo, id) {
        const elemento = document.createElement('div');
        elemento.className = 'elemento-sobre-mesa';
        elemento.id = id;
        elemento.dataset.tipo = tipo;
        elemento.dataset.fase = '1';
        elemento.dataset.colocado = 'false';
        
        const left = 15 + Math.random() * 50;
        const top = 20 + Math.random() * 50;
        elemento.style.left = left + '%';
        elemento.style.top = top + '%';
        elemento.style.transform = `rotate(${Math.random() * 30 - 15}deg)`;
        
        const img = document.createElement('img');
        img.src = `imagenes/${tipo}.png`;
        img.alt = tipo;
        img.draggable = false;
        
        elemento.appendChild(img);
        this.elementosContainer.appendChild(elemento);
        this.elementosEnMesa.push(elemento);
    }
    
    crearManchas() {
        const config = this.config[this.nivel];
        
        for (let i = 0; i < config.manchas; i++) {
            const mancha = document.createElement('img');
            const colores = ['mancha-roja', 'mancha-azul', 'mancha-verde'];
            const color = colores[Math.floor(Math.random() * colores.length)];
            
            mancha.src = `imagenes/${color}.png`;
            mancha.className = 'mancha-sobre-mesa';
            mancha.dataset.id = `mancha-${i}`;
            mancha.dataset.activa = 'true';
            mancha.dataset.mojada = 'false';
            
            const left = 15 + Math.random() * 70;
            const top = 15 + Math.random() * 60;
            mancha.style.left = left + '%';
            mancha.style.top = top + '%';
            
            this.elementosContainer.appendChild(mancha);
            this.manchas.push(mancha);
        }
    }
    
    agregarEventListeners() {
        document.addEventListener('mousedown', (e) => this.iniciarArrastre(e));
        document.addEventListener('touchstart', (e) => {
            e.preventDefault();
            this.iniciarArrastre(e.touches[0]);
        });
        
        document.addEventListener('mousemove', (e) => this.arrastrar(e));
        document.addEventListener('touchmove', (e) => {
            e.preventDefault();
            this.arrastrar(e.touches[0]);
        });
        
        document.addEventListener('mouseup', (e) => this.finalizarArrastre(e));
        document.addEventListener('touchend', (e) => this.finalizarArrastre(e));
    }
    
    iniciarArrastre(e) {
        const elemento = e.target.closest('.elemento-sobre-mesa');
        if (!elemento) return;
        
        const tipo = elemento.dataset.tipo;
        
        if (this.fase === 1 && tipo !== 'lapiz' && tipo !== 'crayon') return;
        if (this.fase === 2 && tipo !== 'spray') return;
        if (this.fase === 3 && tipo !== 'esponja') return;
        
        e.preventDefault();
        this.arrastrando = elemento;
        
        const rect = elemento.getBoundingClientRect();
        this.offsetX = e.clientX - rect.left;
        this.offsetY = e.clientY - rect.top;
        
        elemento.classList.add('arrastrando');
        elemento.style.position = 'fixed';
        elemento.style.left = rect.left + 'px';
        elemento.style.top = rect.top + 'px';
        elemento.style.width = rect.width + 'px';
        elemento.style.zIndex = '1000';
        
        this.app.reproducirSonido('lapiz', 0.2);
        
        if (tipo === 'spray') {
            this.aguaCanvas.width = this.aguaCanvas.offsetWidth;
            this.aguaCanvas.height = this.aguaCanvas.offsetHeight;
            this.ctx.strokeStyle = 'rgba(173, 216, 230, 0.9)';
            this.ctx.lineWidth = 60;
            this.ctx.lineCap = 'round';
            this.ctx.lineJoin = 'round';
            this.ctx.clearRect(0, 0, this.aguaCanvas.width, this.aguaCanvas.height);
            
            this.app.reproducirSonido('agua', 0.3);
        }
    }
    
    arrastrar(e) {
        if (!this.arrastrando) return;
        
        e.preventDefault();
        const x = e.clientX - this.offsetX;
        const y = e.clientY - this.offsetY;
        
        this.arrastrando.style.left = x + 'px';
        this.arrastrando.style.top = y + 'px';
        
        if (this.arrastrando.dataset.tipo === 'spray') {
            this.dibujarAgua(e.clientX, e.clientY);
            this.verificarMojarMancha(e.clientX, e.clientY);
        }
        
        if (this.arrastrando.dataset.tipo === 'esponja') {
            this.verificarLimpiarMancha(e.clientX, e.clientY);
        }
    }
    
    dibujarAgua(x, y) {
        const rect = this.aguaCanvas.getBoundingClientRect();
        const canvasX = x - rect.left;
        const canvasY = y - rect.top;
        
        if (canvasX > 0 && canvasX < rect.width && canvasY > 0 && canvasY < rect.height) {
            this.ctx.beginPath();
            this.ctx.arc(canvasX, canvasY, 50, 0, Math.PI * 2);
            this.ctx.fillStyle = 'rgba(173, 216, 230, 0.4)';
            this.ctx.fill();
        }
    }
    
    verificarMojarMancha(x, y) {
        this.manchas.forEach(mancha => {
            if (mancha.dataset.mojada === 'true') return;
            
            const rect = mancha.getBoundingClientRect();
            
            const margen = 80;
            if (x > rect.left - margen && x < rect.right + margen && 
                y > rect.top - margen && y < rect.bottom + margen) {
                
                mancha.dataset.mojada = 'true';
                mancha.style.filter = 'brightness(0.7) saturate(1.8)';
                mancha.style.transform = 'scale(1.2)';
                mancha.style.transition = 'all 0.3s ease';
                
                this.manchasMojadas++;
                
                this.app.reproducirSonido('pop', 0.3);
                this.app.crearEstrella(x, y - 40);
                
                if (this.manchasMojadas === this.manchas.length) {
                    setTimeout(() => {
                        this.pasarFase3();
                    }, 500);
                }
            }
        });
    }
    
    verificarLimpiarMancha(x, y) {
        this.manchas.forEach(mancha => {
            if (mancha.dataset.activa !== 'true') return;
            
            const rect = mancha.getBoundingClientRect();
            
            const margen = 60;
            if (x > rect.left - margen && x < rect.right + margen && 
                y > rect.top - margen && y < rect.bottom + margen) {
                
                mancha.dataset.activa = 'false';
                mancha.classList.add('eliminando');
                this.app.reproducirSonido('pop', 0.4);
                this.app.crearEstrella(x, y - 40);
                
                setTimeout(() => {
                    mancha.remove();
                    this.manchas = this.manchas.filter(m => m.dataset.activa === 'true');
                    
                    if (this.manchas.length === 0) {
                        this.completarNivel();
                    }
                }, 300);
            }
        });
    }
    
    finalizarArrastre(e) {
        if (!this.arrastrando) return;
        
        e.preventDefault();
        
        if (this.fase === 1 && 
            (this.arrastrando.dataset.tipo === 'lapiz' || this.arrastrando.dataset.tipo === 'crayon')) {
            
            const rectCartuchera = this.cartucheraElemento.getBoundingClientRect();
            const x = e.clientX || (e.changedTouches?.[0]?.clientX || 0);
            const y = e.clientY || (e.changedTouches?.[0]?.clientY || 0);
            
            const margen = 90;
            if (x > rectCartuchera.left - margen && x < rectCartuchera.right + margen && 
                y > rectCartuchera.top - margen && y < rectCartuchera.bottom + margen) {
                
                this.arrastrando.remove();
                this.elementosEnMesa = this.elementosEnMesa.filter(el => el !== this.arrastrando);
                this.app.reproducirSonido('pop');
                this.app.crearEstrella(x, y - 40);
                
                if (this.elementosEnMesa.length === 0) {
                    this.cartucheraElemento.classList.add('llena');
                    setTimeout(() => {
                        this.cartucheraElemento.remove();
                        this.pasarFase2();
                    }, 600);
                }
            }
        }
        
        if (this.arrastrando) {
            this.arrastrando.classList.remove('arrastrando');
            this.arrastrando.style.position = '';
            this.arrastrando.style.left = '';
            this.arrastrando.style.top = '';
            this.arrastrando.style.width = '';
            this.arrastrando.style.zIndex = '';
        }
        
        this.arrastrando = null;
    }
    
    iniciarFase1() {
        this.fase = 1;
        this.mensajeAyuda.textContent = '🎯 ¡Arrastra los lápices a la cartuchera!';
        this.app.hablar('Guarda los lápices en la cartuchera');
    }
    
    pasarFase2() {
        this.fase = 2;
        this.mensajeAyuda.textContent = '💧 ¡Echa agua en las manchas!';
        this.app.hablar('Echa agua en las manchas');
        
        const spray = document.createElement('div');
        spray.className = 'elemento-sobre-mesa';
        spray.dataset.tipo = 'spray';
        spray.style.left = '10%';
        spray.style.top = '60%';
        spray.style.transform = 'rotate(-10deg)';
        
        const img = document.createElement('img');
        img.src = 'imagenes/spray-agua.png';
        img.alt = 'Spray de agua';
        
        spray.appendChild(img);
        this.elementosContainer.appendChild(spray);
    }
    
    pasarFase3() {
        this.fase = 3;
        this.mensajeAyuda.textContent = '🧽 ¡Limpia las manchas con la esponja!';
        this.app.hablar('Limpia las manchas con la esponja');
        
        this.ctx.clearRect(0, 0, this.aguaCanvas.width, this.aguaCanvas.height);
        
        const spray = document.querySelector('[data-tipo="spray"]');
        if (spray) spray.remove();
        
        const esponja = document.createElement('div');
        esponja.className = 'elemento-sobre-mesa';
        esponja.dataset.tipo = 'esponja';
        esponja.style.left = '80%';
        esponja.style.top = '60%';
        esponja.style.transform = 'rotate(10deg)';
        
        const img = document.createElement('img');
        img.src = 'imagenes/esponja.png';
        img.alt = 'Esponja';
        
        esponja.appendChild(img);
        this.elementosContainer.appendChild(esponja);
    }
    
    completarNivel() {
        this.app.celebrar();
        
        if (this.nivel < 3) {
            this.app.niveles.limpiar++;
            setTimeout(() => {
                this.app.hablar("¡Siguiente nivel!");
                this.app.cargarJuegoLimpiar();
            }, 2000);
        } else {
            this.app.hablar("¡Eres un campeón!");
            setTimeout(() => {
                this.app.mostrarPantalla('menu');
            }, 3000);
        }
    }
}

// ============================================
// JUEGO 3: EL CAMINO DEL SHERIFF (CON FLECHAS TÁCTILES)
// ============================================
class JuegoCaminoSheriff {
    constructor(app) {
        this.app = app;
        
        // Configuración del laberinto
        this.filas = 7;
        this.columnas = 7;
        this.posicionSheriff = { fila: 6, columna: 0 }; // Empieza abajo izquierda
        this.posicionObjetivo = { fila: 0, columna: 6 }; // Lavamanos arriba derecha
        
        // Obstáculos
        this.obstaculos = [
            { fila: 1, columna: 1, tipo: 'mochila' },
            { fila: 1, columna: 3, tipo: 'silla' },
            { fila: 2, columna: 4, tipo: 'mochila' },
            { fila: 3, columna: 2, tipo: 'silla' },
            { fila: 4, columna: 5, tipo: 'mochila' },
            { fila: 5, columna: 1, tipo: 'silla' },
            { fila: 5, columna: 3, tipo: 'mochila' }
        ];
        
        // Elementos del DOM
        this.laberintoGrid = document.getElementById('laberintoGrid');
        this.mensajeTexto = document.getElementById('mensajeTextoCamino');
        this.victoriaDiv = document.getElementById('victoriaCamino');
        this.btnMenuCamino = document.getElementById('btnMenuCamino');
        
        // Botones de flechas
        this.btnArriba = document.getElementById('btnArriba');
        this.btnAbajo = document.getElementById('btnAbajo');
        this.btnIzquierda = document.getElementById('btnIzquierda');
        this.btnDerecha = document.getElementById('btnDerecha');
        
        // Inicializar
        this.inicializarLaberinto();
        this.agregarEventListeners();
        
        // Mensaje inicial
        this.mostrarMensaje('¡Debo ir a lavarme las manos después de limpiar el aula!');
        this.app.hablar('Debo ir a lavarme las manos después de limpiar el aula');
    }
    
    inicializarLaberinto() {
        this.laberintoGrid.innerHTML = '';
        
        for (let fila = 0; fila < this.filas; fila++) {
            for (let columna = 0; columna < this.columnas; columna++) {
                const celda = document.createElement('div');
                celda.className = 'celda-laberinto';
                celda.dataset.fila = fila;
                celda.dataset.columna = columna;
                
                if (fila === this.posicionSheriff.fila && columna === this.posicionSheriff.columna) {
                    celda.classList.add('sheriff');
                    const img = document.createElement('img');
                    img.src = 'imagenes/sheriff-labrador.png';
                    img.alt = 'Sheriff';
                    celda.appendChild(img);
                }
                else if (fila === this.posicionObjetivo.fila && columna === this.posicionObjetivo.columna) {
                    const img = document.createElement('img');
                    img.src = 'imagenes/lavamanos.png';
                    img.alt = 'Lavamanos';
                    celda.appendChild(img);
                }
                else {
                    const obstaculo = this.obstaculos.find(obs => obs.fila === fila && obs.columna === columna);
                    if (obstaculo) {
                        celda.classList.add('pared');
                        const img = document.createElement('img');
                        img.src = `imagenes/${obstaculo.tipo}.png`;
                        img.alt = obstaculo.tipo;
                        celda.appendChild(img);
                    }
                }
                
                this.laberintoGrid.appendChild(celda);
            }
        }
    }
    
    agregarEventListeners() {
        // Eventos de teclado
        document.addEventListener('keydown', (e) => this.moverConTeclado(e));
        
        // Eventos táctiles para las flechas
        this.btnArriba.addEventListener('click', () => this.mover('arriba'));
        this.btnArriba.addEventListener('touchstart', (e) => {
            e.preventDefault();
            this.mover('arriba');
        });
        
        this.btnAbajo.addEventListener('click', () => this.mover('abajo'));
        this.btnAbajo.addEventListener('touchstart', (e) => {
            e.preventDefault();
            this.mover('abajo');
        });
        
        this.btnIzquierda.addEventListener('click', () => this.mover('izquierda'));
        this.btnIzquierda.addEventListener('touchstart', (e) => {
            e.preventDefault();
            this.mover('izquierda');
        });
        
        this.btnDerecha.addEventListener('click', () => this.mover('derecha'));
        this.btnDerecha.addEventListener('touchstart', (e) => {
            e.preventDefault();
            this.mover('derecha');
        });
        
        // Botón volver al menú
        this.btnMenuCamino.addEventListener('click', () => {
            this.victoriaDiv.classList.remove('mostrar');
            this.app.mostrarPantalla('menu');
        });
    }
    
    moverConTeclado(e) {
        switch(e.key) {
            case 'ArrowUp':
                e.preventDefault();
                this.mover('arriba');
                break;
            case 'ArrowDown':
                e.preventDefault();
                this.mover('abajo');
                break;
            case 'ArrowLeft':
                e.preventDefault();
                this.mover('izquierda');
                break;
            case 'ArrowRight':
                e.preventDefault();
                this.mover('derecha');
                break;
        }
    }
    
    mover(direccion) {
        let nuevaFila = this.posicionSheriff.fila;
        let nuevaColumna = this.posicionSheriff.columna;
        
        switch(direccion) {
            case 'arriba':
                nuevaFila--;
                break;
            case 'abajo':
                nuevaFila++;
                break;
            case 'izquierda':
                nuevaColumna--;
                break;
            case 'derecha':
                nuevaColumna++;
                break;
        }
        
        // Verificar límites
        if (nuevaFila < 0 || nuevaFila >= this.filas || nuevaColumna < 0 || nuevaColumna >= this.columnas) {
            return;
        }
        
        // Verificar obstáculo
        const esObstaculo = this.obstaculos.some(obs => obs.fila === nuevaFila && obs.columna === nuevaColumna);
        
        if (esObstaculo) {
            this.app.reproducirSonido('error');
            this.mostrarMensaje('¡Oh no! Eso ensucia el aula. Intenta otro camino.');
            this.app.hablar('Oh no, eso ensucia el aula');
            return;
        }
        
        // Mover Sheriff
        this.actualizarPosicionSheriff(nuevaFila, nuevaColumna);
        
        // Verificar victoria
        if (nuevaFila === this.posicionObjetivo.fila && nuevaColumna === this.posicionObjetivo.columna) {
            this.victoria();
        }
    }
    
    actualizarPosicionSheriff(nuevaFila, nuevaColumna) {
        const celdaAnterior = document.querySelector(`.celda-laberinto[data-fila="${this.posicionSheriff.fila}"][data-columna="${this.posicionSheriff.columna}"]`);
        celdaAnterior.classList.remove('sheriff');
        celdaAnterior.innerHTML = '';
        
        this.posicionSheriff.fila = nuevaFila;
        this.posicionSheriff.columna = nuevaColumna;
        
        const nuevaCelda = document.querySelector(`.celda-laberinto[data-fila="${nuevaFila}"][data-columna="${nuevaColumna}"]`);
        nuevaCelda.classList.add('sheriff');
        const img = document.createElement('img');
        img.src = 'imagenes/sheriff-labrador.png';
        img.alt = 'Sheriff';
        nuevaCelda.appendChild(img);
        
        this.app.reproducirSonido('lapiz', 0.2);
    }
    
    mostrarMensaje(texto) {
        this.mensajeTexto.textContent = texto;
    }
    
    victoria() {
        this.victoriaDiv.classList.add('mostrar');
        this.app.reproducirSonido('aplausos', 0.7);
        this.app.hablar('¡Excelente! Me lavé las manos');
        
        for (let i = 0; i < 15; i++) {
            setTimeout(() => {
                const x = Math.random() * window.innerWidth;
                const y = Math.random() * window.innerHeight;
                this.app.crearEstrella(x, y);
            }, i * 100);
        }
    }
}

// Iniciar aplicación
window.addEventListener('load', () => {
    window.app = new JuegosInfantiles();
});