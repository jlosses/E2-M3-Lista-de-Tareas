# Gestor Interactivo de Lista de Tareas

Cómo usar

1. Abre `index.html` en tu navegador.
2. Abre la consola del desarrollador (F12 o Ctrl+Shift+I) para ver la salida.
3. En la consola, ejecuta `iniciarGestor()` o recarga la página y haz clic en la interfaz para que llame a la función.
4. Ingresa tareas cuando se te solicite (prompt). Usa confirm para indicar si quieres agregar más.
5. La lista final se mostrará numerada en la consola con `console.log()`.

Conceptos aplicados

- Arrays: `let listaDeTareas = []`
- Métodos de array: `push()`
- Bucles: `do...while` para entrada y `forEach` para salida
- Entrada: `prompt()` y `confirm()`
- Salida: `console.log()`

Notas

- Si el usuario presiona Cancel en `prompt`, la operación se cancela.
- Se ignoran entradas vacías (se solicita nuevamente).
- Hay un límite de seguridad de 100 tareas para evitar bucles infinitos.
