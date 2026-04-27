class LocalStorageService {
    constructor(prefix = 'donGuille_') {
        this.prefix = prefix;
    }

    getKey(key) {
        return this.prefix + key;
    }

    set(key, value) {
        try {
            localStorage.setItem(this.getKey(key), JSON.stringify(value));
            return true;
        } catch (error) {
            console.error('Error saving to localStorage:', error);
            return false;
        }
    }

    get(key, defaultValue = null) {
        try {
            const item = localStorage.getItem(this.getKey(key));
            return item ? JSON.parse(item) : defaultValue;
        } catch (error) {
            console.error('Error reading from localStorage:', error);
            return defaultValue;
        }
    }

    remove(key) {
        localStorage.removeItem(this.getKey(key));
    }

    clear() {
        Object.keys(localStorage)
            .filter(key => key.startsWith(this.prefix))
            .forEach(key => localStorage.removeItem(key));
    }

    // Métodos específicos
    guardarCliente(cliente) {
        this.set('cliente', cliente);
    }

    obtenerCliente() {
        return this.get('cliente');
    }

    guardarCarrito(carrito) {
        this.set('carrito', carrito);
    }

    obtenerCarrito() {
        return this.get('carrito', []);
    }
}