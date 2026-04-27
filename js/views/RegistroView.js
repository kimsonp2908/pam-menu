class RegistroView {
    constructor(appState, router) {
        this.appState = appState;
        this.router = router;
        this.container = document.getElementById('screenRegistro');
    }

    init() {
        this.render();
    }

    render() {
        if (!this.container) {
            console.error('RegistroView: no se encontró #screenRegistro');
            return;
        }

        this.container.innerHTML = `
            <div class="registro-container">
                <div class="logo-container" style="margin-bottom: 20px;">
                    <img src="assets/img/Don-Guille-logo.png" alt="Logo Don Guille" 
                         onerror="this.src='assets/img/Don-Guille-logo.jpg'"
                         style="max-width: 150px; border-radius: 50%; box-shadow: 0 4px 15px rgba(0,0,0,0.1);">
                </div>
                <h1>Bienvenido a <span>Don Guille</span></h1>
                <p>Por favor, regístrate para ver el menú</p>
                <div id="registroError" class="error-message"></div>
                
                <div class="form-group">
                    <input id="nombre" type="text" placeholder="Nombre completo">
                </div>
                
                <div class="form-group">
                    <input id="contacto" type="text" placeholder="Correo o Teléfono">
                </div>
                
                <div class="form-group">
                    <select id="mesa">
                        <option value="" disabled selected>Selecciona tu mesa</option>
                        <option value="1">Mesa 1</option>
                        <option value="2">Mesa 2</option>
                        <option value="3">Mesa 3</option>
                        <option value="4">Mesa 4</option>
                        <option value="5">Mesa 5</option>
                        <option value="6">Mesa 6</option>
                        <option value="7">Mesa 7</option>
                        <option value="8">Mesa 8</option>
                        <option value="9">Mesa 9</option>
                        <option value="10">Mesa 10</option>
                    </select>
                </div>

                <button id="btnRegistrar" class="btn-primary">Explorar Menú</button>
            </div>
        `;

        const btn = this.container.querySelector('#btnRegistrar');
        if (btn) {
            btn.onclick = () => this.registrar();
        }
    }

    registrar() {
        const nombre = document.getElementById('nombre')?.value.trim();
        const contacto = document.getElementById('contacto')?.value.trim();
        const mesa = document.getElementById('mesa')?.value;
        const errorElement = document.getElementById('registroError');

        if (!nombre || !contacto || !mesa) {
            if (errorElement) {
                errorElement.textContent = 'Por favor completa todos los campos.';
            }
            return;
        }

        // Validación simple: correo o número
        const isEmail = contacto.includes('@');
        const isPhone = /^\+?\d{7,15}$/.test(contacto.replace(/\s/g, ''));

        if (!isEmail && !isPhone) {
            if (errorElement) {
                errorElement.textContent = 'Ingresa un correo o teléfono válido.';
            }
            return;
        }

        this.appState.setState({ 
            cliente: { 
                nombre, 
                contacto, 
                mesa,
                tipoContacto: isEmail ? 'email' : 'telefono'
            } 
        });
        this.router.navigateTo('menu');
    }
}