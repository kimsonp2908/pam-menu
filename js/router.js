class Router {
    constructor() {
        this.views = {};
    }

    registerView(name, view) {
        this.views[name] = view;
    }

    async navigateTo(name) {
        const view = this.views[name];
        if (!view) {
            console.error('Router: vista no registrada ->', name);
            return;
        }

        document.querySelectorAll('.screen').forEach((screen) => {
            screen.classList.remove('active');
        });

        if (view.container) {
            view.container.classList.add('active');
        }

        if (typeof view.init === 'function') {
            await view.init();
        }
    }
}