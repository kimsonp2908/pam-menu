class ClienteModel {
    constructor(data = {}) {
        this.id = data.id || null;
        this.nombre = data.nombre || '';
        this.contacto = data.contacto || data.email || data.telefono || '';
        this.mesa = data.mesa || '';
        this.tipoContacto = data.tipoContacto || (this.contacto.includes('@') ? 'email' : 'telefono');
        this.fechaRegistro = data.fechaRegistro || new Date();
    }

    validar() {
        const errors = [];
        if (!this.nombre.trim()) errors.push('El nombre es requerido');
        if (!this.contacto.trim()) errors.push('El contacto (email o teléfono) es requerido');
        if (!this.mesa) errors.push('La mesa es requerida');
        return { isValid: errors.length === 0, errors };
    }

    toJSON() {
        return {
            nombre: this.nombre,
            contacto: this.contacto,
            mesa: this.mesa,
            tipoContacto: this.tipoContacto,
            fechaRegistro: this.fechaRegistro.toISOString()
        };
    }

    static fromJSON(json) {
        return new ClienteModel({
            ...json,
            fechaRegistro: json.fechaRegistro ? new Date(json.fechaRegistro) : new Date()
        });
    }
}