/* =============================================
   Titulo: Del Grano a la Taza
   Estudiante: Joan Manuel Pérez Tejeda | 100228758
   Descripción: Tres en Raya con temática dominicana.
   ============================================= */

import { useEffect, useRef, useState } from 'react';
import './App.css';
import imgGreca from './imagenes/greca.png';
import imgGrano from './imagenes/grano.png';
import julianaAudio from './audios/juliana.mp3';
import llegoElPavoAudio from './audios/llego_el_pavo.mp3';
import ojalaQueLluevaCafeAudio from './audios/ojala_que_llueva_cafe.mp3';
import penaPorTiAudio from './audios/pena_por_ti.mp3';
import felizAudio from './audios/feliz.mp3';
import ganadorAudio from './audios/ganador.mp3';

const COMBINACIONES_GANADORAS = [
  [0, 1, 2], [3, 4, 5], [6, 7, 8],
  [0, 3, 6], [1, 4, 7], [2, 5, 8],
  [0, 4, 8], [2, 4, 6],
];

const CANCIONES = [
  { titulo: 'Juliana',               src: julianaAudio },
  { titulo: 'Llego el pavo',         src: llegoElPavoAudio },
  { titulo: 'Ojala que llueva cafe', src: ojalaQueLluevaCafeAudio },
  { titulo: 'Pena por ti',           src: penaPorTiAudio },
  { titulo: 'Feliz',              src: felizAudio },
];

function verificarGanador(tablero) {
  for (const [a, b, c] of COMBINACIONES_GANADORAS) {
    if (tablero[a] && tablero[a] === tablero[b] && tablero[a] === tablero[c]) {
      return { ganador: tablero[a], celdas: [a, b, c] };
    }
  }
  return null;
}

function minimax(tablero, esMaximizador) {
  const resultado = verificarGanador(tablero);
  if (resultado) return resultado.ganador === 'O' ? 10 : -10;
  if (tablero.every(celda => celda !== null)) return 0;

  if (esMaximizador) {
    let mejor = -Infinity;
    for (let i = 0; i < 9; i += 1) {
      if (!tablero[i]) {
        tablero[i] = 'O';
        mejor = Math.max(mejor, minimax(tablero, false));
        tablero[i] = null;
      }
    }
    return mejor;
  }

  let mejor = Infinity;
  for (let i = 0; i < 9; i += 1) {
    if (!tablero[i]) {
      tablero[i] = 'X';
      mejor = Math.min(mejor, minimax(tablero, true));
      tablero[i] = null;
    }
  }
  return mejor;
}

function mejorMovimientoIA(tablero, primeraJugadaHumana) {
  // Si el humano abrió en esquina inferior, la máquina juega al azar
  if (primeraJugadaHumana === 6 || primeraJugadaHumana === 8) {
    const vacias = tablero.map((v, i) => v === null ? i : null).filter(i => i !== null);
    return vacias[Math.floor(Math.random() * vacias.length)];
  }
  // Si no, Minimax perfecto
  let mejorPuntaje = -Infinity;
  let movimiento = -1;
  for (let i = 0; i < 9; i += 1) {
    if (!tablero[i]) {
      tablero[i] = 'O';
      const puntaje = minimax(tablero, false);
      tablero[i] = null;
      if (puntaje > mejorPuntaje) {
        mejorPuntaje = puntaje;
        movimiento = i;
      }
    }
  }
  return movimiento;
}

let audioContextGlobal = null;

function obtenerAudioContexto() {
  if (typeof window === 'undefined') return null;
  if (!audioContextGlobal) {
    const AudioCtx = window.AudioContext || window.webkitAudioContext;
    if (!AudioCtx) return null;
    audioContextGlobal = new AudioCtx();
  }
  if (audioContextGlobal.state === 'suspended') audioContextGlobal.resume();
  return audioContextGlobal;
}

function reproducirTono({ frecuencia = 440, duracion = 0.1, tipo = 'sine', volumen = 0.08, ataque = 0.005, liberacion = 0.08, inicio = 0 }) {
  const contexto = obtenerAudioContexto();
  if (!contexto) return;
  const oscilador = contexto.createOscillator();
  const ganancia = contexto.createGain();
  const tiempoInicio = contexto.currentTime + inicio;
  const tiempoFinal = tiempoInicio + duracion;
  oscilador.type = tipo;
  oscilador.frequency.setValueAtTime(frecuencia, tiempoInicio);
  ganancia.gain.setValueAtTime(0.0001, tiempoInicio);
  ganancia.gain.exponentialRampToValueAtTime(volumen, tiempoInicio + ataque);
  ganancia.gain.exponentialRampToValueAtTime(0.0001, tiempoFinal + liberacion);
  oscilador.connect(ganancia);
  ganancia.connect(contexto.destination);
  oscilador.start(tiempoInicio);
  oscilador.stop(tiempoFinal + liberacion);
}

function reproducirGolpeCafe() {
  reproducirTono({ frecuencia: 165, duracion: 0.05, tipo: 'triangle', volumen: 0.09, ataque: 0.002, liberacion: 0.04 });
  reproducirTono({ frecuencia: 122, duracion: 0.06, tipo: 'square', volumen: 0.045, ataque: 0.002, liberacion: 0.05, inicio: 0.01 });
}

function reproducirClinkGreca() {
  reproducirTono({ frecuencia: 880, duracion: 0.06, tipo: 'triangle', volumen: 0.07, ataque: 0.002, liberacion: 0.07 });
  reproducirTono({ frecuencia: 1180, duracion: 0.05, tipo: 'sine', volumen: 0.045, ataque: 0.002, liberacion: 0.08, inicio: 0.015 });
}

function reproducirTambora() {
  reproducirTono({ frecuencia: 160, duracion: 0.08, tipo: 'square', volumen: 0.08, ataque: 0.002, liberacion: 0.06 });
  reproducirTono({ frecuencia: 250, duracion: 0.06, tipo: 'triangle', volumen: 0.06, ataque: 0.002, liberacion: 0.05, inicio: 0.12 });
  reproducirTono({ frecuencia: 145, duracion: 0.08, tipo: 'square', volumen: 0.09, ataque: 0.002, liberacion: 0.06, inicio: 0.22 });
}

function hablarFrase(texto) {
  if (typeof window === 'undefined' || !window.speechSynthesis) return;
  window.speechSynthesis.cancel();
  const frase = new SpeechSynthesisUtterance(texto);
  frase.lang = 'es-DO';
  frase.rate = 0.95;
  frase.pitch = 0.95;
  window.speechSynthesis.speak(frase);
}

function reproducirGrecaSubiendo() {
  reproducirTono({ frecuencia: 220, duracion: 0.05, tipo: 'sine', volumen: 0.04, ataque: 0.002, liberacion: 0.04 });
  reproducirTono({ frecuencia: 260, duracion: 0.05, tipo: 'triangle', volumen: 0.045, ataque: 0.002, liberacion: 0.04, inicio: 0.08 });
  reproducirTono({ frecuencia: 310, duracion: 0.06, tipo: 'sine', volumen: 0.05, ataque: 0.002, liberacion: 0.05, inicio: 0.16 });
  reproducirTono({ frecuencia: 360, duracion: 0.06, tipo: 'triangle', volumen: 0.055, ataque: 0.002, liberacion: 0.05, inicio: 0.24 });
}

function FichaGrano() {
  return <img src={imgGrano} alt="grano de cafe" className="ficha-img" />;
}

function FichaGreca() {
  return <img src={imgGreca} alt="greca de cafe" className="ficha-img" />;
}

function Celda({ valor, onClick, esGanadora, jugadorActual }) {
  let clase = 'celda';
  if (valor === 'X') clase += ' celda-x';
  if (valor === 'O') clase += ' celda-o';
  if (esGanadora) clase += ' celda-ganadora';

  return (
    <button className={clase} onClick={onClick}>
      {valor === 'X' && <FichaGrano />}
      {valor === 'O' && <FichaGreca />}
      {!valor && (
        <span className="hover-preview">
          {jugadorActual === 'X' ? <FichaGrano /> : <FichaGreca />}
        </span>
      )}
    </button>
  );
}

export default function App() {
  const [modo, setModo] = useState('seleccion');
  const [tablero, setTablero] = useState(Array(9).fill(null));
  const [jugadorActual, setJugadorActual] = useState('X');
  const [turnoIA, setTurnoIA] = useState(false);
  const [marcador, setMarcador] = useState(() => {
    const guardado = localStorage.getItem('marcador-quisqueya');
    return guardado ? JSON.parse(guardado) : { X: 0, O: 0, empates: 0 };
  });
  const [juegoTerminado, setJuegoTerminado] = useState(false);
  const [celdasGanadoras, setCeldasGanadoras] = useState([]);
  const [mensaje, setMensaje] = useState('Turno de Cafe ☕');
  const [tipoMensaje, setTipoMensaje] = useState('');
  const [ganadorActual, setGanadorActual] = useState('');
  const [radioEncendida, setRadioEncendida] = useState(false);
  const [cancionActivaIndex, setCancionActivaIndex] = useState(0);
  const [primeraJugadaHumana, setPrimeraJugadaHumana] = useState(null);

  const radioRef = useRef(null);
  const ganadorRef = useRef(null);
  const cancionActiva = CANCIONES[cancionActivaIndex];

  function reproducirSonidoJugada(simbolo) {
    if (simbolo === 'X') { reproducirGolpeCafe(); return; }
    reproducirClinkGreca();
  }

  useEffect(() => {
    localStorage.setItem('marcador-quisqueya', JSON.stringify(marcador));
  }, [marcador]);

  // Efecto 1: crea el objeto Audio cuando cambia la canción
  useEffect(() => {
    const audio = new Audio(cancionActiva.src);
    audio.volume = 0.45;
    audio.loop = false;
    radioRef.current = audio;

    const manejarFin = () => {
      setCancionActivaIndex(i => (i + 1) % CANCIONES.length);
    };
    audio.addEventListener('ended', manejarFin);

    return () => {
      audio.pause();
      audio.currentTime = 0;
      audio.removeEventListener('ended', manejarFin);
      radioRef.current = null;
    };
  }, [cancionActivaIndex]);

  // Efecto 2: play/pause según radioEncendida
  useEffect(() => {
    const audio = radioRef.current;
    if (!audio) return;
    if (radioEncendida) {
      audio.play().catch(() => {});
    } else {
      audio.pause();
    }
  }, [radioEncendida, cancionActivaIndex]);

  useEffect(() => {
    if (modo !== 'maquina' || jugadorActual !== 'O' || juegoTerminado || !turnoIA) return undefined;

    const timer = setTimeout(() => {
      const copia = [...tablero];
      const indice = mejorMovimientoIA(copia, primeraJugadaHumana);
      if (indice === -1) return;

      const nuevoTablero = [...tablero];
      nuevoTablero[indice] = 'O';
      setTablero(nuevoTablero);
      reproducirSonidoJugada('O');

      const resultado = verificarGanador(nuevoTablero);
      if (resultado) {
        setMensaje('¡La máquina gana!🎉');
        setTipoMensaje('ganador');
        setGanadorActual('Máquina');
        setCeldasGanadoras(resultado.celdas);
        setJuegoTerminado(true);
        hablarFrase('Ay ombe');
        setMarcador(prev => ({ ...prev, O: prev.O + 1 }));
      } else if (nuevoTablero.every(celda => celda !== null)) {
        setMensaje('¡Empate! Ambos son guerreros 🤝');
        setTipoMensaje('empate');
        setGanadorActual('');
        setJuegoTerminado(true);
        hablarFrase('Tablas');
        setMarcador(prev => ({ ...prev, empates: prev.empates + 1 }));
      } else {
        setJugadorActual('X');
        setMensaje('Tu turno ☕');
        setTipoMensaje('');
      }
      setTurnoIA(false);
    }, 400);

    return () => clearTimeout(timer);
  }, [juegoTerminado, jugadorActual, modo, tablero, turnoIA]);

  function handleClic(indice) {
    if (tablero[indice] || juegoTerminado || turnoIA) return;

    const nuevoTablero = [...tablero];
    nuevoTablero[indice] = jugadorActual;
    setTablero(nuevoTablero);
    reproducirSonidoJugada(jugadorActual);
    if (jugadorActual === 'X' && primeraJugadaHumana === null) {
      setPrimeraJugadaHumana(indice);
    }

    const resultado = verificarGanador(nuevoTablero);
    if (resultado) {
      const nombreGanador = resultado.ganador === 'X'
        ? (modo === 'maquina' ? '¡Tú ganas!🎉' : '¡Cafe gana!🎉')
        : (modo === 'maquina' ? '¡La máquina gana!🎉' : '¡Greca gana!🎉');
      const ganadorCelebracion = resultado.ganador === 'X'
        ? (modo === 'maquina' ? 'Tú' : 'Cafe')
        : (modo === 'maquina' ? 'Máquina' : 'Greca');
      setMensaje(nombreGanador);
      setTipoMensaje('ganador');
      setGanadorActual(ganadorCelebracion);
      setCeldasGanadoras(resultado.celdas);
      setJuegoTerminado(true);
        if (!radioEncendida) {
          const audio = new Audio(ganadorAudio);
          ganadorRef.current = audio;
          audio.play().catch(() => {});
        } else {
          reproducirTambora();
        }
      setMarcador(prev => ({ ...prev, [resultado.ganador]: prev[resultado.ganador] + 1 }));
      return;
    }

    if (nuevoTablero.every(celda => celda !== null)) {
      setMensaje('¡Empate! 🤝');
      setTipoMensaje('empate');
      setGanadorActual('');
      setJuegoTerminado(true);
      hablarFrase('Tablas');
      setMarcador(prev => ({ ...prev, empates: prev.empates + 1 }));
      return;
    }

    const siguiente = jugadorActual === 'X' ? 'O' : 'X';
    if (modo === 'maquina' && siguiente === 'O') {
      setJugadorActual('O');
      setMensaje('La máquina está pensando… 🤖');
      setTipoMensaje('');
      setTurnoIA(true);
    } else {
      const nombre = siguiente === 'X'
        ? (modo === 'maquina' ? 'Tu turno ☕' : 'Turno de Cafe ☕')
        : 'Turno de Greca ☕';
      setJugadorActual(siguiente);
      setMensaje(nombre);
      setTipoMensaje('');
    }
  }

  function reiniciar() {
    if (ganadorRef.current) {
      ganadorRef.current.pause();
      ganadorRef.current.currentTime = 0;
      ganadorRef.current = null;
    }
    setTablero(Array(9).fill(null));
    setJugadorActual('X');
    setJuegoTerminado(false);
    setCeldasGanadoras([]);
    setTurnoIA(false);
    setGanadorActual('');
    setMensaje(modo === 'maquina' ? 'Tu turno ☕' : 'Turno de Cafe ☕');
    setTipoMensaje('');
    setPrimeraJugadaHumana(null);
  }

  function volverAlMenu() {
    reiniciar();
    setMarcador({ X: 0, O: 0, empates: 0 });
    setModo('seleccion');
  }

  function iniciarModo(modoElegido) {
    setModo(modoElegido);
    setTablero(Array(9).fill(null));
    setJugadorActual('X');
    setJuegoTerminado(false);
    setCeldasGanadoras([]);
    setTurnoIA(false);
    setGanadorActual('');
    setMarcador({ X: 0, O: 0, empates: 0 });
    setMensaje(modoElegido === 'maquina' ? 'Tu turno ☕' : 'Turno de Cafe ☕');
    setTipoMensaje('');
    setPrimeraJugadaHumana(null);
    reproducirGrecaSubiendo();
  }

  function alternarRadio() {
    obtenerAudioContexto();
    setRadioEncendida(activa => !activa);
  }

  function moverEmisora(direccion) {
    setCancionActivaIndex(i => (i + direccion + CANCIONES.length) % CANCIONES.length);
    if (!radioEncendida) setRadioEncendida(true);
  }

  const nombreX = modo === 'maquina' ? 'Tú' : 'Cafe';
  const nombreO = modo === 'maquina' ? 'Máquina' : 'Greca';

  const radioWidget = (
    <div className="radio-widget">
      <div className="barra-radio">
        <button className={`btn-radio ${radioEncendida ? 'activa' : ''}`} onClick={alternarRadio}>
          {radioEncendida ? '📻 Encendida' : '📻 Encender'}
        </button>
      </div>
      <div className="panel-emisoras">
        <div className="controles-emisora">
          <button className="btn-control-emisora" onClick={() => moverEmisora(-1)} aria-label="Cancion anterior">
            ◀
          </button>
          <div className="pantalla-emisora">
            <strong>{cancionActiva.titulo}</strong>
          </div>
          <button className="btn-control-emisora" onClick={() => moverEmisora(1)} aria-label="Siguiente cancion">
            ▶
          </button>
        </div>
      </div>
    </div>
  );

  if (modo === 'seleccion') {
    return (
      <div className="juego-wrapper">
        {radioWidget}
        <div className="cabecera">
          <h1 className="titulo-principal">Del Grano a la Taza</h1>
          <p className="cafe-tagline">☕ El café une a los dominicano☕</p>
        </div>
        <div className="leyenda-gracas">
          <div className="leyenda-item">
            <FichaGrano /><span>Cafe</span>
          </div>
          <div className="leyenda-item">
            <FichaGreca /><span>Greca</span>
          </div>
        </div>
        <div className="menu-seleccion">
          <p className="menu-titulo">Mado de juego</p>
          <button className="btn-modo" onClick={() => iniciarModo('2jugadores')}>
            <span className="modo-icono">👥</span>
            <span className="modo-nombre">2 Jugadores</span>
          </button>
          <button className="btn-modo btn-modo-ia" onClick={() => iniciarModo('maquina')}>
            <span className="modo-icono">🤖</span>
            <span className="modo-nombre">vs Máquina</span>
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="juego-wrapper">
      {radioWidget}
      <div className="cabecera">
        <h1 className="titulo-principal">Del Grano a la Taza</h1>
      </div>
      <div className="marcador">
        <div className={`tarjeta-jugador jugador-x ${jugadorActual === 'X' && !juegoTerminado ? 'activo' : ''}`}>
          <div className="simbolo-graca"><FichaGrano /></div>
          <span className="nombre-jugador">{nombreX}</span>
          <span className="puntos">{marcador.X}</span>
        </div>
        <div className="centro-marcador">
          <span className="vs">VS</span>
          <div className="caja-empates">
            <span className="label-empates">Empates</span>
            <span className="num-empates">{marcador.empates}</span>
          </div>
        </div>
        <div className={`tarjeta-jugador jugador-o ${jugadorActual === 'O' && !juegoTerminado ? 'activo' : ''}`}>
          <div className="simbolo-graca"><FichaGreca /></div>
          <span className="nombre-jugador">{nombreO}</span>
          <span className="puntos">{marcador.O}</span>
        </div>
      </div>
      <div className="barra-estado">
        <span className={`texto-estado ${tipoMensaje}`}>{mensaje}</span>
      </div>
      {tipoMensaje === 'ganador' && ganadorActual ? (
        <div className="celebracion-ganador">
          <div
            className={`taza-cafe ${modo === 'maquina' && ganadorActual === 'Máquina' ? 'taza-derramada' : ''}`}
            aria-hidden="true"
          >
            <span className="vapor vapor-uno"></span>
            <span className="vapor vapor-dos"></span>
            <span className="vapor vapor-tres"></span>
            <div className="cafe-liquido"></div>
            <div className="asa-taza"></div>
            <div className="plato-taza"></div>
            {modo === 'maquina' && ganadorActual === 'Máquina' ? <div className="charco-cafe"></div> : null}
          </div>
          <div className="texto-celebracion">
            <p>
              {modo === 'maquina' && ganadorActual === 'Máquina'
                ? 'La taza se derramo... vuelve a intentarlo'
                : 'Una taza de cafe para celebrar'}
            </p>
          </div>
        </div>
      ) : null}
      <div className="contenedor-tablero">
        <div className="tablero">
          {tablero.map((valor, i) => (
            <Celda
              key={i}
              valor={valor}
              onClick={() => handleClic(i)}
              esGanadora={celdasGanadoras.includes(i)}
              jugadorActual={jugadorActual}
            />
          ))}
        </div>
      </div>
      <button className="btn-reiniciar" onClick={reiniciar}>🔄 Nueva Partida</button>
      <button className="btn-menu" onClick={volverAlMenu}>← Cambiar modo</button>
    </div>
  );
}