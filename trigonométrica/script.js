// Función para copiar código al portapapeles
function copyCode(codeId) {
    const codeElement = document.getElementById(codeId);
    const codeText = codeElement.innerText;
    
    // Usar la API del portapapeles
    navigator.clipboard.writeText(codeText)
        .then(() => {
            // Mostrar notificación de éxito
            showNotification('¡Código copiado al portapapeles!', 'success');
            
            // Cambiar temporalmente el texto del botón
            const button = event.currentTarget;
            const originalText = button.innerHTML;
            button.innerHTML = '<i class="fas fa-check"></i> ¡Copiado!';
            button.style.backgroundColor = '#27ae60';
            
            // Restaurar después de 2 segundos
            setTimeout(() => {
                button.innerHTML = originalText;
                button.style.backgroundColor = '';
            }, 2000);
        })
        .catch(err => {
            console.error('Error al copiar: ', err);
            showNotification('Error al copiar el código', 'error');
        });
}

// Función para mostrar notificaciones
function showNotification(message, type) {
    // Crear elemento de notificación
    const notification = document.createElement('div');
    notification.className = `notification ${type}`;
    notification.innerHTML = `
        <i class="fas fa-${type === 'success' ? 'check-circle' : 'exclamation-circle'}"></i>
        <span>${message}</span>
    `;
    
    // Estilos para la notificación
    notification.style.cssText = `
        position: fixed;
        top: 20px;
        right: 20px;
        padding: 15px 25px;
        border-radius: 8px;
        color: white;
        font-weight: 600;
        display: flex;
        align-items: center;
        gap: 10px;
        z-index: 1000;
        box-shadow: 0 4px 12px rgba(0,0,0,0.15);
        animation: slideIn 0.3s ease, fadeOut 0.3s ease 2.7s;
        animation-fill-mode: forwards;
    `;
    
    // Colores según el tipo
    if (type === 'success') {
        notification.style.backgroundColor = '#27ae60';
    } else {
        notification.style.backgroundColor = '#e74c3c';
    }
    
    // Agregar al documento
    document.body.appendChild(notification);
    
    // Eliminar después de 3 segundos
    setTimeout(() => {
        if (notification.parentNode) {
            notification.parentNode.removeChild(notification);
        }
    }, 3000);
}

// Navegación suave
document.querySelectorAll('.nav-item').forEach(link => {
    link.addEventListener('click', function(e) {
        e.preventDefault();
        
        // Remover clase active de todos los enlaces
        document.querySelectorAll('.nav-item').forEach(item => {
            item.classList.remove('active');
        });
        
        // Agregar clase active al enlace clickeado
        this.classList.add('active');
        
        // Obtener el destino del enlace
        const targetId = this.getAttribute('href');
        const targetElement = document.querySelector(targetId);
        
        // Desplazamiento suave al elemento
        if (targetElement) {
            window.scrollTo({
                top: targetElement.offsetTop - 100,
                behavior: 'smooth'
            });
        }
    });
});

// Resaltar la sección actual al hacer scroll
window.addEventListener('scroll', function() {
    const sections = document.querySelectorAll('.exercise-section');
    const navLinks = document.querySelectorAll('.nav-item');
    
    let currentSection = '';
    
    sections.forEach(section => {
        const sectionTop = section.offsetTop;
        const sectionHeight = section.clientHeight;
        
        if (window.scrollY >= (sectionTop - 150)) {
            currentSection = section.getAttribute('id');
        }
    });
    
    navLinks.forEach(link => {
        link.classList.remove('active');
        if (link.getAttribute('href') === `#${currentSection}`) {
            link.classList.add('active');
        }
    });
});

// Actualizar fecha actual en el footer
function updateCurrentDate() {
    const dateElement = document.getElementById('current-date');
    if (dateElement) {
        const now = new Date();
        const options = { 
            weekday: 'long', 
            year: 'numeric', 
            month: 'long', 
            day: 'numeric' 
        };
        dateElement.textContent = now.toLocaleDateString('es-ES', options);
    }
}

// Verificar si las imágenes existen y mostrar mensaje si no
function checkImages() {
    const images = document.querySelectorAll('.graph-image');
    
    images.forEach(img => {
        img.addEventListener('error', function() {
            this.src = 'data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iODAwIiBoZWlnaHQ9IjQwMCIgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIj4KICAgIDxyZWN0IHdpZHRoPSIxMDAlIiBoZWlnaHQ9IjEwMCUiIGZpbGw9IiNmMGYwZjAiLz4KICAgIDx0ZXh0IHg9IjUwJSIgeT0iNDUlIiBmb250LWZhbWlseT0iQXJpYWwiIGZvbnQtc2l6ZT0iMjAiIGZpbGw9IiM2NjYiIHRleHQtYW5jaG9yPSJtaWRkbGUiIGZvbnQtd2VpZ2h0PSJib2xkIj4KICAgICAgICBHcmFmaWNhIG5vIGVuY29udHJhZGEKICAgIDwvdGV4dD4KICAgIDx0ZXh0IHg9IjUwJSIgeT0iNTUlIiBmb250LWZhbWlseT0iQXJpYWwiIGZvbnQtc2l6ZT0iMTYiIGZpbGw9IiM2NjYiIHRleHQtYW5jaG9yPSJtaWRkbGUiPgogICAgICAgIEVqZWN1dGEgZWwgYyVDMyVCM2RpZ28gT2N0YXZlIHBhcmEgZ2VuZXJhciBlc3RhIGdyJUMzJUExZmljYQogICAgPC90ZXh0Pgo8L3N2Zz4=';
            const caption = this.nextElementSibling;
            if (caption && caption.classList.contains('graph-caption')) {
                caption.innerHTML = '<i class="fas fa-exclamation-triangle"></i> Imagen no encontrada. Ejecuta el código Octave para generar esta gráfica.';
                caption.style.color = '#e74c3c';
            }
        });
    });
}

// Agregar animación CSS para las notificaciones
function addNotificationStyles() {
    const style = document.createElement('style');
    style.textContent = `
        @keyframes slideIn {
            from {
                transform: translateX(100%);
                opacity: 0;
            }
            to {
                transform: translateX(0);
                opacity: 1;
            }
        }
        
        @keyframes fadeOut {
            from {
                transform: translateX(0);
                opacity: 1;
            }
            to {
                transform: translateX(100%);
                opacity: 0;
            }
        }
    `;
    document.head.appendChild(style);
}

// Inicializar cuando el DOM esté cargado
document.addEventListener('DOMContentLoaded', function() {
    // Actualizar fecha
    updateCurrentDate();
    
    // Verificar imágenes
    checkImages();
    
    // Agregar estilos para notificaciones
    addNotificationStyles();
    
    // Mostrar mensaje de bienvenida
    setTimeout(() => {
        showNotification('¡Bienvenido a la resolución de ejercicios!', 'success');
    }, 1000);
});

// Agregar efecto de carga suave a las imágenes
window.addEventListener('load', function() {
    const images = document.querySelectorAll('.graph-image');
    images.forEach(img => {
        img.style.opacity = '0';
        img.style.transition = 'opacity 0.5s ease';
        
        if (img.complete) {
            img.style.opacity = '1';
        } else {
            img.addEventListener('load', function() {
                this.style.opacity = '1';
            });
        }
    });
});