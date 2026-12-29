// Everything the site says, in both languages. Edit here, then run: node build.mjs

// frame, paper and table colours; `url` can differ per language; `hot` marks the highlighted card
export const projects = [
  {
    id: 'cpanelvault', url: 'https://cpanelvault.gxware.org/', frame: '#2d63b8', paper: '#cfe2fb', table: '#1f3f70', licence: 'MIT',
    en: { name: 'cPanelVault', type: 'Docker app', a: [['Full backup', 'Requests a complete cPanel backup on schedule.'], ['Resume', 'A dropped FTP download picks up where it stopped.']], beats: 'the backup you forgot to run', needs: 'a cPanel account with FTP' },
    it: { name: 'cPanelVault', type: 'App Docker', a: [['Backup completo', 'Lo chiede a cPanel agli orari che scegli.'], ['Ripresa', 'Un download FTP interrotto riparte da dov’era.']], beats: 'il backup che hai scordato di fare', needs: 'un account cPanel con FTP' },
  },
  {
    id: 'transmission', url: 'https://transmission-cleaner.gxware.org/', frame: '#b3222f', paper: '#fbd9d3', table: '#5c1f2b', licence: 'MIT',
    en: { name: 'Transmission Cleaner', type: 'Docker app', a: [['Sweep', 'Removes torrents, and their data, after the days you set.'], ['Dry run', 'Shows what would go, without touching it.']], beats: 'the disk full of finished torrents', needs: 'Transmission with RPC' },
    it: { name: 'Transmission Cleaner', type: 'App Docker', a: [['Pulizia', 'Rimuove i torrent, e i loro dati, dopo i giorni che decidi.'], ['Prova a vuoto', 'Mostra cosa sparirebbe, senza toccarlo.']], beats: 'il disco pieno di torrent finiti', needs: 'Transmission con RPC' },
  },
  {
    id: 'wordpress', url: 'https://wordpress.gxware.org/', frame: '#2450c8', paper: '#d5e0fd', table: '#22398a', licence: 'Open source', gallery: true,
    en: { name: 'WordPress plugins', type: 'Plugin gallery', a: [['Anchorline', 'Fixes menu items that link to a section of a page.'], ['Stray Draft Guard', 'Keeps unpublished drafts off your public pages.']], beats: 'the feature WordPress left out', needs: 'a WordPress site' },
    it: { name: 'Plugin WordPress', type: 'Galleria di plugin', a: [['Anchorline', 'Corregge le voci di menu che puntano a una sezione.'], ['Stray Draft Guard', 'Tiene le bozze fuori dalle pagine pubbliche.']], beats: 'la funzione che a WordPress manca', needs: 'un sito WordPress' },
  },
  {
    id: 'tikkamasala', url: 'https://tikkamasala.gxware.org/', frame: '#c65a12', paper: '#fde3c6', table: '#552048', licence: 'MIT',
    en: { name: 'Tikka Masala', type: 'Docker app', a: [['Snapshot', 'Saves your Cloudflare Tunnel configurations as JSON.'], ['Preview', 'Shows a restore as a diff before you apply it.']], beats: 'the tunnel config nobody saved', needs: 'a Cloudflare API token' },
    it: { name: 'Tikka Masala', type: 'App Docker', a: [['Istantanea', 'Salva in JSON le configurazioni dei Cloudflare Tunnel.'], ['Anteprima', 'Mostra il ripristino come diff, prima di applicarlo.']], beats: 'il tunnel che nessuno ha salvato', needs: 'un token API Cloudflare' },
  },
  {
    id: 'ar', url: { en: 'https://ar.gxware.org/en/', it: 'https://ar.gxware.org/' }, frame: '#a8492f', paper: '#fbe6d3', table: '#2c5a58', licence: 'AGPL', hot: true,
    en: { name: 'Andata e Ritorno', type: 'Web and Android app', a: [['Round trip', 'Tap a piece of clothing to move it from home to school.'], ['Family', 'Optional paid sharing, end-to-end encrypted.']], beats: 'the jumper left at nursery', needs: 'a phone or a browser' },
    it: { name: 'Andata e Ritorno', type: 'App web e Android', a: [['Viaggio', 'Tocca un capo per spostarlo da casa a scuola.'], ['Famiglia', 'Condivisione opzionale a pagamento, cifrata end-to-end.']], beats: 'la felpa rimasta all’asilo', needs: 'un telefono o un browser' },
  },
  {
    id: 'spamdigest', url: 'https://spamdigest.gxware.org/', frame: '#24457d', paper: '#d6e2f5', table: '#1d2c52', licence: 'MIT',
    en: { name: 'spam-digest', type: 'Docker app', a: [['Daily digest', 'Emails you what landed in your spam folders.'], ['Triage', 'Optional AI sorts it, reading only sender and subject.']], beats: 'the good email lost in spam', needs: 'an IMAP mailbox' },
    it: { name: 'spam-digest', type: 'App Docker', a: [['Riepilogo', 'Ogni giorno ti scrive cosa è finito nello spam.'], ['Smistamento', 'Una IA opzionale legge solo mittente e oggetto.']], beats: 'l’email buona persa nello spam', needs: 'una casella IMAP' },
  },
  {
    id: 'synovpnshield', url: 'https://synovpnshield.gxware.org/', frame: '#12704a', paper: '#d0f0df', table: '#194d39', licence: 'MIT',
    en: { name: 'Transmission VPN Shield', type: 'Synology package', a: [['One way out', 'Sends only Transmission through your VPN.'], ['Fail closed', 'If the tunnel drops, its traffic stops too.']], beats: 'the VPN that drops at night', needs: 'a Synology NAS and a VPN' },
    it: { name: 'Transmission VPN Shield', type: 'Pacchetto Synology', a: [['Una sola uscita', 'Fa passare dalla VPN solo Transmission.'], ['Chiusura', 'Se il tunnel cade, si ferma anche il suo traffico.']], beats: 'la VPN che cade di notte', needs: 'un NAS Synology e una VPN' },
  },
  {
    id: 'yourls', url: 'https://yourls.gxware.org/', frame: '#7d2bb0', paper: '#eed8fb', table: '#47206b', licence: 'Open source', gallery: true,
    en: { name: 'YOURLS plugins', type: 'Plugin gallery', a: [['Plugin Manager', 'Installs and updates plugins from the admin panel.'], ['URL Fallback', 'Sends unknown short links where you choose.']], beats: 'the bare YOURLS install', needs: 'your own YOURLS' },
    it: { name: 'Plugin YOURLS', type: 'Galleria di plugin', a: [['Plugin Manager', 'Installa e aggiorna i plugin dal pannello di controllo.'], ['URL Fallback', 'Manda i link corti sconosciuti dove vuoi tu.']], beats: 'lo YOURLS senza accessori', needs: 'un tuo YOURLS' },
  },
];

// cards still to come: shown last in the hand, without a site of their own
export const upcoming = [
  {
    id: 'soon', url: 'https://github.com/gioxx', frame: '#1a2040', paper: '#cdd5f2', table: '#2a3160',
    en: { name: 'Coming soon', type: 'Next project', a: [['Being written', 'This sleeve is waiting for its card.'], ['Release', 'When it is ready, not a minute earlier.']], beats: 'a problem I still have', needs: 'a little patience' },
    it: { name: 'In arrivo', type: 'Prossimo progetto', a: [['In lavorazione', 'Questa bustina aspetta la sua carta.'], ['Uscita', 'Quando è pronta, non un minuto prima.']], beats: 'un problema che ho ancora', needs: 'un po’ di pazienza' },
  },
];

export const text = {
  en: {
    path: '/', locale: 'en_US', other: 'it', otherName: 'Italiano', image: 'og-image.png',
    title: 'GxWare: software for servers, websites and everyday life',
    description: 'All the software Gioxx builds, in one pack of cards: backups, torrents, VPN, spam, plugins for WordPress and YOURLS, and an app for nursery clothes.',
    imageAlt: 'GxWare: a bearded person with shaved hair, glasses, headphones and a hoodie behind a fan of illustrated cards, one for each project',
    og: { headline: 'Open the pack,', accent: 'find a tool.', points: ['Eight projects, one card each', 'For servers, websites and everyday life', 'The code is on GitHub'] },
    blog: 'Blog', beats: 'Solves', needs: 'Needs',
    pack: 'SERIES 1 · 8 CARDS', say: 'Eight tools inside.<br>Open the pack!', prev: 'Previous card', next: 'Next card',
    // used by the page script
    ui: { deal: 'Open the pack', again: 'Put them back', go: 'Go to the site', goTo: 'Go to the site of #', flip: 'See it running', gallery: 'See the gallery', back: 'Back to the card', follow: 'Follow on GitHub' }, hot: 'New',
    about: 'About GxWare',
    aboutText: ['GxWare is where I keep the software I build: small tools for servers, websites and everyday life. Each card in the pack is one project, with its own site.', 'The code is on GitHub, and each project states its own licence.'],
    index: 'All the software', find: 'Find me',
    legal: ['GxWare is an independent project, not affiliated with, sponsored by or endorsed by any company named on this page. cPanel, Transmission, WordPress, YOURLS, Docker, Cloudflare, Synology and Android are mentioned only to say what the software works with.',
      'The consoles and figures on the shelf and the desk are fan drawings, made as a tribute: Xbox belongs to Microsoft, Assassin’s Creed to Ubisoft, Super Mario to Nintendo, Deadpool to Marvel. All product names, logos and trademarks belong to their owners.'],
    notices: 'Third-party notices',
  },
  it: {
    path: '/it/', locale: 'it_IT', other: 'en', otherName: 'English', image: 'og-image-it.png',
    title: 'GxWare: software per server, siti web e vita quotidiana',
    description: 'Tutto il software creato da Gioxx, in una bustina di carte: backup, torrent, VPN, spam, plugin per WordPress e YOURLS, e un’app per i vestiti dell’asilo.',
    imageAlt: 'GxWare: una persona con barba, capelli rasati, occhiali, cuffie e felpa dietro un ventaglio di carte illustrate, una per ogni progetto',
    og: { headline: 'Apri la bustina,', accent: 'trova lo strumento.', points: ['Otto progetti, una carta ciascuno', 'Per server, siti web e vita quotidiana', 'Il codice è su GitHub'] },
    blog: 'Blog', beats: 'Risolve', needs: 'Serve',
    pack: 'SERIE 1 · 8 CARTE', say: 'Otto strumenti.<br>Apri la bustina!', prev: 'Carta precedente', next: 'Carta successiva',
    ui: { deal: 'Apri la bustina', again: 'Rimettile via', go: 'Vai al sito', goTo: 'Vai al sito di #', flip: 'Vedila in azione', gallery: 'Vedi la galleria', back: 'Torna alla carta', follow: 'Seguimi su GitHub' }, hot: 'Nuova',
    about: 'Cos’è GxWare',
    aboutText: ['GxWare è dove tengo il software che creo: piccoli strumenti per server, siti web e vita quotidiana. Ogni carta della bustina è un progetto, con il suo sito.', 'Il codice è su GitHub e ogni progetto indica la propria licenza.'],
    index: 'Tutto il software', find: 'Dove trovarmi',
    legal: ['GxWare è un progetto indipendente, non affiliato, sponsorizzato o approvato dalle aziende citate in questa pagina. cPanel, Transmission, WordPress, YOURLS, Docker, Cloudflare, Synology e Android sono nominati solo per dire con cosa funziona il software.',
      'Le console e i personaggi sullo scaffale e sulla scrivania sono disegni da appassionato, fatti come omaggio: Xbox è di Microsoft, Assassin’s Creed di Ubisoft, Super Mario di Nintendo, Deadpool di Marvel. Tutti i nomi di prodotto, i loghi e i marchi appartengono ai rispettivi proprietari.'],
    notices: 'Note di terze parti',
  },
};
