import { Gauge } from './Gauge.js';

export const MessageManager = {

    // Initialisation unique
    init(containerId) {
        this.containerId = containerId;
    },
    
    /**
     * Affiche un message dans une fenêtre flottante stylisée.
     * @param {string} message - Le texte à afficher (peut contenir des <br>).
     * @param {number} duration - Durée en secondes avant fermeture auto et clic (0 pour un bouton de fermeture manuel).
     * @param {string} btnId - ID du bouton à cliquer à la fin.
     * @param {Object} [options] - Options de style pour la fenêtre.
     */
    show(message, duration, btnId, options = {}, bolShowOutQuizmaker = false) {
        // 1. Déstructuration des options avec valeurs par défaut (dont maxHeight)
        const { 
            background = '#FDE9FF', 
            textColor = '#333333',      
            fontSize = '18px',
            boxShadow = '0 4px 8px rgba(0,0,0,0.3)', 
            opacity = '0.25',
            alignment = 'center',
            showGauge = false, 
            top = "30%",
            maxHeight = '500px' // Hauteur maximale du message avant l'apparition du scroll
        } = options;

        // Récupération de l'objet conteneur si this.containerId est défini
        let container = this.containerId ? document.getElementById(this.containerId) : null;
        const isWindow = !container;

        if (isWindow || bolShowOutQuizmaker) {
            container = document.body;
        } else {
            // S'assure que le conteneur a un positionnement pour accueillir l'overlay en absolute
            const computedPosition = window.getComputedStyle(container).position;
            if (computedPosition === 'static') {
                container.style.position = 'relative';
            }
        }
        
        // 2. Création du Masque (Overlay)
        const overlay = document.createElement('div');
        overlay.style.cssText = `
            position: ${isWindow ? 'fixed' : 'absolute'};
            top: ${top}; 
            left: 0; 
            width: 100%; 
            height: 100%;
            display: flex;
            justify-content: center;
            align-items: flex-start;
            padding-top: ${isWindow ? '30px' : '20px'};
            z-index: 99999;
        `;
        
        // 3. Style de la boîte de message
        const messageBox = document.createElement('div');
        messageBox.style.cssText = `
            background: ${background};
            color: ${textColor};
            font-size: ${fontSize};
            padding: 40px;
            border-radius: 20px;
            box-shadow: ${boxShadow};
            text-align: ${alignment};
            max-width: 80%;
            width: 500px;
            display: flex;
            flex-direction: column;
            gap: 20px;
        `;
        
        // On insère le message dans un conteneur dédié avec scrollbar conditionnelle
        const messageContent = document.createElement('div');
        messageContent.innerHTML = message;
        messageContent.style.cssText = `
            max-height: ${maxHeight};
            overflow-y: auto;
            overflow-x: hidden;
            padding-right: 5px; /* Évite que la scrollbar ne colle au texte */
            word-break: break-word;
        `;
        messageBox.appendChild(messageContent);

        // Déclaration de la variable pour stocker l'écouteur d'événement clavier
        let handleKeyDown = null;

        // Fonction utilitaire pour fermer, envoyer l'événement et déclencher le bouton
        const closeAndTrigger = (eventAction = 'closeDialog') => {
            // Nettoyage de l'écouteur d'événement clavier pour éviter les fuites de mémoire
            if (handleKeyDown) {
                document.removeEventListener('keydown', handleKeyDown);
            }

            if (container.contains(overlay)) {
                container.removeChild(overlay);
            }
            
            // Envoi de l'événement personnalisé avec le code d'action adapté
            this.sendEvent(eventAction, message);
            
            // Clic automatique sur le bouton donné
            const btn = document.getElementById(btnId);
            if (btn) {
                btn.click();
            } else {
                console.warn(`MessageManager : Bouton avec l'ID "${btnId}" introuvable.`);
            }
        };

        // 4. Gestion de la jauge (si duration > 0 et showGauge) ou du bouton de fermeture (si duration === 0)
        let gauge = null;
        if (duration === 0) {
            const closeButtonContainer = document.createElement('div');
            closeButtonContainer.style.cssText = `
                display: flex;
                justify-content: center;
                width: 100%;
                margin-top: 10px;
            `;

            const closeBtn = document.createElement('button');
            closeBtn.textContent = "Fermer";
            closeBtn.style.cssText = `
                background-color: #4CAF50;
                color: white;
                border: none;
                padding: 10px 20px;
                font-size: 16px;
                border-radius: 5px;
                cursor: pointer;
            `;
            // Événement déclenché par clic manuel sur le bouton
            closeBtn.addEventListener('click', () => closeAndTrigger('manualClose'));

            closeButtonContainer.appendChild(closeBtn);
            messageBox.appendChild(closeButtonContainer);

            // --- AJOUT DU RACCOURCI CLAVIER "ESC" ---
            handleKeyDown = (event) => {
                if (event.key === 'Escape' || event.key === 'Esc') {
                    event.preventDefault(); // Empêche un comportement par défaut si nécessaire
                    closeAndTrigger('manualClose');
                }
            };
            document.addEventListener('keydown', handleKeyDown);
            // ----------------------------------------

        } else if (showGauge) {
            const gaugeContainer = document.createElement('div');
            gaugeContainer.style.cssText = `
                display: flex;
                justify-content: center;
                width: 100%;
                margin-top: 10px;
            `;
            messageBox.appendChild(gaugeContainer);

            // On instancie la jauge
            gauge = new Gauge(gaugeContainer, 'horizontal', 0, 420, 10);
            gauge.setColor("green", "silver");
        }

        // 5. Assemblage (ajout au conteneur cible ou au body si null)
        overlay.appendChild(messageBox);
        container.appendChild(overlay);

        // 6. Lancement de la jauge ou programmation de la fermeture automatique
        if (duration > 0) {
            if (showGauge && gauge) {
                setTimeout(() => {
                    gauge.start(duration, { showMask: false });
                }, 50); // Petit délai de sécurité pour le rendu DOM
            }

            // 7. Logique de fermeture, événement de fin de jauge et clic automatique après le délai
            setTimeout(() => {
                closeAndTrigger('gaugeFinished'); // Événement spécifique quand la jauge/timer est fini
            }, duration * 1000);
        }
    },
    
    /**
     * Envoie un événement personnalisé lors de la fermeture.
     * @param {string} codeEvent - Le code de l'action.
     * @param {string} [msg] - Le message associé.
     */
    sendEvent(codeEvent, msg = '???') {
        const event = new CustomEvent('messageManagerEvents', { 
            detail: { action: codeEvent, msg: msg } 
        });
        document.body.dispatchEvent(event);
        
        //-----------------------------------------
        if (codeEvent === "manualClose" || codeEvent === "gaugeFinished") {
            const event = new CustomEvent('messageManagerEvents', { 
                detail: { action: 'closeDialog', msg: msg } 
            });
            document.body.dispatchEvent(event);
        }     
    }

};
