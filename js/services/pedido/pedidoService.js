class PedidoService {
    constructor(firebaseService, appState) {
        this.firebaseService = firebaseService;
        this.appState = appState;
    }

    async enviarPedido(metodoPago = 'efectivo') {
        const state = this.appState.getState();
        
        if (!state.cliente) {
            throw new Error('Debes registrar tus datos primero');
        }
        
        if (state.carrito.length === 0) {
            throw new Error('El carrito está vacío');
        }
        
        const pedido = new PedidoModel({
            cliente: new ClienteModel(state.cliente),
            items: state.carrito.map(item => ({
                idPlato: item.id,
                nombre: item.nombre,
                precio: item.precio,
                cantidad: item.cantidad,
                subtotal: item.precio * item.cantidad
            })),
            total: this.appState.getTotalCarrito(),
            mesa: state.cliente.mesa,
            metodoPago: metodoPago
        });
        
        try {
            const result = await this.firebaseService.guardarPedido(pedido.toFirestore());
            if (result.success) {
                this.appState.setState({ pedidoActual: { id: result.id, ...pedido.toJSON() } });
                this.appState.vaciarCarrito();
                return result;
            } else {
                throw new Error(result.error);
            }
        } catch (error) {
            console.error('Error al enviar pedido:', error);
            throw error;
        }
    }

    async cargarPlatos() {
        if (this.firebaseService && typeof this.firebaseService.obtenerPlatos === 'function') {
            return await this.firebaseService.obtenerPlatos();
        }

        return [
            { id: 1, nombre: 'Ensalada de la casa', categoria: 'Entrada', precio: 120 },
            { id: 2, nombre: 'Milanesa con papas', categoria: 'Principal', precio: 250 },
            { id: 3, nombre: 'Taco de pollo', categoria: 'Principal', precio: 180 },
            { id: 4, nombre: 'Brownie con helado', categoria: 'Postre', precio: 150 }
        ];
    }

    suscribirPedidos(mesa, callback) {
        return this.firebaseService.escucharEstadosPedido(mesa, (pedido) => {
            if (pedido.estado === 'listo' && !pedido.notificadoCliente) {
                callback(pedido);
                // Marcar como notificado (opcional)
                if (pedido.id) {
                    this.firebaseService.db.collection('pedidos').doc(pedido.id).update({ notificadoCliente: true });
                }
            }
        });
    }
}