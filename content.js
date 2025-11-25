function createWelcomePopup() {
   
    if (document.getElementById('welcome-overlay')) {
        return;
    }

    const overlay = document.createElement('div');
    overlay.id = 'welcome-overlay';
    document.body.appendChild(overlay);

    const popup = document.createElement('div');
    popup.id = 'welcome-popup';

    const message = document.createElement('h2');
    message.textContent = 'Olá! Boas-vindas à nova aba.';

    const button = document.createElement('button');
    button.id = 'continue-button';
    button.textContent = 'Continuar';

    button.addEventListener('click', () => {
        closePopup();
    });

    popup.appendChild(message);
    popup.appendChild(button); 
    overlay.appendChild(popup);

    const arrow = document.createElement('div');
    arrow.id = 'arrow-pointer';
    document.body.appendChild(arrow);
}

function closePopup() {
    const overlay = document.getElementById('welcome-overlay');
    const arrow = document.getElementById('arrow-pointer');

    if (overlay) {
        overlay.remove();
    }
    if (arrow) {
        arrow.remove();
    }
}

createWelcomePopup();


chrome.runtime.onMessage.addListener((request) => {
    if (request.action === "closePopup") {
        closePopup();
    }
});