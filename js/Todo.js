const form = document.getElementById('formTarea');
    const input = document.getElementById('tareaInput');
    const lista = document.getElementById('listaTareas');
    const contadorSpan = document.getElementById('pendientes');

    
    function actualizarContador() {
        const tareas = document.querySelectorAll('.tarea');
        let pendientes = 0;
        tareas.forEach(tarea => {
            if (!tarea.classList.contains('completada')) {
                pendientes++;
            }
        });
        contadorSpan.textContent = pendientes;
    }

    
    function agregarTarea(texto) {
        const li = document.createElement('li');
        li.className = 'tarea';

        const span = document.createElement('span');
        span.textContent = texto;
        
        span.addEventListener('click', () => {
            li.classList.toggle('completada');
            actualizarContador();
        });

        const botonEliminar = document.createElement('button');
        botonEliminar.textContent = 'Eliminar';
        botonEliminar.addEventListener('click', () => {
            li.remove();
            actualizarContador();
        });

        li.appendChild(span);
        li.appendChild(botonEliminar);
        lista.appendChild(li);
        input.value = '';
        actualizarContador();
    }


    form.addEventListener('submit', (e) => {
        e.preventDefault();
        const texto = input.value.trim();
        if (texto === '') {
            alert('No podés agregar una tarea vacía');
            return;
        }
        agregarTarea(texto);
    });