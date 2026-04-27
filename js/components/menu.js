class MenuComponent {
    constructor(stateManager, containerId) {
        this.state = stateManager;
        this.container = document.getElementById(containerId);
        this.categoriaActiva = 'todos';
        this.platoComponents = new Map(); // Guardar referencias a los componentes
        this.unsubscribe = null;
    }

    init() {
        this.render();
        if (!this.eventsAttached) {
            this.attachEvents();
            this.attachPlatoEvents();
            this.eventsAttached = true;
        }
        this.unsubscribe = this.state.subscribe(() => this.updatePlatos());
    }

    render() {
        if (!this.container) return;
        
        const state = this.state.getState();
        const categorias = this.getCategorias(state.platos);
        
        this.container.innerHTML = `
            <div class="menu-content">
                <div id="categorias" class="categorias-container">
                    ${this.renderCategorias(categorias)}
                </div>
                <div id="listaPlatos" class="platos-container"></div>
            </div>
        `;
        
        this.renderPlatos();
    }

    getCategorias(platos) {
        if (!platos) return ['todos'];
        return ['todos', ...new Set(platos.map(p => p.categoria))];
    }

    renderCategorias(categorias) {
        return categorias.map(cat => `
            <button class="cat-btn ${this.categoriaActiva === cat ? 'active' : ''}" data-categoria="${cat}">
                ${cat.charAt(0).toUpperCase() + cat.slice(1)}
            </button>
        `).join('');
    }

    renderPlatos() {
        const state = this.state.getState();
        let platos = state.platos || [];
        
        if (this.categoriaActiva !== 'todos') {
            platos = platos.filter(p => p.categoria === this.categoriaActiva);
        }
        
        const platosContainer = document.getElementById('listaPlatos');
        if (!platosContainer) return;
        
        platosContainer.innerHTML = '';
        this.platoComponents.clear();
        
        platos.forEach(plato => {
            const enCarrito = state.carrito.find(i => i.id === plato.id);
            const cantidad = enCarrito ? enCarrito.cantidad : 0;
            
            const platoComp = new PlatoComponent(plato, cantidad);
            this.platoComponents.set(plato.id, platoComp);
            platosContainer.appendChild(platoComp.render());
        });
    }

    updatePlatos() {
        // Actualizar solo las cantidades sin re-renderizar todo
        const state = this.state.getState();
        
        this.platoComponents.forEach((comp, id) => {
            const enCarrito = state.carrito.find(i => i.id === id);
            const nuevaCantidad = enCarrito ? enCarrito.cantidad : 0;
            if (comp.cantidad !== nuevaCantidad) {
                comp.updateCantidad(nuevaCantidad);
            }
        });
    }

    attachEvents() {
        // Delegación de eventos para categorías
        this.container.addEventListener('click', (e) => {
            if (e.target.classList.contains('cat-btn')) {
                this.categoriaActiva = e.target.dataset.categoria;
                const state = this.state.getState();
                const categoriasContainer = document.getElementById('categorias');
                if (categoriasContainer) {
                    categoriasContainer.innerHTML = this.renderCategorias(this.getCategorias(state.platos));
                }
                this.renderPlatos();
            }
        });
    }

    attachPlatoEvents() {
        // Eventos para incrementar (delegación en el contenedor principal)
        this.container.addEventListener('click', (e) => {
            const btnIncrement = e.target.closest('.btn-increment');
            const btnDecrement = e.target.closest('.btn-decrement');

            if (btnIncrement) {
                const id = btnIncrement.dataset.id;
                const plato = this.state.getState().platos.find(p => p.id == id);
                if (plato) this.state.agregarAlCarrito(plato);
            }
            
            if (btnDecrement) {
                const id = btnDecrement.dataset.id;
                this.state.quitarDelCarrito(id);
            }
        });
    }

    destroy() {
        if (this.unsubscribe) this.unsubscribe();
    }
}