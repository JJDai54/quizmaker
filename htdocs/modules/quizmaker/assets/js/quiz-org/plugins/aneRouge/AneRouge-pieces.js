const piecesConfig = Object.freeze({
    gouffre     : { emoji: '🕳', isFixed: true,  libelle: 'Gouffre (Fait disparaître la pièce)' } ,
    monstre     : { emoji: '👾', isFixed: true,  libelle: 'Monstre (Ampute les cases touchées)' } ,
    pierre      : { emoji: '🪨', isFixed: true,  libelle: 'Pierre / Rocher (Poussable et comble les gouffres)' } ,
    mur         : { emoji: '🔒', isFixed: true,  libelle: 'Mur (Fixe)' } ,
    cyclope     : { emoji: '👁', isFixed: true,  libelle: 'Cyclope (Comble les gouffres)' } ,
    bouton      : { emoji: '🔘', isFixed: true,  libelle: 'Bouton (Interrupteur ouvrant une porte)' } ,
    glace       : { emoji: '🧊', isFixed: true,  libelle: 'Glace / Sol glissant (Fait glisser les pièces)' } ,
    cle         : { emoji: '🔑', isFixed: true,  libelle: 'Clé / trouseau de clés (Ramasser toutes les clés)' } ,
    pieceMobile : { emoji: '😎', isFixed: false, libelle: 'Pièce mobile (Normale)' } ,
    
    //pieces fictives utilisées pour récupérer l'emoji
    keyHunter : { emoji: '🐖', isFixed: false, libelle: 'Chasseur de clés (Pièce mobile)' } ,
    
    /* a definir plus tard quand le jeu sera bien stabilisé
    aneRouge        : { emoji: '🐴', isFixed: true,  libelle: 'Ane Rouge' } ,
    soldat          : { emoji: '💂', isFixed: true,  libelle: 'Soldat' } ,
    tresor          : { emoji: '💰', isFixed: true,  libelle: 'Trésor' } ,.
    
    piege           : { emoji: '⚠', isFixed: true,  libelle: 'Piège' } ,
    teleporteur     : { emoji: '🌀', isFixed: true,  libelle: 'Téléporteur' } ,
    */
});



// --- Fonctions utilitaires partagées (Admin & Game) ---

function getPieceConfig(key) {
    return piecesConfig[key] || null;
}

function getEmoji(pType, keyHunter = false) {
    if (keyHunter) {
        return piecesConfig.keyHunter?.emoji || '🤑';
    } else {
        return piecesConfig[pType]?.emoji || '😎';
    }
}

function isPieceFixed(pType) {
    return piecesConfig[pType]?.isFixed ?? false;
}

function getLibelle(pType, keyHunter = false) {
    if (keyHunter) {
        return piecesConfig.keyHunter?.libelle || 'Pièce inconnue';
    } else {
        return piecesConfig[pType]?.libelle || 'Pièce inconnue';
    }
}
