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
