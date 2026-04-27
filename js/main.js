// Responsibility: Entry point of the app. Initializes services (business logic), views (UI), router (navigation), and determines initial screen based on saved client state.
document.addEventListener('DOMContentLoaded', async () => {
    const appState = new StateManager();
    const firebaseService = new FirebaseService();
    const pedidoService = new PedidoService(firebaseService, appState);
    const router = new Router();

    const registroView = new RegistroView(appState, router);
    const menuView = new MenuView(appState, router, pedidoService);
    const pagoView = new PagoView(appState, router, pedidoService);
    const confirmacionView = new ConfirmacionView(appState, router, firebaseService);

    router.registerView('registro', registroView);
    router.registerView('menu', menuView);
    router.registerView('pago', pagoView);
    router.registerView('confirmacion', confirmacionView);

    // Siempre ir a registro primero para testing
    router.navigateTo('registro');
});