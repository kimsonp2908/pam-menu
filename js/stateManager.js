// Observable pattern para reactividad
class StateManager {
    constructor() {
        this.state = { cliente: null, platos: [], carrito: [] };
        this.listeners = [];
        this.load();
    }

    load() {
        const saved = localStorage.getItem('appState');
        if (saved) {
            try {
                this.state = JSON.parse(saved);
            } catch (error) {
                console.warn('StateManager: error leyendo state', error);
            }
        }

        
    }

    save() {
        localStorage.setItem('appState', JSON.stringify(this.state));
    }

    getState() {
        return this.state;
    }

    setState(partialState) {
        this.state = { ...this.state, ...partialState };
        this.save();
        this.notify();
    }

    subscribe(listener) {
        this.listeners.push(listener);
        return () => {
            this.listeners = this.listeners.filter(l => l !== listener);
        };
    }

    notify() {
        this.listeners.forEach(listener => listener(this.state));
    }

    // Métodos de carrito
    agregarAlCarrito(plato) {
        const existing = this.state.carrito.find(item => item.id === plato.id);
        if (existing) {
            existing.cantidad += 1;
        } else {
            this.state.carrito.push({ ...plato, cantidad: 1 });
        }
        this.save();
        this.notify();
    }

    quitarDelCarrito(id) {
        const item = this.state.carrito.find(item => item.id === id);
        if (item) {
            item.cantidad -= 1;
            if (item.cantidad <= 0) {
                this.state.carrito = this.state.carrito.filter(item => item.id !== id);
            }
            this.save();
            this.notify();
        }
    }

    setPlatos(platos) {
        this.setState({ platos });
    }

    getItemsCount() {
        return this.state.carrito.reduce((acc, item) => acc + item.cantidad, 0);
    }

    getTotalCarrito() {
        return this.state.carrito.reduce((acc, item) => acc + (item.precio * item.cantidad), 0);
    }

    vaciarCarrito() {
        this.setState({ carrito: [] });
    }
}

const AppState = new StateManager();