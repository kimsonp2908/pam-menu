class PlatoComponent {
    constructor(plato, cantidad = 0) {
        this.plato = plato;
        this.cantidad = cantidad;
    }

    render() {
        const div = document.createElement('div');
        div.className = 'plato-card';
        div.dataset.id = this.plato.id;
        
        const imgSrc = this.plato.img || 'assets/img/chaufa.jpg';
        
        div.innerHTML = `
            <div class="plato-image-container">
                <img src="${imgSrc}" alt="${this.plato.nombre}" class="plato-img" onerror="this.src='https://via.placeholder.com/300x200?text=Comida'">
                ${this.cantidad > 0 ? `<div class="badge-cantidad">${this.cantidad}</div>` : ''}
            </div>
            <div class="plato-info">
                <div class="plato-header">
                    <h3>${this.plato.nombre}</h3>
                    <span class="plato-precio">S/ ${this.plato.precio}</span>
                </div>
                <p class="plato-categoria">${this.plato.categoria || ''}</p>
                <div class="plato-actions-modern">
                    <button class="btn-action btn-decrement" data-id="${this.plato.id}" ${this.cantidad === 0 ? 'style="display:none"' : ''}>
                        <span>−</span>
                    </button>
                    ${this.cantidad > 0 ? `<span class="cantidad-display">${this.cantidad}</span>` : ''}
                    <button class="btn-action btn-increment" data-id="${this.plato.id}">
                        <span>+</span>
                    </button>
                </div>
            </div>
        `;
        return div;
    }

    updateCantidad(nuevaCantidad) {
        this.cantidad = nuevaCantidad;
        // Re-renderizamos para reflejar cambios en badge y visibilidad de botones
        const card = document.querySelector(`.plato-card[data-id="${this.plato.id}"]`);
        if (card) {
            const parent = card.parentElement;
            if (parent) {
                const newCard = this.render();
                parent.replaceChild(newCard, card);
            }
        }
    }
}