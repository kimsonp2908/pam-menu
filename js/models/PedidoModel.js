class PedidoModel {
    constructor(data = {}) {
        this.id = data.id || null;
        this.cliente = data.cliente || null;
        this.items = data.items || [];
        this.total = data.total || 0;
        this.estado = data.estado || 'pendiente'; // pendiente, preparando, listo, entregado
        this.mesa = data.mesa || '';
        this.fecha = data.fecha || new Date();
        this.metodoPago = data.metodoPago || null;
    }

    calcularTotal() {
        this.total = this.items.reduce((sum, item) => sum + (item.precio * item.cantidad), 0);
        return this.total;
    }

    toJSON() {
        return {
            cliente: {
                nombre: this.cliente.nombre,
                contacto: this.cliente.contacto,
                mesa: this.mesa
            },
            items: this.items,
            total: this.total,
            metodoPago: this.metodoPago,
            estado: this.estado,
            fecha: this.fecha instanceof Date ? this.fecha.toISOString() : this.fecha
        };
    }

    toFirestore() {
        return {
            cliente: this.cliente,
            items: this.items,
            total: this.total,
            estado: this.estado,
            mesa: this.mesa,
            fecha: firebase.firestore.FieldValue.serverTimestamp(),
            metodoPago: this.metodoPago
        };
    }
}

// Elimina esta línea:
// export function crearPedidos(data) {
//     return new PedidoModel(data);
// }
