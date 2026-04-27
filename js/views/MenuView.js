class MenuView {
    constructor(appState, router, pedidoService) {
        this.appState = appState;
        this.router = router;
        this.pedidoService = pedidoService;
        this.container = document.getElementById('screenMenu');
        this.menuComponent = new MenuComponent(appState, 'screenMenu');
        this.carritoComponent = new CarritoComponent(appState, pedidoService, router);
    }

    async init() {
        if (!this.container) {
            console.error('MenuView: no se encontró #screenMenu');
            return;
        }
        await this.render();
    }

    async render() {
        if (!this.container) return;

        try {
            const cliente = this.appState.getState().cliente || {};
            let platos = await this.pedidoService.cargarPlatos();
            if (!Array.isArray(platos)) platos = [];
            this.appState.setState({ platos });

            this.container.innerHTML = `
                <div class="menu-header">
                    <h1>Don Guille</h1>
                    <div class="time-container" style="margin: 10px 0;">
                        <p id="live-clock" style="font-weight: 600; color: #3a7fa8; background: white; border: 1px solid #b8d8e8;"></p>
                    </div>
                    <h2>Bienvenido, ${cliente.nombre || 'Cliente'}</h2>
                    <p>Mesa: ${cliente.mesa || '-'}</p>
                </div>
                <div id="menu-content"></div>
                <div id="carritoContainer"></div>
            `;

            this.startClock();

            const menuContent = this.container.querySelector('#menu-content');
            if (menuContent) {
                this.menuComponent.container = menuContent;
                this.menuComponent.init();
            }

            this.carritoComponent.mount('carritoContainer');
        } catch (error) {
            console.error('MenuView render error:', error);
            this.container.innerHTML = '<p class="error-message">No se pudo cargar el menú.</p>';
        }
    }

    startClock() {
        const update = () => {
            const clockEl = document.getElementById('live-clock');
            if (clockEl) {
                const now = new Date();
                const dateStr = now.toLocaleDateString('es-ES', { weekday: 'long', day: 'numeric', month: 'long' });
                const timeStr = now.toLocaleTimeString('es-ES', { hour: '2-digit', minute: '2-digit', second: '2-digit' });
                clockEl.innerHTML = ` ${dateStr} |  ${timeStr}`;
            } else {
                clearInterval(this.clockInterval);
            }
        };
        update();
        this.clockInterval = setInterval(update, 1000);
    }

    destroy() {
        if (this.clockInterval) clearInterval(this.clockInterval);
    }
}