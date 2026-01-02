// WhatsApp Business Integration for Safe Fire Solutions

// WhatsApp Business numero de telefone (replace with actual number)
const WHATSAPP_NUMBER = '5511965857287'; // Format: country code + area code + number (no spaces or special characters)

// Default messages for different contexts
const WHATSAPP_MESSAGES = {
    default: 'Olá! Gostaria de saber mais sobre os produtos e serviços da Safe Fire Solutions.',
    products: 'Olá! Tenho interesse nos produtos de combate a incêndio. Gostaria de receber um orçamento.',
    services: 'Olá! Gostaria de saber mais sobre os serviços de CLCB, AVCB e alpinismo industrial.',
    extintores: 'Olá! Tenho interesse em extintores de incêndio. Gostaria de receber um orçamento.',
    sinalizacao: 'Olá! Preciso de sinalização de emergência. Gostaria de receber um orçamento.',
    sprinklers: 'Olá! Tenho interesse em sistemas sprinkler. Gostaria de receber um orçamento.',
    clcb: 'Olá! Preciso do serviço de CLCB (Certificado de Licenciamento do Corpo de Bombeiros).',
    avcb: 'Olá! Preciso do serviço de AVCB (Auto de Vistoria do Corpo de Bombeiros).',
    alpinismo: 'Olá! Tenho interesse nos serviços de alpinismo industrial.',
    contact: 'Olá! Gostaria de entrar em contato para esclarecer algumas dúvidas.',
    quote: 'Olá! Gostaria de solicitar um orçamento personalizado para minha empresa.'
};

// Initialize WhatsApp functionality when DOM is loaded
document.addEventListener('DOMContentLoaded', function() {
    initializeWhatsAppButtons();
    addWhatsAppAnalytics();
});

function initializeWhatsAppButtons() {
    // Get all WhatsApp buttons
    const whatsappButtons = document.querySelectorAll('.whatsapp-btn');
    
    whatsappButtons.forEach(button => {
        button.addEventListener('click', function(e) {
            e.preventDefault();
            
            // Determine message type based on context
            const messageType = getMessageType(this);
            const message = WHATSAPP_MESSAGES[messageType] || WHATSAPP_MESSAGES.default;
            
            // Open WhatsApp with pre-filled message
            openWhatsApp(message);
            
            // Track the click for analytics
            trackWhatsAppClick(messageType);
        });
        
        // Add hover effect
        button.addEventListener('mouseenter', function() {
            this.style.transform = 'scale(1.05)';
        });
        
        button.addEventListener('mouseleave', function() {
            this.style.transform = 'scale(1)';
        });
    });
}

function getMessageType(button) {
    // Check for data attribute first
    if (button.dataset.whatsappType) {
        return button.dataset.whatsappType;
    }
    
    // Determine type based on page and context
    const currentPage = window.location.pathname;
    const buttonText = button.textContent.toLowerCase();
    const parentSection = button.closest('section');
    
    // Check current page
    if (currentPage.includes('produtos')) {
        if (buttonText.includes('extintor')) return 'extintores';
        if (buttonText.includes('sinalização') || buttonText.includes('sinalizacao')) return 'sinalizacao';
        if (buttonText.includes('sprinkler')) return 'sprinklers';
        return 'products';
    }
    
    if (currentPage.includes('servicos')) {
        if (buttonText.includes('clcb')) return 'clcb';
        if (buttonText.includes('avcb')) return 'avcb';
        if (buttonText.includes('alpinismo')) return 'alpinismo';
        return 'services';
    }
    
    if (currentPage.includes('contato')) {
        return 'contact';
    }
    
    // Check parent section
    if (parentSection) {
        const sectionClass = parentSection.className;
        if (sectionClass.includes('products')) return 'products';
        if (sectionClass.includes('services')) return 'services';
        if (sectionClass.includes('cta')) return 'quote';
    }
    
    // Check button text for specific keywords
    if (buttonText.includes('orçamento') || buttonText.includes('orcamento')) return 'quote';
    if (buttonText.includes('extintor')) return 'extintores';
    if (buttonText.includes('sinalização') || buttonText.includes('sinalizacao')) return 'sinalizacao';
    if (buttonText.includes('sprinkler')) return 'sprinklers';
    if (buttonText.includes('clcb')) return 'clcb';
    if (buttonText.includes('avcb')) return 'avcb';
    if (buttonText.includes('alpinismo')) return 'alpinismo';
    
    return 'default';
}

function openWhatsApp(message) {
    // Encode the message for URL
    const encodedMessage = encodeURIComponent(message);
    
    // Create WhatsApp URL
    const whatsappURL = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodedMessage}`;
    
    // Open in new window/tab
    window.open(whatsappURL, '_blank', 'noopener,noreferrer');
}

function trackWhatsAppClick(messageType) {
    // Track WhatsApp clicks for analytics
    if (typeof gtag !== 'undefined') {
        gtag('event', 'whatsapp_click', {
            'event_category': 'engagement',
            'event_label': messageType,
            'value': 1
        });
    }
    
    // Console log for debugging (remove in production)
    console.log(`WhatsApp clicked: ${messageType}`);
}

function addWhatsAppAnalytics() {
    // Track page views with WhatsApp integration
    if (typeof gtag !== 'undefined') {
        gtag('config', 'GA_MEASUREMENT_ID', {
            'custom_map': {'whatsapp_available': 'true'}
        });
    }
}

// Custom WhatsApp message function for forms
function sendWhatsAppMessage(formData) {
    let message = 'Olá! Gostaria de entrar em contato através do formulário do site:\n\n';
    
    if (formData.name) message += `Nome: ${formData.name}\n`;
    if (formData.email) message += `Email: ${formData.email}\n`;
    if (formData.phone) message += `Telefone: ${formData.phone}\n`;
    if (formData.company) message += `Empresa: ${formData.company}\n`;
    if (formData.service) message += `Serviço de interesse: ${formData.service}\n`;
    if (formData.message) message += `Mensagem: ${formData.message}\n`;
    
    openWhatsApp(message);
}

// Function to create floating WhatsApp button dynamically
function createFloatingWhatsAppButton() {
    // Check if button already exists
    if (document.querySelector('.whatsapp-float')) {
        return;
    }
    
    const floatingButton = document.createElement('div');
    floatingButton.className = 'whatsapp-float';
    floatingButton.innerHTML = `
        <a href="#" class="whatsapp-btn" data-tooltip="Fale conosco no WhatsApp">
            <i class="fab fa-whatsapp"></i>
        </a>
    `;
    
    document.body.appendChild(floatingButton);
    
    // Initialize the new button
    initializeWhatsAppButtons();
}

// Function to update WhatsApp number (for dynamic configuration)
function updateWhatsAppNumber(newNumber) {
    WHATSAPP_NUMBER = newNumber;
}

// Function to add custom message type
function addCustomMessageType(type, message) {
    WHATSAPP_MESSAGES[type] = message;
}

// Export functions for external use
window.SafeFireWhatsApp = {
    openWhatsApp,
    sendWhatsAppMessage,
    createFloatingWhatsAppButton,
    updateWhatsAppNumber,
    addCustomMessageType,
    getMessageType
};

// Auto-initialize floating button if not present
document.addEventListener('DOMContentLoaded', function() {
    setTimeout(() => {
        if (!document.querySelector('.whatsapp-float')) {
            createFloatingWhatsAppButton();
        }
    }, 1000);
});

// Add CSS for WhatsApp button animations
const whatsappStyles = document.createElement('style');
whatsappStyles.textContent = `
    .whatsapp-btn {
        transition: all 0.3s ease !important;
    }
    
    .whatsapp-btn:hover {
        transform: scale(1.05) !important;
        box-shadow: 0 6px 20px rgba(37, 211, 102, 0.4) !important;
    }
    
    .whatsapp-float .whatsapp-btn {
        animation: whatsapp-pulse 2s infinite;
    }
    
    @keyframes whatsapp-pulse {
        0% {
            box-shadow: 0 4px 20px rgba(37, 211, 102, 0.4);
        }
        50% {
            box-shadow: 0 4px 20px rgba(37, 211, 102, 0.8);
        }
        100% {
            box-shadow: 0 4px 20px rgba(37, 211, 102, 0.4);
        }
    }
    
    .whatsapp-btn i {
        transition: transform 0.3s ease;
    }
    
    .whatsapp-btn:hover i {
        transform: rotate(15deg);
    }
`;

document.head.appendChild(whatsappStyles);