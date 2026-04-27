/**
 * MenuViewModel: Capa intermedia entre la vista (UI) y los datos (Firebase/State).
 * Su responsabilidad es manejar la lógica de negocio del menú.
 */
class MenuViewModel {
    constructor(stateManager, firebaseService) {
        this.state = stateManager; // Manejador del estado global
        this.firebase = firebaseService; // Servicio de datos (Firebase o Mock)
    }

    /**
     * Carga los platos desde el servicio y actualiza el estado global.
     * @returns {Promise<Array>} Lista de platos cargados.
     */
    async cargarPlatos() {
        try {
            // Intenta obtener datos reales de Firebase
            const platos = await this.firebase.obtenerPlatosActivos();
            this.state.setState({ platos });
            return platos;
        } catch (error) {
            console.error('Error cargando platos:', error);
            // Si falla (ej: offline), carga datos de respaldo (Mock)
            const mockPlatos = this.getMockPlatos();
            this.state.setState({ platos: mockPlatos });
            return mockPlatos;
        }
    }

    /**
     * Filtra los platos según la categoría seleccionada en el estado.
     */
    getPlatosFiltrados() {
        const { platos, categoriaActiva } = this.state.getState();
        if (categoriaActiva === 'todos' || !categoriaActiva) return platos;
        return platos.filter(p => p.categoria === categoriaActiva);
    }

    /**
     * Actualiza la categoría activa para disparar la reactividad en la vista.
     */
    cambiarCategoria(categoria) {
        this.state.setState({ categoriaActiva: categoria });
    }

    /**
     * Datos de respaldo en caso de errores de conexión.
     */
    getMockPlatos() {
        return [
            { id: 'p1', nombre: 'Arroz con Pollo', categoria: 'fondos', precio: 10, img: 'assets/img/ArrozconPollo.jpg' },
            { id: 'p2', nombre: 'Arroz Chaufa', categoria: 'fondos', precio: 10, img: 'assets/img/chaufa.jpg' },
            { id: 'p5', nombre: 'Sopa Seca y Carapulca', categoria: 'fondos', precio: 12, img: 'assets/img/sopasecaycarapulca.jpg' }
        ];
    }
}