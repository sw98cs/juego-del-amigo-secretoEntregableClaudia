# Amigo Secreto (JS)

Pequeña app web para **capturar nombres**, **listarlos** y **sortear** un “amigo secreto” al azar usando JavaScript puro (sin frameworks).

## Características
- ✅ Agregar nombres a una lista.
- ✅ Validación de entradas vacías.
- ✅ Renderizado de la lista sin duplicados.
- ✅ Sorteo aleatorio con `Math.random()` + `Math.floor()`.
- ✅ Mensaje de resultado en el DOM.

## Requisitos
- Un navegador moderno (no se requiere instalación).
- Archivos:
  - `index.html`
  - `app.js`
  - `style.css` (opcional)

## Estructura sugerida
```
/
├─ index.html
├─ app.js
├─ style.css
└─ assets/
   └─ amigo-secreto.png
```

## HTML mínimo requerido (ids importantes)
Asegúrate de tener estos elementos con **estos IDs**:

- Campo de texto: `#amigo`
- Lista de nombres: `#listaAmigos`
- Contenedor de resultado: `#resultado` (**en este proyecto es un `<ul>`**)

Ejemplo:
```html
<input type="text" id="amigo" placeholder="Escribe un nombre" />
<button onclick="agregarNombre()">Añadir</button>

<ul id="listaAmigos"></ul>
<ul id="resultado" aria-live="polite"></ul>

<button onclick="sortearAmigo()">Sortear amigo</button>
```

> **Nota:** Si prefieres mostrar el resultado como texto en lugar de lista, usa `<p id="resultado"></p>` y cambia el `innerHTML` del resultado conforme a ello.

## Lógica principal (resumen)
- **`agregarNombre()`**
  - Lee y limpia el valor del input `#amigo`.
  - Valida que no esté vacío.
  - Empuja el nombre al arreglo global `nombresAmigos`.
  - Llama a `renderLista()`.

- **`renderLista()`**
  - Limpia `#listaAmigos` con `innerHTML = ""`.
  - Recorre `nombresAmigos` y crea un `<li>` por cada nombre.

- **`sortearAmigo()`**
  - Valida que el arreglo no esté vacío.
  - Genera un índice aleatorio: `Math.floor(Math.random() * nombresAmigos.length)`.
  - Muestra el ganador en `#resultado`.
  - Como `#resultado` es un `<ul>`, inyecta un `<li>`.

## Código (JS) de referencia

```javascript
let nombresAmigos = []; // almacena los nombres

function agregarNombre() {
  const input = document.getElementById("amigo");
  const valor = (input.value || "").trim();

  if (!valor) {
    alert("Por favor, inserte un nombre válido");
    return;
  }

  nombresAmigos.push(valor);
  input.value = "";
  renderLista();
}

function renderLista() {
  const lista = document.getElementById("listaAmigos");
  if (!lista) return;

  lista.innerHTML = "";
  for (let i = 0; i < nombresAmigos.length; i++) {
    const li = document.createElement("li");
    li.textContent = nombresAmigos[i];
    lista.appendChild(li);
  }
}

function sortearAmigo() {
  if (nombresAmigos.length === 0) {
    alert("Primero agrega al menos un nombre");
    return;
  }

  const indice = Math.floor(Math.random() * nombresAmigos.length);
  const ganador = nombresAmigos[indice];

  const resultadoEl = document.getElementById("resultado");
  // Como 'resultado' es <ul>, crea un <li>. Si fuera <p>, cambia por un string plano.
  resultadoEl.innerHTML = `<li>🎉 Tu amigo secreto es: <strong>${ganador}</strong></li>`;
}
```

## Cómo ejecutar
1. Guarda los archivos.
2. Abre `index.html` en tu navegador (doble clic o “Open with…”).
3. Escribe nombres, pulsa **Añadir** y luego **Sortear amigo**.

## Solución de problemas
- **No se muestra nada / botones no funcionan**  
  Abre la consola (F12 → Console). Si ves `Uncaught SyntaxError`, revisa:
  - Que no haya caracteres extra (por ejemplo, un punto) después de cerrar `}` en las funciones.
  - Que el script correcto esté enlazado: `<script src="app.js" defer></script>`.
- **No se actualiza la lista**  
  Verifica que `renderLista()` se llame tras agregar y que los IDs coincidan.
- **Resultado no aparece**  
  Asegúrate de que el elemento con id `resultado` exista y su tipo coincida con el `innerHTML` que usas (si es `<ul>`, pon `<li>` dentro; si es `<p>`, texto plano).

## Mejoras sugeridas (opcionales)
- Eliminar nombres con un botón junto a cada `<li>`.
- Evitar nombres duplicados.
- Añadir botón **“Nuevo juego”** para limpiar todo.
- Guardar/recuperar la lista con `localStorage`.
- Estilos accesibles y mensajes con `aria-live`.

## Licencia
MIT
