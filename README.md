# Tres en Raya — Edición Quisqueya
# ☕ Del Grano a la Taza ☕

## Estudiante:
**Joan Manuel Pérez Tejeda | 100228758**

---

## Descripción del juego

Tres en Raya con temática dominicana. Dos fichas se enfrentan en un tablero 3x3:
**Cafe (X)** vs **Greca (O)**. El primero en alinear tres de sus símbolos —
ya sea en fila, columna o diagonal — gana la partida.

Las fichas no son X y O genéricas: son imágenes reales de un **grano de café tostado**
y una **greca dominicana**, dándole al juego una identidad 100% criolla.

---

## Estructura

tres-en-raya-vite/
├── src/
│   ├── App.jsx
│   ├── App.css
│   ├── index.css
│   ├── main.jsx
│   ├── imagenes/
│   │   ├── grano.png
│   │   └── greca.png
│   └── audios/
│       ├── juliana.mp3
│       ├── llego_el_pavo.mp3
│       ├── ojala_que_llueva_cafe.mp3
│       ├── pena_por_ti.mp3
│       ├── singapur.mp3
│       └── ganador.mp3
├── package.json
├── README.md
└── evidencia_historial.txt

---

## Funcionalidades

- Tablero 3×3 interactivo con animaciones
- **Modo 2 Jugadores** — Cafe vs Greca en el mismo dispositivo
- **Modo vs Máquina** — IA con algoritmo Minimax
  - Si el jugador abre en la casilla 6 u 8 (esquinas inferiores), la máquina comete errores y se puede ganar
- Hover con ficha fantasma — al pasar el mouse por una celda vacía se ve la ficha que se va a colocar
- Detección automática de ganador y empate
- Animación de celebración con taza de café al ganar
- Marcador persistente usando `localStorage`
- Botón **Nueva Partida** para reiniciar sin perder el marcador
- Botón **Cambiar modo** para volver al menú
- **Radio dominicana** con 5 canciones reales:
  - Juliana
  - Llego el pavo
  - Ojalá que llueva café
  - Pena por ti
  - feliz
  - Navegación con ◀ ▶ entre canciones
- Sonido de victoria al ganar (si la radio está apagada)
- Efectos de sonido al colocar fichas (golpe de café y clink de greca)
- Diseño con los colores de la bandera dominicana 🇩🇴

---

## Tecnologías utilizadas

- **React 18** con Vite
- `useState` — para manejar el estado del tablero, turno, marcador y radio
- `useEffect` — para el audio, la IA y sincronizar con `localStorage`
- `useRef` — para controlar los objetos de audio sin re-renderizar
- `useMemo` — para calcular la canción activa eficientemente
- **Web Audio API** — para los efectos de sonido generados en tiempo real
- **Speech Synthesis API** — para las frases habladas al ganar o empatar
- **CSS personalizado** con animaciones y fuentes de Google Fonts
- **Algoritmo Minimax** para la inteligencia artificial

---

## Qué aprendí

- Cómo crear y usar **componentes en React** (por ejemplo, el componente `Celda`)
- Cómo funciona **`useState`** para que la interfaz se actualice sola al hacer clic
- Cómo usar **`useEffect`** para sincronizar datos con `localStorage` y manejar audio
- Cómo usar **`useRef`** para guardar referencias a objetos de audio sin perderlos entre renders
- Cómo pasar **props** de un componente padre a uno hijo
- La lógica para **detectar un ganador** revisando las 8 combinaciones posibles
- Cómo implementar el **algoritmo Minimax** para una IA imbatible
- Cómo manejar **archivos de audio e imágenes** en un proyecto Vite
- Cómo estructurar un proyecto React real con `src/`, `App.jsx`, `App.css`

---

## Qué parte fue más difícil

La parte más difícil fue el **manejo del audio**. Lograr que la radio no reiniciara
la canción al hacer clic en el tablero requirió separar el `useEffect` en dos:
uno para crear el objeto `Audio` cuando cambia la canción, y otro solo para
el play/pause. También fue retador implementar el algoritmo **Minimax** y entender
por qué contra una IA perfecta nunca se puede ganar, lo que llevó a agregar
la condición de apertura en esquinas inferiores para que la máquina cometa errores.

---

## Cómo ejecutar el proyecto

```bash
# 1. Instalar dependencias
npm install

# 2. Iniciar el servidor de desarrollo
npm run dev

# 3. Abrir en el navegador
http://localhost:5173
```

> **Nota:** El comando es `npm run dev` (no `npm start`) porque el proyecto usa **Vite**.
> El puerto por defecto de Vite es `5173`, no `3000`.

---

*¡Quisqueya la Bella!* 🇩🇴