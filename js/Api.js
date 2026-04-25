const contenedor = document.getElementById("contenedor-DragonBall");
const estado = document.getElementById("estado");
const inputBusqueda = document.getElementById("busqueda");

async function cargarPersonajes(busqueda = "") {
    try {
        estado.textContent = "Cargando personajes...";

        const response = await fetch("https://dragonball-api.com/api/characters?limit=58");
        if (!response.ok) throw new Error("Error al cargar personajes");
        const data = await response.json();

        estado.textContent = "";

        const personajes = busqueda
            ? data.items.filter(p =>
                p.name.toLowerCase().includes(busqueda.toLowerCase())
              )
            : data.items;

        if (personajes.length === 0) {
            contenedor.innerHTML = "<p>No se encontraron personajes.</p>";
            return;
        }

        contenedor.innerHTML = personajes.map(p => `
            <div class="personaje">
                <img src="${p.image}" alt="${p.name}" onerror="this.src='https://via.placeholder.com/150'">
                <h3>${p.name}</h3>
                <p>Raza: ${p.race ?? "Desconocida"}</p>
                <p>ID: ${p.id}</p>
            </div>
        `).join("");

    } catch (error) {
        estado.textContent = "Error al cargar personajes";
        console.error(error);
    }
}

inputBusqueda.addEventListener("input", function () {
    const busqueda = inputBusqueda.value.toLowerCase().trim();

    if (busqueda.length === 0) {
        cargarPersonajes();
        return;
    }

    if (busqueda.length < 3) {
        estado.textContent = "Escribir al menos 3 caracteres para buscar";
        contenedor.innerHTML = "";
        return;
    }

    estado.textContent = "Buscando...";
    cargarPersonajes(busqueda);
});

cargarPersonajes();