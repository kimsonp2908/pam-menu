class CarritoComponent {
    constructor(stateManager, pedidoService, router) {
        this.state = stateManager;
        this.pedidoService = pedidoService;
        this.router = router;
        this.container = null;
        this.unsubscribe = null;
    }

    mount(containerId) {
        this.container = document.getElementById(containerId);
        if (!this.container) return;
        this.render();
        this.unsubscribe = this.state.subscribe(() => this.render());
    }

    render() {
        if (!this.container) return;

        const { carrito } = this.state.getState();
        const items = Array.isArray(carrito) ? carrito : [];

        if (items.length === 0) {
            this.container.innerHTML = `
                <div class="carrito-bar">
                    <p class="empty-cart">Tu carrito está vacío</p>
                </div>
            `;
            return;
        }

        const htmlItems = items.map(item => `
            <div class="cart-item">
                <div class="cart-item-info">
                    <p class="cart-item-name">${item.nombre}</p>
                    <p class="cart-item-price">S/ ${item.precio} × ${item.cantidad}</p>
                </div>
                <div class="cart-item-actions">
                    <button class="btn-cantidad btn-decrement" data-id="${item.id}">−</button>
                    <span class="cantidad">${item.cantidad}</span>
                    <button class="btn-cantidad btn-increment" data-id="${item.id}">+</button>
                </div>
            </div>
        `).join('');

        this.container.innerHTML = `
            <div class="carrito-bar">
                <div class="carrito-header">
                    <span>🛒 Mi Pedido (${this.state.getItemsCount()})</span>
                    <span>Total: S/ ${this.state.getTotalCarrito()}</span>
                </div>
                <div class="carrito-detalle">${htmlItems}</div>
                <div class="carrito-actions" style="display: flex; gap: 10px; margin-top: 10px;">
                    <button id="vaciarCarrito" class="btn-secondary" style="flex: 1; padding: 10px; border-radius: 10px; border: 1px solid #ddd; background: #f9f9f9;">Vaciar</button>
                    <button id="confirmarPedido" class="btn-primary" style="flex: 2; margin-top: 0;">Confirmar Pedido</button>
                </div>
            </div>
        `;

        this.attachEvents();
    }

    attachEvents() {
        const decrementBtns = this.container.querySelectorAll('.btn-decrement');
        const incrementBtns = this.container.querySelectorAll('.btn-increment');
        const vaciarBtn = this.container.querySelector('#vaciarCarrito');
        const confirmarBtn = this.container.querySelector('#confirmarPedido');

        decrementBtns.forEach(btn => {
            btn.onclick = () => {
                const id = btn.dataset.id;
                this.state.quitarDelCarrito(id);
            };
        });

        incrementBtns.forEach(btn => {
            btn.onclick = () => {
                const id = btn.dataset.id;
                const plato = this.state.getState().platos.find(p => p.id == id);
                if (plato) this.state.agregarAlCarrito(plato);
            };
        });

        if (vaciarBtn) {
            vaciarBtn.onclick = () => {
                if (confirm('¿Vaciar el carrito?')) {
                    this.state.vaciarCarrito();
                }
            };
        }

        if (confirmarBtn) {
            confirmarBtn.onclick = () => {
                this.router.navigateTo('pago');
            };
        }
    }

    destroy() {
        if (this.unsubscribe) this.unsubscribe();
    }
}