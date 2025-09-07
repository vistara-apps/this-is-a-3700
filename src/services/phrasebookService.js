// Phrasebook service with essential travel phrases

const PHRASEBOOK_DATA = {
  greetings: {
    es: [
      { english: 'Hello', translation: 'Hola', pronunciation: 'OH-lah' },
      { english: 'Good morning', translation: 'Buenos días', pronunciation: 'BWAY-nos DEE-ahs' },
      { english: 'Good afternoon', translation: 'Buenas tardes', pronunciation: 'BWAY-nahs TAR-des' },
      { english: 'Good evening', translation: 'Buenas noches', pronunciation: 'BWAY-nahs NOH-ches' },
      { english: 'Goodbye', translation: 'Adiós', pronunciation: 'ah-DYOHS' },
      { english: 'See you later', translation: 'Hasta luego', pronunciation: 'AHS-tah LWAY-go' },
      { english: 'Nice to meet you', translation: 'Mucho gusto', pronunciation: 'MOO-cho GOOS-toh' },
      { english: 'How are you?', translation: '¿Cómo estás?', pronunciation: 'KOH-moh es-TAHS' },
    ],
    fr: [
      { english: 'Hello', translation: 'Bonjour', pronunciation: 'bon-ZHOOR' },
      { english: 'Good morning', translation: 'Bonjour', pronunciation: 'bon-ZHOOR' },
      { english: 'Good afternoon', translation: 'Bon après-midi', pronunciation: 'bon ah-preh-MEE-dee' },
      { english: 'Good evening', translation: 'Bonsoir', pronunciation: 'bon-SWAHR' },
      { english: 'Goodbye', translation: 'Au revoir', pronunciation: 'oh ruh-VWAHR' },
      { english: 'See you later', translation: 'À bientôt', pronunciation: 'ah bee-ahn-TOH' },
      { english: 'Nice to meet you', translation: 'Enchanté(e)', pronunciation: 'ahn-shahn-TAY' },
      { english: 'How are you?', translation: 'Comment allez-vous?', pronunciation: 'koh-mahn tah-lay VOO' },
    ],
    de: [
      { english: 'Hello', translation: 'Hallo', pronunciation: 'HAH-loh' },
      { english: 'Good morning', translation: 'Guten Morgen', pronunciation: 'GOO-ten MOR-gen' },
      { english: 'Good afternoon', translation: 'Guten Tag', pronunciation: 'GOO-ten TAHK' },
      { english: 'Good evening', translation: 'Guten Abend', pronunciation: 'GOO-ten AH-bent' },
      { english: 'Goodbye', translation: 'Auf Wiedersehen', pronunciation: 'owf VEE-der-zayn' },
      { english: 'See you later', translation: 'Bis später', pronunciation: 'bis SHPAY-ter' },
      { english: 'Nice to meet you', translation: 'Freut mich', pronunciation: 'froyt mikh' },
      { english: 'How are you?', translation: 'Wie geht es Ihnen?', pronunciation: 'vee gayt es EE-nen' },
    ]
  },
  food: {
    es: [
      { english: 'I would like...', translation: 'Me gustaría...', pronunciation: 'meh goos-tah-REE-ah' },
      { english: 'The menu, please', translation: 'La carta, por favor', pronunciation: 'lah KAR-tah por fah-VOR' },
      { english: 'Water', translation: 'Agua', pronunciation: 'AH-gwah' },
      { english: 'Beer', translation: 'Cerveza', pronunciation: 'ser-VEH-sah' },
      { english: 'Wine', translation: 'Vino', pronunciation: 'VEE-noh' },
      { english: 'Coffee', translation: 'Café', pronunciation: 'kah-FEH' },
      { english: 'The check, please', translation: 'La cuenta, por favor', pronunciation: 'lah KWEN-tah por fah-VOR' },
      { english: 'I am vegetarian', translation: 'Soy vegetariano/a', pronunciation: 'soy veh-heh-tah-ree-AH-noh' },
    ],
    fr: [
      { english: 'I would like...', translation: 'Je voudrais...', pronunciation: 'zhuh voo-DREH' },
      { english: 'The menu, please', translation: 'La carte, s\'il vous plaît', pronunciation: 'lah kart seel voo PLEH' },
      { english: 'Water', translation: 'Eau', pronunciation: 'oh' },
      { english: 'Beer', translation: 'Bière', pronunciation: 'bee-YEHR' },
      { english: 'Wine', translation: 'Vin', pronunciation: 'van' },
      { english: 'Coffee', translation: 'Café', pronunciation: 'kah-FEH' },
      { english: 'The check, please', translation: 'L\'addition, s\'il vous plaît', pronunciation: 'lah-dee-see-OHN seel voo PLEH' },
      { english: 'I am vegetarian', translation: 'Je suis végétarien(ne)', pronunciation: 'zhuh swee veh-zheh-tah-ree-AHN' },
    ],
    de: [
      { english: 'I would like...', translation: 'Ich hätte gern...', pronunciation: 'ikh HET-teh gehrn' },
      { english: 'The menu, please', translation: 'Die Speisekarte, bitte', pronunciation: 'dee SHPY-zeh-kar-teh BIT-teh' },
      { english: 'Water', translation: 'Wasser', pronunciation: 'VAH-ser' },
      { english: 'Beer', translation: 'Bier', pronunciation: 'beer' },
      { english: 'Wine', translation: 'Wein', pronunciation: 'vyn' },
      { english: 'Coffee', translation: 'Kaffee', pronunciation: 'KAH-feh' },
      { english: 'The check, please', translation: 'Die Rechnung, bitte', pronunciation: 'dee REKH-noong BIT-teh' },
      { english: 'I am vegetarian', translation: 'Ich bin Vegetarier/in', pronunciation: 'ikh bin veh-geh-TAH-ree-er' },
    ]
  },
  directions: {
    es: [
      { english: 'Where is...?', translation: '¿Dónde está...?', pronunciation: 'DOHN-deh es-TAH' },
      { english: 'How do I get to...?', translation: '¿Cómo llego a...?', pronunciation: 'KOH-moh YEH-go ah' },
      { english: 'Left', translation: 'Izquierda', pronunciation: 'ees-kee-YER-dah' },
      { english: 'Right', translation: 'Derecha', pronunciation: 'deh-REH-chah' },
      { english: 'Straight ahead', translation: 'Derecho', pronunciation: 'deh-REH-cho' },
      { english: 'Near', translation: 'Cerca', pronunciation: 'SER-kah' },
      { english: 'Far', translation: 'Lejos', pronunciation: 'LEH-hos' },
      { english: 'I am lost', translation: 'Estoy perdido/a', pronunciation: 'es-TOY per-DEE-doh' },
    ],
    fr: [
      { english: 'Where is...?', translation: 'Où est...?', pronunciation: 'oo eh' },
      { english: 'How do I get to...?', translation: 'Comment aller à...?', pronunciation: 'koh-mahn tah-LAY ah' },
      { english: 'Left', translation: 'Gauche', pronunciation: 'gohsh' },
      { english: 'Right', translation: 'Droite', pronunciation: 'drwaht' },
      { english: 'Straight ahead', translation: 'Tout droit', pronunciation: 'too drwah' },
      { english: 'Near', translation: 'Près', pronunciation: 'preh' },
      { english: 'Far', translation: 'Loin', pronunciation: 'lwan' },
      { english: 'I am lost', translation: 'Je suis perdu(e)', pronunciation: 'zhuh swee per-DUU' },
    ],
    de: [
      { english: 'Where is...?', translation: 'Wo ist...?', pronunciation: 'voh ist' },
      { english: 'How do I get to...?', translation: 'Wie komme ich zu...?', pronunciation: 'vee KOM-meh ikh tsoo' },
      { english: 'Left', translation: 'Links', pronunciation: 'links' },
      { english: 'Right', translation: 'Rechts', pronunciation: 'rekhts' },
      { english: 'Straight ahead', translation: 'Geradeaus', pronunciation: 'geh-rah-deh-OWS' },
      { english: 'Near', translation: 'Nah', pronunciation: 'nah' },
      { english: 'Far', translation: 'Weit', pronunciation: 'vyt' },
      { english: 'I am lost', translation: 'Ich habe mich verlaufen', pronunciation: 'ikh HAH-beh mikh fer-LOW-fen' },
    ]
  },
  shopping: {
    es: [
      { english: 'How much does this cost?', translation: '¿Cuánto cuesta esto?', pronunciation: 'KWAN-toh KWES-tah ES-toh' },
      { english: 'Do you accept credit cards?', translation: '¿Aceptan tarjetas de crédito?', pronunciation: 'ah-SEP-tahn tar-HEH-tahs deh KREH-dee-toh' },
      { english: 'Can I have a receipt?', translation: '¿Puedo tener un recibo?', pronunciation: 'PWEH-doh teh-NER oon reh-SEE-boh' },
      { english: 'I would like to buy...', translation: 'Me gustaría comprar...', pronunciation: 'meh goos-tah-REE-ah kom-PRAR' },
      { english: 'Size', translation: 'Talla', pronunciation: 'TAH-yah' },
      { english: 'Color', translation: 'Color', pronunciation: 'koh-LOR' },
      { english: 'Too expensive', translation: 'Muy caro', pronunciation: 'mwee KAH-roh' },
      { english: 'Discount', translation: 'Descuento', pronunciation: 'des-KWEN-toh' },
    ],
    fr: [
      { english: 'How much does this cost?', translation: 'Combien ça coûte?', pronunciation: 'kom-bee-AHN sah koot' },
      { english: 'Do you accept credit cards?', translation: 'Acceptez-vous les cartes de crédit?', pronunciation: 'ak-sep-TAY voo lay kart duh kreh-DEE' },
      { english: 'Can I have a receipt?', translation: 'Puis-je avoir un reçu?', pronunciation: 'pwee zhuh ah-VWAHR un ruh-SUU' },
      { english: 'I would like to buy...', translation: 'Je voudrais acheter...', pronunciation: 'zhuh voo-DREH ash-TAY' },
      { english: 'Size', translation: 'Taille', pronunciation: 'ty' },
      { english: 'Color', translation: 'Couleur', pronunciation: 'koo-LUR' },
      { english: 'Too expensive', translation: 'Trop cher', pronunciation: 'troh sher' },
      { english: 'Discount', translation: 'Remise', pronunciation: 'ruh-MEEZ' },
    ],
    de: [
      { english: 'How much does this cost?', translation: 'Was kostet das?', pronunciation: 'vahs KOS-tet dahs' },
      { english: 'Do you accept credit cards?', translation: 'Nehmen Sie Kreditkarten?', pronunciation: 'NEH-men zee kreh-DEET-kar-ten' },
      { english: 'Can I have a receipt?', translation: 'Kann ich eine Quittung haben?', pronunciation: 'kahn ikh I-neh KVIT-oong HAH-ben' },
      { english: 'I would like to buy...', translation: 'Ich möchte ... kaufen', pronunciation: 'ikh MERKH-teh KOW-fen' },
      { english: 'Size', translation: 'Größe', pronunciation: 'GRER-seh' },
      { english: 'Color', translation: 'Farbe', pronunciation: 'FAR-beh' },
      { english: 'Too expensive', translation: 'Zu teuer', pronunciation: 'tsoo TOY-er' },
      { english: 'Discount', translation: 'Rabatt', pronunciation: 'rah-BAHT' },
    ]
  },
  emergency: {
    es: [
      { english: 'Help!', translation: '¡Ayuda!', pronunciation: 'ah-YOO-dah' },
      { english: 'Call the police', translation: 'Llame a la policía', pronunciation: 'YAH-meh ah lah po-lee-SEE-ah' },
      { english: 'Call an ambulance', translation: 'Llame una ambulancia', pronunciation: 'YAH-meh OO-nah am-boo-LAHN-see-ah' },
      { english: 'I need a doctor', translation: 'Necesito un médico', pronunciation: 'neh-seh-SEE-toh oon MEH-dee-koh' },
      { english: 'I am sick', translation: 'Estoy enfermo/a', pronunciation: 'es-TOY en-FER-moh' },
      { english: 'I am hurt', translation: 'Estoy herido/a', pronunciation: 'es-TOY eh-REE-doh' },
      { english: 'Where is the hospital?', translation: '¿Dónde está el hospital?', pronunciation: 'DOHN-deh es-TAH el os-pee-TAHL' },
      { english: 'Emergency', translation: 'Emergencia', pronunciation: 'eh-mer-HEN-see-ah' },
    ],
    fr: [
      { english: 'Help!', translation: 'Au secours!', pronunciation: 'oh suh-KOOR' },
      { english: 'Call the police', translation: 'Appelez la police', pronunciation: 'ah-play lah po-LEES' },
      { english: 'Call an ambulance', translation: 'Appelez une ambulance', pronunciation: 'ah-play uun ahm-buu-LAHNSS' },
      { english: 'I need a doctor', translation: 'J\'ai besoin d\'un médecin', pronunciation: 'zhay buh-ZWAN dun mayd-SAN' },
      { english: 'I am sick', translation: 'Je suis malade', pronunciation: 'zhuh swee mah-LAHD' },
      { english: 'I am hurt', translation: 'Je suis blessé(e)', pronunciation: 'zhuh swee bleh-SAY' },
      { english: 'Where is the hospital?', translation: 'Où est l\'hôpital?', pronunciation: 'oo eh loh-pee-TAHL' },
      { english: 'Emergency', translation: 'Urgence', pronunciation: 'uur-ZHAHNSS' },
    ],
    de: [
      { english: 'Help!', translation: 'Hilfe!', pronunciation: 'HIL-feh' },
      { english: 'Call the police', translation: 'Rufen Sie die Polizei', pronunciation: 'ROO-fen zee dee po-li-TSY' },
      { english: 'Call an ambulance', translation: 'Rufen Sie einen Krankenwagen', pronunciation: 'ROO-fen zee I-nen KRAN-ken-vah-gen' },
      { english: 'I need a doctor', translation: 'Ich brauche einen Arzt', pronunciation: 'ikh BROW-kheh I-nen artst' },
      { english: 'I am sick', translation: 'Ich bin krank', pronunciation: 'ikh bin krahnk' },
      { english: 'I am hurt', translation: 'Ich bin verletzt', pronunciation: 'ikh bin fer-LETST' },
      { english: 'Where is the hospital?', translation: 'Wo ist das Krankenhaus?', pronunciation: 'voh ist dahs KRAN-ken-hows' },
      { english: 'Emergency', translation: 'Notfall', pronunciation: 'NOHT-fahl' },
    ]
  },
  hotel: {
    es: [
      { english: 'I have a reservation', translation: 'Tengo una reserva', pronunciation: 'TEN-go OO-nah reh-SER-vah' },
      { english: 'Check-in', translation: 'Registro de entrada', pronunciation: 'reh-HEES-troh deh en-TRAH-dah' },
      { english: 'Check-out', translation: 'Registro de salida', pronunciation: 'reh-HEES-troh deh sah-LEE-dah' },
      { english: 'Room number', translation: 'Número de habitación', pronunciation: 'NOO-meh-roh deh ah-bee-tah-see-OHN' },
      { english: 'Key card', translation: 'Tarjeta llave', pronunciation: 'tar-HEH-tah YAH-veh' },
      { english: 'Wi-Fi password', translation: 'Contraseña de Wi-Fi', pronunciation: 'kon-trah-SEH-nyah deh' },
      { english: 'Breakfast', translation: 'Desayuno', pronunciation: 'deh-sah-YOO-noh' },
      { english: 'Luggage', translation: 'Equipaje', pronunciation: 'eh-kee-PAH-heh' },
    ],
    fr: [
      { english: 'I have a reservation', translation: 'J\'ai une réservation', pronunciation: 'zhay uun ray-zer-vah-see-OHN' },
      { english: 'Check-in', translation: 'Enregistrement', pronunciation: 'ahn-ruh-zhees-truh-MAHN' },
      { english: 'Check-out', translation: 'Départ', pronunciation: 'day-PAR' },
      { english: 'Room number', translation: 'Numéro de chambre', pronunciation: 'nuu-may-ROH duh shahm-bruh' },
      { english: 'Key card', translation: 'Carte-clé', pronunciation: 'kart-KLAY' },
      { english: 'Wi-Fi password', translation: 'Mot de passe Wi-Fi', pronunciation: 'moh duh pahs' },
      { english: 'Breakfast', translation: 'Petit-déjeuner', pronunciation: 'puh-tee day-zhuh-NAY' },
      { english: 'Luggage', translation: 'Bagages', pronunciation: 'bah-GAZH' },
    ],
    de: [
      { english: 'I have a reservation', translation: 'Ich habe eine Reservierung', pronunciation: 'ikh HAH-beh I-neh reh-zer-VEE-roong' },
      { english: 'Check-in', translation: 'Anmeldung', pronunciation: 'AHN-mel-doong' },
      { english: 'Check-out', translation: 'Abreise', pronunciation: 'AHP-ry-zeh' },
      { english: 'Room number', translation: 'Zimmernummer', pronunciation: 'TSIM-mer-noom-mer' },
      { english: 'Key card', translation: 'Schlüsselkarte', pronunciation: 'SHLUES-sel-kar-teh' },
      { english: 'Wi-Fi password', translation: 'WLAN-Passwort', pronunciation: 'VAY-lahn PAHS-vort' },
      { english: 'Breakfast', translation: 'Frühstück', pronunciation: 'FRUEH-shtuek' },
      { english: 'Luggage', translation: 'Gepäck', pronunciation: 'geh-PAEK' },
    ]
  }
};

export const getPhrasebookData = (category, language) => {
  const categoryData = PHRASEBOOK_DATA[category];
  if (!categoryData || !categoryData[language]) {
    return [];
  }
  return categoryData[language];
};

export const getAllCategories = () => {
  return Object.keys(PHRASEBOOK_DATA);
};

export const searchPhrases = (query, language) => {
  const allPhrases = [];
  
  Object.values(PHRASEBOOK_DATA).forEach(category => {
    if (category[language]) {
      allPhrases.push(...category[language]);
    }
  });

  return allPhrases.filter(phrase => 
    phrase.english.toLowerCase().includes(query.toLowerCase()) ||
    phrase.translation.toLowerCase().includes(query.toLowerCase())
  );
};