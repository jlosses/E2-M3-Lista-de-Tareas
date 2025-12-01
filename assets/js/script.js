// Gestor interactivo de lista de tareas (salida por consola)

(function () {
  'use strict';

  function iniciarGestor() {
    const listaDeTareas = [];

    console.log('--- Gestor Interactivo de Lista de Tareas ---');

    let agregarMas = true;

    do {
      const tarea = prompt('Ingresa una nueva tarea:');

      if (tarea === null) {
        console.log('Operación cancelada por el usuario.');
        agregarMas = false;
        break;
      }

      const texto = tarea.trim();

      if (texto === '') {
        console.log('Aviso: la tarea no puede estar vacía. Intenta de nuevo.');
        // continuar el bucle sin preguntar confirm
        continue;
      }

      listaDeTareas.push(texto);
      console.log(`Tarea agregada: "${texto}"`);

      agregarMas = confirm('¿Deseas agregar otra tarea?');
    } while (agregarMas && listaDeTareas.length < 100);

    if (listaDeTareas.length === 0) {
      console.log('\nNo se agregaron tareas.');
      return;
    }

    console.log('\n--- Lista de Tareas Pendientes ---');

    listaDeTareas.forEach((tarea, i) => {
      console.log(`${i + 1}. ${tarea}`);
    });

    console.log(`\nTotal de tareas: ${listaDeTareas.length}`);
  }

  // Exponer función simple en window para poder iniciarla desde la página
  window.iniciarGestor = iniciarGestor;

  // Mensaje de instrucción al cargar
  window.addEventListener('load', () => {
    console.log('Bienvenido al Gestor de Tareas 📝');
    console.log('Ejecuta iniciarGestor() o haz clic en la página para iniciarlo.');
  });
})();
