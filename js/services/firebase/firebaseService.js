
// Para activar Firebase:
// 1. Descomentar todo el código
// 2. Agregar las credenciales reales
// 3. Asegurarse de incluir Firebase SDK en index.html
// ============================================

/*
// Configuración de Firebase 
const FIREBASE_CONFIG = {
    apiKey: "miapipkeyppp",
    authDomain: "SistemAdm.firebaseapp.com",
    projectId: "SistemAdm-id",
    storageBucket: "tu-proyecto.appspot.com",
    messagingSenderId: "123456789",
    appId: "1:123456789:web:abcdef"
};

class FirebaseService {
    constructor() {
        this.db = null;
        this.isInitialized = false;
        this.init();
    }

    async init() {
        if (typeof firebase !== 'undefined' && !firebase.apps.length) {
            firebase.initializeApp(FIREBASE_CONFIG);
            this.db = firebase.firestore();
            this.isInitialized = true;
            console.log(' Firebase inicializado');
        } else {
            console.warn(' Firebase no disponible');
        }
    }

    async guardarPedido(pedidoData) {
        if (!this.isInitialized) {
            // Modo offline: guardar en localStorage
            const pedidos = JSON.parse(localStorage.getItem('pedidos_offline') || '[]');
            const nuevoPedido = { ...pedidoData, id: Date.now(), offline: true };
            pedidos.push(nuevoPedido);
            localStorage.setItem('pedidos_offline', JSON.stringify(pedidos));
            return { success: true, id: nuevoPedido.id, offline: true };
        }

        try {
            const docRef = await this.db.collection('pedidos').add(pedidoData);
            return { success: true, id: docRef.id };
        } catch (error) {
            console.error('Error:', error);
            return { success: false, error: error.message };
        }
    }

    async obtenerPlatos() {
        if (!this.isInitialized) {
            return this.getPlatosMock();
        }

        try {
            const snapshot = await this.db.collection('platos').where('activo', '==', true).get();
            return snapshot.docs.map(doc => ({ id: doc.id, ...doc.data() }));
        } catch (error) {
            return this.getPlatosMock();
        }
    }

    getPlatosMock() {
        return [
            { id: 'p1', nombre: 'Lomo Saltado', categoria: 'fondos', precio: 18, img: 'assets/img/LomoSaltado.jpg', disponible: true },
            { id: 'p2', nombre: 'Ceviche', categoria: 'entradas', precio: 22, img: 'assets/img/Ceviche.jpg', disponible: true },
            { id: 'p3', nombre: 'Ají de Gallina', categoria: 'fondos', precio: 16, img: 'assets/img/AjideGallina.jpg', disponible: true },
            { id: 'p4', nombre: 'Chicha Morada', categoria: 'bebidas', precio: 6, img: 'assets/img/ChichaMorada.jpg', disponible: true },
            { id: 'p5', nombre: 'Suspiro Limeño', categoria: 'postres', precio: 9, img: 'assets/img/SuspiroLimeño.jpg', disponible: true }
        ];
    }
}
*/

// Servicio mock mientras Firebase está desactivado
class FirebaseService {
    constructor() {
        console.log(' Modo demo - Firebase desactivado');
    }

    async guardarPedido(pedidoData) {
        // Guardar en localStorage como demo
        const pedidos = JSON.parse(localStorage.getItem('pedidos_demo') || '[]');
        const nuevoPedido = { ...pedidoData, id: Date.now(), fecha: new Date(), modoDemo: true };
        pedidos.push(nuevoPedido);
        localStorage.setItem('pedidos_demo', JSON.stringify(pedidos));
        console.log('💾 Pedido guardado en localStorage:', nuevoPedido);
        return { success: true, id: nuevoPedido.id };
    }

    async obtenerPlatos() {
        return [
            { id: 'p1', nombre: 'Arroz con Pollo', categoria: 'fondos', precio: 10, img: 'assets/img/ArrozconPollo.jpg', disponible: true },
            { id: 'p2', nombre: 'Arroz Chaufa', categoria: 'fondos', precio: 10, img: 'assets/img/chaufa.jpg', disponible: true },
            { id: 'p3', nombre: 'Picante de Carne', categoria: 'fondos', precio: 10, img: 'assets/img/picantedecarne.jpg', disponible: true },
            { id: 'p4', nombre: 'Pollo al Vino', categoria: 'fondos', precio: 10, img: 'assets/img/polloalvino.jpg', disponible: true },
            { id: 'p5', nombre: 'Sopa Seca y Carapulca', categoria: 'fondos', precio: 12, img: 'assets/img/sopasecaycarapulca.jpg', disponible: true },
            { id: 'p6', nombre: 'Sopa del Día', categoria: 'sopas', precio: 8, img: 'assets/img/sopasecaycarapulca.jpg', disponible: true }
        ];
    }

    escucharEstadosPedido(mesa, callback) {
        console.log(` Escuchando pedidos de mesa ${mesa} (modo demo)`);
        // Simular cambio de estado después de 15 segundos
        const timeout = setTimeout(() => {
            callback({ estado: 'listo', mesa, notificadoCliente: false });
            showToast('🍽️ ¡Tu pedido está listo!');
        }, 15000);
        
        return {
            unsubscribe: () => clearTimeout(timeout)
        };
    }
}