const productos = [
            { id: 1, nombre: "Laptop", precio: 355000, categoria: "Electronica", stock: true },
            { id: 2, nombre: "Mouse", precio: 33000, categoria: "Electronica", stock: true },
            { id: 3, nombre: "Cuaderno", precio: 2700, categoria: "Papel", stock: true },
            { id: 4, nombre: "Bolígrafo", precio: 2000, categoria: "Papel", stock: false },
            { id: 5, nombre: "Monitor", precio: 200000, categoria: "Electronica", stock: true },
            { id: 6, nombre: "Teclado", precio: 24000, categoria: "Electronica", stock: false },
            { id: 7, nombre: "Camiseta", precio: 5500, categoria: "Accesorios", stock: true },
            { id: 8, nombre: "Auriculares", precio: 45000, categoria: "Electronica", stock: true },
            {id: 9, nombre: "Mochila", precio: 12000, categoria: "Accesorios", stock: false },
            {id: 10, nombre: "Lapiz", precio: 1500, categoria: "Papel", stock: true }
        ];

        const selectCat = document.getElementById('categoria');
        const cats = [...new Set(productos.map(p => p.categoria))];
        cats.forEach(cat => {
            let opcion = document.createElement('option');
            opcion.value = cat;
            opcion.textContent = cat;
            selectCat.appendChild(opcion);
        });

        function mostrar(filtrados) {
            let contenedor = document.getElementById('lista');
            if (filtrados.length === 0) {
                contenedor.innerHTML = '<p>No hay productos</p>';
                return;
            }
            let html = '';
            for (let i = 0; i < filtrados.length; i++) {
                let p = filtrados[i];
                html += `<div class="tarjeta">
                            <h3>${p.nombre}</h3>
                            <p class="precio">$${p.precio}</p>
                            <p>${p.categoria}</p>
                            <p class="${p.stock ? 'stock' : 'sin-stock'}">${p.stock ? 'En stock' : 'Sin stock'}</p>
                        </div>`;
            }
            contenedor.innerHTML = html;
        }

        function filtrar() {
            let cat = document.getElementById('categoria').value;
            let maxPrecio = parseInt(document.getElementById('precioMax').value);
            let soloStock = document.getElementById('soloStock').checked;
            let texto = document.getElementById('buscar').value.toLowerCase();

            let resultado = productos.filter(function(p) {
                if (cat !== 'todos' && p.categoria !== cat) return false;
                if (p.precio > maxPrecio) return false;
                if (soloStock && !p.stock) return false;
                if (texto !== '' && !p.nombre.toLowerCase().includes(texto)) return false;
                return true;
            });
            mostrar(resultado);
        }

        let rango = document.getElementById('precioMax');
        let spanPrecio = document.getElementById('precioValor');
        rango.addEventListener('input', function() {
            spanPrecio.textContent = rango.value;
            filtrar();
        });

        document.getElementById('categoria').addEventListener('change', filtrar);
        document.getElementById('soloStock').addEventListener('change', filtrar);
        document.getElementById('buscar').addEventListener('input', filtrar);

        filtrar();