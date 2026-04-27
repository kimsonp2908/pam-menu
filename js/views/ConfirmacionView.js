class ConfirmacionView {
    constructor(stateManager, router, firebaseService) {
        this.state = stateManager;
        this.router = router;
        this.firebase = firebaseService;
        this.container = document.getElementById('screenConfirmacion');
    }

    init() {
        this.render();
    }

    render() {
        if (!this.container) return;
        
        const pedidoActual = this.state.getState().pedidoActual || {};
        const jsonPedido = JSON.stringify(pedidoActual, null, 2);

        this.container.innerHTML = `
            <div class="confirmacion">
                <div class="confirm-icon">:D</div>
                <h2>¡Pedido enviado con éxito!</h2>
                <p>Tu pedido está siendo preparado. Los datos se han guardado en el historial local.</p>
                
                <div style="margin: 20px 0; display: flex; flex-direction: column; gap: 10px; align-items: center;">
                    <button id="btnDownloadHistory" class="btn-secondary" style="padding: 10px 20px; border-radius: 10px; border: 1px solid #3a7fa8; color: #3a7fa8; background: white; cursor: pointer; font-weight: 600;">
                         Descargar Historial Completo (Endpoint Simulation)
                    </button>
                    <p style="font-size: 0.8rem; color: #747d8c;">Este botón genera el JSON acumulado de todos los pedidos.</p>
                </div>

                <div class="json-preview" style="text-align: left; background: #2f3542; color: #7bed9f; padding: 15px; border-radius: 10px; font-family: monospace; font-size: 0.8rem; max-width: 500px; margin: 20px auto; overflow-x: auto; white-space: pre-wrap;">
                    <p style="color: #a4b0be; margin-bottom: 10px;">// Último Pedido Generado:</p>
                    ${jsonPedido}
                </div>

                <button id="btnNuevoPedido" class="btn-primary">🍽️ Hacer otro pedido</button>
            </div>
        `;
        this.attachEvents();
    }

    attachEvents() {
        const btnNuevo = this.container.querySelector('#btnNuevoPedido');
        const btnHistory = this.container.querySelector('#btnDownloadHistory');

        if (btnNuevo) {
            btnNuevo.onclick = () => {
                this.state.vaciarCarrito();
                this.router.navigateTo('menu');
            };
        }

        if (btnHistory) {
            btnHistory.onclick = () => {
                const historial = this.firebase.obtenerHistorial();
                downloadJSON(historial, `historial_completo_guille.json`);
                showToast('Historial completo descargado.');
            };
        }
    }

    destroy() {}
}