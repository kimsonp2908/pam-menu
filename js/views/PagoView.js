class PagoView {
    constructor(appState, router, pedidoService) {
        this.appState = appState;
        this.router = router;
        this.pedidoService = pedidoService;
        this.container = document.getElementById('screenPago');
        this.metodoSeleccionado = null;
    }

    init() {
        this.render();
    }

    render() {
        if (!this.container) return;

        const total = this.appState.getTotalCarrito();

        this.container.innerHTML = `
            <div class="pago-container">
                <button class="btn-back" id="btnRegresarMenu" style="border:none; background:none; color:#3a7fa8; cursor:pointer; font-weight:600; margin-bottom:20px; display:flex; align-items:center; gap:5px;">
                    ← Regresar al Menú
                </button>
                <h2>Método de Pago</h2>
                <p>Total a pagar: <strong>S/ ${total}</strong></p>

                <div class="metodos-pago">
                    <div class="metodo-card" data-metodo="yape">
                        <div class="metodo-icon"></div>
                        <div class="metodo-info">
                            <h4>Yape / Plin</h4>
                            <p>Pago rápido con QR</p>
                        </div>
                    </div>
                    
                    <div class="metodo-card" data-metodo="tarjeta">
                        <div class="metodo-icon"></div>
                        <div class="metodo-info">
                            <h4>Tarjeta</h4>
                            <p>Crédito o Débito</p>
                        </div>
                    </div>

                    <div class="metodo-card" data-metodo="efectivo">
                        <div class="metodo-icon"></div>
                        <div class="metodo-info">
                            <h4>Efectivo</h4>
                            <p>Pago al recibir el pedido</p>
                        </div>
                    </div>
                </div>

                <div id="detalleMetodo" class="pago-detalle">
                    <p style="color: #747d8c;">Selecciona un método para continuar</p>
                </div>

                <button id="btnFinalizarPedido" class="btn-primary" disabled>Finalizar Pedido</button>
            </div>
        `;

        this.attachEvents();
    }

    attachEvents() {
        const btnRegresar = this.container.querySelector('#btnRegresarMenu');
        const metodoCards = this.container.querySelectorAll('.metodo-card');
        const btnFinalizar = this.container.querySelector('#btnFinalizarPedido');

        btnRegresar.onclick = () => this.router.navigateTo('menu');

        metodoCards.forEach(card => {
            card.onclick = () => {
                metodoCards.forEach(c => c.classList.remove('selected'));
                card.classList.add('selected');
                this.metodoSeleccionado = card.dataset.metodo;
                this.mostrarDetalleMetodo();
                btnFinalizar.disabled = false;
            };
        });

        btnFinalizar.onclick = () => this.finalizarPedido();
    }

    mostrarDetalleMetodo() {
        const detalleContainer = this.container.querySelector('#detalleMetodo');
        if (!detalleContainer) return;

        switch (this.metodoSeleccionado) {
            case 'yape':
                detalleContainer.innerHTML = `
                    <div class="qr-placeholder" style="width:200px; height:200px; background:none; border:none;">
                        <img src="assets/img/yape.jpg" 
                             alt="QR Yape" 
                             onerror="this.src='https://api.qrserver.com/v1/create-qr-code/?size=150x150&data=DonGuillePayment'"
                             style="width:100%; height:100%; border-radius:15px; box-shadow: 0 4px 12px rgba(0,0,0,0.1);">
                    </div>
                    <p style="margin-top:10px;"><strong>Escanea el QR y confirma tu pago</strong></p>
                    <button id="btnYaPague" class="btn-secondary" style="margin-top:10px; padding:8px 15px; border-radius:10px; border:1px solid #3a7fa8; color:#3a7fa8; background:white; cursor:pointer;">Ya pagué</button>
                `;
                const btnYaPague = detalleContainer.querySelector('#btnYaPague');
                btnYaPague.onclick = () => showToast('¡Gracias! Verificaremos tu pago.');
                break;
            case 'tarjeta':
                detalleContainer.innerHTML = `
                    <p>Se abrirá la pasarela de pago seguro</p>
                    <button class="btn-primary" style="max-width:200px; margin-top:10px;">Pagar con Tarjeta</button>
                `;
                break;
            case 'efectivo':
                detalleContainer.innerHTML = `
                    <p>✅ <strong>Pagarás al momento de recibir tu pedido</strong></p>
                    <p style="font-size:0.8rem; color:#747d8c;">Ten el monto exacto si es posible para agilizar la entrega.</p>
                `;
                break;
        }
    }

    async finalizarPedido() {
        try {
            const btnFinalizar = this.container.querySelector('#btnFinalizarPedido');
            btnFinalizar.disabled = true;
            btnFinalizar.textContent = 'Procesando...';

            const res = await this.pedidoService.enviarPedido(this.metodoSeleccionado);
            if (res.success) {
                // Obtenemos el pedido recién guardado del estado para descargarlo
                const pedidoData = this.appState.getState().pedidoActual;
                
                // Descargar el archivo JSON como "endpoint" simulado
                downloadJSON(pedidoData, `pedido_${Date.now()}.json`);
                
                showToast('¡Pedido enviado y JSON generado!');
                this.router.navigateTo('confirmacion');
            }
        } catch (error) {
            showToast('Error: ' + error.message);
            const btnFinalizar = this.container.querySelector('#btnFinalizarPedido');
            if (btnFinalizar) {
            btnFinalizar.disabled = false;
            btnFinalizar.textContent = 'Finalizar Pedido';
        }
    }
    }
}