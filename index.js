/**
 * Akshay Mishra Portfolio Website
 * Core Logic & Interactive Horizontal Elements
 */

document.addEventListener('DOMContentLoaded', () => {
  // --- STATE MANAGEMENT ---
  const state = {
    lang: localStorage.getItem('lang') || 'en',
    audio: {
      isPlaying: false,
      currentTrackIndex: 0,
      currentTime: 0,
      duration: 260,
      volume: 0.8,
      synthInterval: null,
      timeTicker: null,
      audioCtx: null,
      tracks: [
        {
          title_en: "Malang (Live)",
          title_hi: "मलंग (लाइव)",
          album_en: "Malang Fest 2026",
          album_hi: "मलंग फेस्ट २०२६",
          duration: "04:20",
          durationSec: 260,
          lyrics_en: [
            { time: 0, text: "[Concert Crowd Roaring - High Energy Guitar Riff]" },
            { time: 10, text: "Malang Malang main Malang Malang..." },
            { time: 22, text: "Dil mera bole Malang Malang..." },
            { time: 35, text: "Tere ishq mein yara Malang Malang..." },
            { time: 48, text: "Beparwah hokar udta phiru..." },
            { time: 60, text: "[Chorus]" },
            { time: 65, text: "Main Malang Malang, tere ishq mein Malang..." },
            { time: 78, text: "Har raasta hai ab tere sang..." },
            { time: 92, text: "[Guitar Solo - Electric Heavy Distortion]" },
            { time: 115, text: "Subah se shab tak hai tera suroor..." },
            { time: 128, text: "Ab toh mita de dil ki door..." },
            { time: 140, text: "Duniya bhula ke naachu yahan..." },
            { time: 152, text: "Tere bina suna hai jahaan..." },
            { time: 165, text: "[Chorus]" },
            { time: 170, text: "Main Malang Malang, tere ishq mein Malang..." },
            { time: 183, text: "Har raasta hai ab tere sang..." },
            { time: 200, text: "[Crowd Singing Along - Outro]" }
          ],
          lyrics_hi: [
            { time: 0, text: "[कंसर्ट भीड़ का शोर - हाई एनर्जी गिटार रिफ]" },
            { time: 10, text: "मलंग मलंग मैं मलंग मलंग..." },
            { time: 22, text: "दिल मेरा बोले मलंग मलंग..." },
            { time: 35, text: "तेरे इश्क़ में यारा मलंग मलंग..." },
            { time: 48, text: "बेपरवाह होकर उड़ता फिरूँ..." },
            { time: 60, text: "[कोरस]" },
            { time: 65, text: "मैं मलंग मलंग, तेरे इश्क़ में मलंग..." },
            { time: 78, text: "हर रास्ता है अब तेरे संग..." },
            { time: 92, text: "[गिटार सोलो - इलेक्ट्रिक हैवी डिस्टॉर्शन]" },
            { time: 115, text: "सुबह से शब तक है तेरा सुरूर..." },
            { time: 128, text: "अब तो मिटा दे दिल की दूरी..." },
            { time: 140, text: "दुनिया भुला के नाचूँ यहाँ..." },
            { time: 152, text: "तेरे बिना सूना है जहाँ..." },
            { time: 165, text: "[कोरस]" },
            { time: 170, text: "मैं मलंग मलंग, तेरे इश्क़ में मलंग..." },
            { time: 183, text: "हर रास्ता है अब तेरे संग..." },
            { time: 200, text: "[भीड़ साथ गा रही है - आउट्रो]" }
          ]
        },
        {
          title_en: "Aradhya (Theme)",
          title_hi: "आराध्य (थीम)",
          album_en: "The Band Aradhya",
          album_hi: "द बैंड आराध्य",
          duration: "03:52",
          durationSec: 232,
          lyrics_en: [
            { time: 0, text: "[Flute & Tabla Intro - Traditional Fusion]" },
            { time: 15, text: "Tu hi hai meri aradhya, tu hi meri saadhna..." },
            { time: 28, text: "Tere charno mein meri pehli prarthna..." },
            { time: 42, text: "Suron ki nadiya mein behta chala main..." },
            { time: 55, text: "Tere hi geeton ko gaata chala main..." },
            { time: 68, text: "[Chorus]" },
            { time: 73, text: "Aradhya! Meri rooh ka sahara..." },
            { time: 88, text: "Tu hi hai roshni, tu hi hai sitara..." },
            { time: 105, text: "[Flute Solo - Soulful Raga Bhairavi Fusion]" },
            { time: 125, text: "Kore se kagaz pe likhi teri daastan..." },
            { time: 138, text: "Tune banaya hai mera aasmaan..." },
            { time: 152, text: "Tere bin adhura hai mera sangeet..." },
            { time: 165, text: "Tu hi hai sargam, tu hi hai preet..." },
            { time: 178, text: "[Chorus]" },
            { time: 183, text: "Aradhya! Meri rooh ka sahara..." },
            { time: 198, text: "Tu hi hai roshni, tu hi hai sitara..." },
            { time: 220, text: "[Calm Keyboard Outro]" }
          ],
          lyrics_hi: [
            { time: 0, text: "[बांसुरी और तबला परिचय - पारंपरिक फ्यूजन]" },
            { time: 15, text: "तू ही है मेरी आराध्य, तू ही मेरी साधना..." },
            { time: 28, text: "तेरे चरणों में मेरी पहली प्रार्थना..." },
            { time: 42, text: "सुरों की नदिया में बहता चला मैं..." },
            { time: 55, text: "तेरे ही गीतों को गाता चला मैं..." },
            { time: 68, text: "[कोरस]" },
            { time: 73, text: "आराध्य! मेरी रूह का सहारा..." },
            { time: 88, text: "तू ही है रोशनी, तू ही है सितारा..." },
            { time: 105, text: "[बांसुरी सोलो - भावपूर्ण राग भैरवी फ्यूजन]" },
            { time: 125, text: "कोरे से कागज़ पे लिखी तेरी दास्तान..." },
            { time: 138, text: "तूने बनाया है मेरा आसमान..." },
            { time: 152, text: "तेरे बिन अधूरा है मेरा संगीत..." },
            { time: 165, text: "तू ही है सरगम, तू ही है प्रीत..." },
            { time: 178, text: "[कोरस]" },
            { time: 183, text: "आराध्य! मेरी रूह का सहारा..." },
            { time: 198, text: "तू ही है रोशनी, तू ही है सितारा..." },
            { time: 220, text: "[शांत कीबोर्ड आउट्रो]" }
          ]
        },
        {
          title_en: "Ruhaniyat (Unplugged)",
          title_hi: "रूहानियत (अनप्लग्ड)",
          album_en: "Early College Sessions",
          album_hi: "कॉलेज के दिनों के सत्र",
          duration: "03:18",
          durationSec: 198,
          lyrics_en: [
            { time: 0, text: "[Acoustic Guitar & Flute Intro]" },
            { time: 12, text: "Raat andheri hai, par dil mein umeed hai..." },
            { time: 25, text: "Ruhaniyat ki mehfil mein khoya naseeb hai..." },
            { time: 38, text: "Dheere se aakar koi kaanon mein bole..." },
            { time: 50, text: "Apne paron ko tu ab to khole..." },
            { time: 62, text: "[Chorus]" },
            { time: 67, text: "Yeh ruhaniyat, tera mera rishta..." },
            { time: 80, text: "Jaise aasmaan se utra koi farishta..." },
            { time: 95, text: "[Flute Bridge - Soothing Soundscape]" },
            { time: 115, text: "Kaali ghataon se ladna sikha hai..." },
            { time: 127, text: "Mohabbat bankar humne jalna sikha hai..." },
            { time: 140, text: "Subah ki kiran ab door nahi hai..." },
            { time: 152, text: "Khwabon ka tootna manzoor nahi hai..." },
            { time: 165, text: "[Chorus]" },
            { time: 170, text: "Yeh ruhaniyat, tera mera rishta..." },
            { time: 182, text: "Jaise aasmaan se utra koi farishta..." }
          ],
          lyrics_hi: [
            { time: 0, text: "[ध्वनिक गिटार और बांसुरी परिचय]" },
            { time: 12, text: "रात अंधेरी है, पर दिल में उम्मीद है..." },
            { time: 25, text: "रूहानियत की महफिल में खोया नसीब है..." },
            { time: 38, text: "धीरे से आकर कोई कानों में बोले..." },
            { time: 50, text: "अपने परों को तू अब तो खोले..." },
            { time: 62, text: "[कोरस]" },
            { time: 67, text: "यह रूहानियत, तेरा मेरा रिश्ता..." },
            { time: 80, text: "जैसे आसमान से उतरा कोई फरिश्ता..." },
            { time: 95, text: "[बांसुरी ब्रिज - सुखदायक ध्वनि]" },
            { time: 115, text: "काली घटाओं से लड़ना सीखा है..." },
            { time: 127, text: "मोहब्बत बनकर हमने जलना सीखा है..." },
            { time: 140, text: "सुबह की किरण अब दूर नहीं है..." },
            { time: 152, text: "ख्वाबों का टूटना मंजूर नहीं है..." },
            { time: 165, text: "[कोरस]" },
            { time: 170, text: "यह रूहानियत, तेरा मेरा रिश्ता..." },
            { time: 182, text: "जैसे आसमान से उतरा कोई फरिश्ता..." }
          ]
        },
        {
          title_en: "Safar (The Journey)",
          title_hi: "सफर (द जर्नी)",
          album_en: "Safar EP",
          album_hi: "सफर ईपी",
          duration: "04:12",
          durationSec: 252,
          lyrics_en: [
            { time: 0, text: "[Melodic Piano Intro]" },
            { time: 15, text: "Kore se panno pe likhi ek kahani..." },
            { time: 28, text: "Safar ki shuruat hai, baatein puraani..." },
            { time: 42, text: "Hum chal pade hain akeli sadak pe..." },
            { time: 55, text: "Sitaron ki roshni chamke falak pe..." },
            { time: 68, text: "[Chorus]" },
            { time: 73, text: "Safar hi meri manzil, safar hi sahara..." },
            { time: 88, text: "Is behte darya ka main hoon kinara..." },
            { time: 105, text: "[Guitar Arpeggio Solo]" },
            { time: 125, text: "Hawaon ka rukh bhi badalne laga hai..." },
            { time: 138, text: "Mera yeh dil ab sambhalne laga hai..." },
            { time: 152, text: "Kadam thak na jayein, rukenge nahi hum..." },
            { time: 165, text: "Har mushkil ko haskar sahenge abhi hum..." },
            { time: 178, text: "[Chorus]" },
            { time: 183, text: "Safar hi meri manzil, safar hi sahara..." },
            { time: 198, text: "Is behte darya ka main hoon kinara..." },
            { time: 220, text: "[Violin & Piano Outro]" }
          ],
          lyrics_hi: [
            { time: 0, text: "[मधुर पियानो परिचय]" },
            { time: 15, text: "कोरे से पन्नों पे लिखी एक कहानी..." },
            { time: 28, text: "सफर की शुरुआत है, बातें पुरानी..." },
            { time: 42, text: "हम चल पड़े हैं अकेली सड़क पे..." },
            { time: 55, text: "सितारों की रोशनी चमके फलक पे..." },
            { time: 68, text: "[कोरस]" },
            { time: 73, text: "सफर ही मेरी मंज़िल, सफर ही सहारा..." },
            { time: 88, text: "इस बहते दरिया का मैं हूँ किनारा..." },
            { time: 105, text: "[गिटार आर्पेगियो सोलो]" },
            { time: 125, text: "हवाओं का रुख भी बदलने लगा है..." },
            { time: 138, text: "मेरा यह दिल अब संभलने लगा है..." },
            { time: 152, text: "कदम थक न जाएँ, रुकेंगे नहीं हम..." },
            { time: 165, text: "हर मुश्किल को हँसकर सहेंगे अभी हम..." },
            { time: 178, text: "[कोरस]" },
            { time: 183, text: "सफर ही मेरी मंज़िल, सफर ही सहारा..." },
            { time: 198, text: "इस बहते दरिया का मैं हूँ किनारा..." },
            { time: 220, text: "[वायलिन और पियानो आउट्रो]" }
          ]
        }
      ]
    },
    store: {
      products: [
        {
          id: 1,
          name_en: "Aradhya Limited Edition Vinyl",
          name_hi: "आराध्य लिमिटेड एडिशन विनाइल",
          category_en: "Music & Vinyl",
          category_hi: "संगीत और विनाइल",
          price: 1999,
          image: "assets/merch_vinyl.png",
          description_en: "180g heavy-weight black wax vinyl containing all tracks from The Band Aradhya. Features silver foil-printed sleeve art and lyric sheets.",
          description_hi: "द बैंड आराध्य के सभी गानों से युक्त १८० ग्राम वजनदार ब्लैक वैक्स विनाइल प्लेट। इसमें सिल्वर फॉयल-प्रिंटेड आस्तीन कला और गीत पत्रक शामिल हैं।"
        },
        {
          id: 2,
          name_en: "Signature Malang Fest Hoodie",
          name_hi: "सिग्नेचर मलंग फेस्ट हुडी",
          category_en: "Apparel",
          category_hi: "कपड़े",
          price: 2499,
          image: "assets/merch_hoodie.png",
          description_en: "Premium black cotton blend hoodie. Features 'The Band Aradhya Malang Live' printed in elegant gold and red script. Super soft inner lining, double-lined hood, and customized drawstrings.",
          description_hi: "प्रीमियम काले कपास मिश्रण हुडी। सुरुचिपूर्ण सोने और लाल लिपि में मुद्रित 'द बैंड आराध्य मलंग लाइव' की विशेषता।"
        },
        {
          id: 3,
          name_en: "Aradhya Guitar Picks (Set of 5)",
          name_hi: "आराध्य गिटार पिक्स (५ का सेट)",
          category_en: "Accessories",
          category_hi: "सामान",
          price: 499,
          image: "assets/album_cover.png",
          description_en: "Premium celluloid guitar picks. Features gold foil embossing of the Aradhya monogram. Set includes various thicknesses suitable for electric and acoustic playing.",
          description_hi: "प्रीमियम सेल्युलाइड गिटार पिक्स। आराध्य मोनोग्राम के सोने की पन्नी एम्बॉसिंग की विशेषता।"
        },
        {
          id: 4,
          name_en: "Malang Fest Live Concert Poster",
          name_hi: "मलंग फेस्ट लाइव कंसर्ट पोस्टर",
          category_en: "Art & Posters",
          category_hi: "कला और पोस्टर",
          price: 799,
          image: "assets/hero_stage.png",
          description_en: "A3 size matte-finish poster featuring the official Malang Fest 2026 concert design with Akshay Mishra and The Band Aradhya on stage.",
          description_hi: "A3 आकार का मैट-फिनिश पोस्टर जिसमें मंच पर अक्षय मिश्रा और द बैंड आराध्य के साथ आधिकारिक मलंग फेस्ट 2026 कॉन्सर्ट डिजाइन है।"
        }
      ],
      cart: []
    },
    tour: {
      selectedShow: null,
      selectedSeats: [],
      ticketTier: 'general',
      prices: {
        vip: 1499,
        general: 599
      }
    }
  };

  // Set Language initial body class
  document.body.className = `lang-${state.lang}`;

  // --- SELECTORS ---
  const el = {
    // Navigation
    navLinks: document.querySelectorAll('.nav-links a'),
    // Audio Player
    btnPlayPause: document.querySelector('.btn-play-pause'),
    btnPrev: document.querySelector('.btn-prev'),
    btnNext: document.querySelector('.btn-next'),
    progressFill: document.querySelector('.progress-bar-fill'),
    progressWrapper: document.querySelector('.progress-bar-wrapper'),
    timeCurrent: document.querySelector('.time-current'),
    timeDuration: document.querySelector('.time-duration'),
    playerTitle: document.querySelector('.player-track-meta h3'),
    playerAlbum: document.querySelector('.player-track-meta p'),
    playerCover: document.querySelector('.player-cover'),
    volumeSlider: document.querySelector('.volume-slider'),
    visualizerBars: document.querySelectorAll('.vis-bar'),
    trackList: document.querySelector('.track-list'),
    lyricsContent: document.querySelector('.lyrics-content'),
    // Store
    storeGrid: document.querySelector('.store-grid'),
    cartBtn: document.querySelector('.cart-icon-btn'),
    cartDrawer: document.querySelector('.cart-drawer'),
    cartOverlay: document.querySelector('.cart-overlay'),
    cartClose: document.querySelector('.cart-close-btn'),
    cartItems: document.querySelector('.cart-items-wrapper'),
    cartBadge: document.querySelector('.cart-badge'),
    cartSubtotal: document.querySelector('.cart-subtotal-price'),
    checkoutBtn: document.getElementById('btn-checkout-cart'),
    // Modals
    modalOverlay: document.getElementById('modal-overlay'),
    modalContainer: document.querySelector('.modal-container'),
    modalClose: document.querySelector('.modal-close-btn'),
    // EPK
    epkTabs: document.querySelectorAll('.epk-tab-btn'),
    epkPanes: document.querySelectorAll('.epk-tab-pane'),
    // Contact
    contactForm: document.getElementById('main-contact-form'),
    newsletterForm: document.getElementById('newsletter-form'),
    // Scroll components
    track: document.querySelector('.horizontal-track'),
    scrollContainer: document.querySelector('.scroll-container'),
    langSwitchBtn: document.getElementById('lang-toggle-btn'),
    stickerTrigger: document.getElementById('playground-sticker-panel')
  };

  // --- HORIZONTAL SCROLL & PHYSICS ENGINE ---
  let currentScrollY = 0;
  let targetScrollY = 0;
  const ease = 0.085; // smooth lerping factor

  function resizeScrollContainer() {
    if (window.innerWidth > 991 && el.track && el.scrollContainer) {
      const trackWidth = el.track.scrollWidth;
      // scrollContainer height tracks vertical scroll depth mapping to width
      el.scrollContainer.style.height = `${trackWidth - window.innerWidth + window.innerHeight}px`;
    } else if (el.scrollContainer) {
      el.scrollContainer.style.height = 'auto';
    }
  }

  // Linear interpolation animation loop
  function animateHorizontalScroll() {
    if (window.innerWidth > 991 && el.track) {
      targetScrollY = window.scrollY;
      currentScrollY += (targetScrollY - currentScrollY) * ease;
      
      // Keep within bounds
      const maxScroll = el.scrollContainer.scrollHeight - window.innerHeight;
      if (currentScrollY < 0) currentScrollY = 0;
      if (currentScrollY > maxScroll) currentScrollY = maxScroll;

      el.track.style.transform = `translate3d(-${currentScrollY}px, 0, 0)`;

      // Scroll Spy for floating pill active indicators
      let currentSection = '';
      const sections = document.querySelectorAll('section');
      sections.forEach(sec => {
        const offset = sec.offsetLeft;
        const width = sec.clientWidth;
        if (currentScrollY >= offset - 100 && currentScrollY < offset + width - 100) {
          currentSection = sec.getAttribute('id');
        }
      });

      if (currentSection) {
        el.navLinks.forEach(link => {
          if (link.getAttribute('href') === `#${currentSection}`) {
            link.classList.add('active');
          } else {
            link.classList.remove('active');
          }
        });
      }
    } else if (el.track) {
      // Reset transform on mobile vertical fallbacks
      el.track.style.transform = 'none';
    }
    requestAnimationFrame(animateHorizontalScroll);
  }

  window.addEventListener('resize', resizeScrollContainer);
  window.addEventListener('load', () => {
    resizeScrollContainer();
    // Re-check layout sizing once images render fully
    setTimeout(resizeScrollContainer, 800);
  });

  // Start scroll rendering animation
  requestAnimationFrame(animateHorizontalScroll);

  // Navigate to horizontal offsets cleanly on navbar click
  el.navLinks.forEach(link => {
    link.addEventListener('click', (e) => {
      const targetHash = link.getAttribute('href');
      // If links to an ID on page
      if (targetHash.startsWith('#')) {
        e.preventDefault();
        const targetSec = document.querySelector(targetHash);
        if (targetSec) {
          const targetOffset = targetSec.offsetLeft;
          if (window.innerWidth > 991) {
            window.scrollTo({
              top: targetOffset,
              behavior: 'smooth'
            });
          } else {
            // standard scroll for mobile
            targetSec.scrollIntoView({ behavior: 'smooth' });
          }
        }
      }
    });
  });

  // --- LANGUAGE SWITCHER BINDING ---
  if (el.langSwitchBtn) {
    el.langSwitchBtn.addEventListener('click', () => {
      state.lang = state.lang === 'en' ? 'hi' : 'en';
      localStorage.setItem('lang', state.lang);
      
      document.body.className = `lang-${state.lang}`;

      // Refresh dynamic listings
      initStore();
      initTrackList();
      loadTrack(state.audio.currentTrackIndex);
      updateCartDOM();

      // Small delay to allow translations to draw layout changes, then resize scroll container width
      setTimeout(resizeScrollContainer, 150);
    });
  }

  // --- PLAYGROUND STICKER SPANNER ---
  if (el.stickerTrigger) {
    const stickers = ['🎸', '🎵', '⭐', '✨', '🎤', '🎶', '❤️', '🎹', '🥁'];
    el.stickerTrigger.addEventListener('click', (e) => {
      // Find relative click location inside playground box
      const rect = el.stickerTrigger.getBoundingClientRect();
      const x = e.clientX - rect.left;
      const y = e.clientY - rect.top;

      const sticker = document.createElement('div');
      sticker.className = 'sticker';
      sticker.style.left = `${x}px`;
      sticker.style.top = `${y}px`;
      sticker.textContent = stickers[Math.floor(Math.random() * stickers.length)];

      el.stickerTrigger.appendChild(sticker);

      setTimeout(() => sticker.remove(), 1200);
    });
  }

  // --- AUDIO SYNTHESIS & CUSTOM PLAYER ---
  function initAudioContext() {
    if (!state.audio.audioCtx) {
      state.audio.audioCtx = new (window.AudioContext || window.webkitAudioContext)();
    }
    if (state.audio.audioCtx.state === 'suspended') {
      state.audio.audioCtx.resume();
    }
  }

  function playSynthNote(freq, type = 'triangle', duration = 1.5) {
    if (!state.audio.audioCtx) return;
    try {
      const ctx = state.audio.audioCtx;
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      
      osc.type = type;
      osc.frequency.setValueAtTime(freq, ctx.currentTime);

      const maxVol = state.audio.volume * 0.12; 
      gain.gain.setValueAtTime(0, ctx.currentTime);
      gain.gain.linearRampToValueAtTime(maxVol, ctx.currentTime + 0.05);
      gain.gain.exponentialRampToValueAtTime(0.0001, ctx.currentTime + duration);

      osc.connect(gain);
      gain.connect(ctx.destination);

      osc.start();
      osc.stop(ctx.currentTime + duration);
    } catch (e) {
      console.warn("Synth Audio Playback Error", e);
    }
  }

  function runSynthMelody() {
    const notes = [
      [293.66, 369.99, 440.00, 587.33], // D Major
      [220.00, 277.18, 329.63, 440.00], // A Major
      [246.94, 293.66, 369.99, 493.88], // B Minor
      [196.00, 246.94, 293.66, 392.00]  // G Major
    ];

    let noteIndex = 0;
    let chordIndex = 0;

    state.audio.synthInterval = setInterval(() => {
      const currentChord = notes[chordIndex];
      const noteFreq = currentChord[noteIndex % currentChord.length];
      const waveType = (noteIndex % 3 === 0) ? 'sine' : 'triangle';
      
      playSynthNote(noteFreq, waveType, 1.8);

      noteIndex++;
      if (noteIndex % 8 === 0) {
        chordIndex = (chordIndex + 1) % notes.length;
      }
    }, 450);
  }

  function animateVisualizer() {
    if (!state.audio.isPlaying) {
      el.visualizerBars.forEach(bar => {
        bar.style.height = '4px';
      });
      return;
    }
    el.visualizerBars.forEach(bar => {
      const newHeight = Math.floor(Math.random() * 16) + 4;
      bar.style.height = `${newHeight}px`;
    });
    requestAnimationFrame(animateVisualizer);
  }

  function loadTrack(index) {
    if (!el.playerTitle) return;
    const track = state.audio.tracks[index];
    state.audio.currentTrackIndex = index;
    state.audio.currentTime = 0;
    state.audio.duration = track.durationSec;

    // Update Player details based on lang
    const isHi = state.lang === 'hi';
    el.playerTitle.textContent = isHi ? track.title_hi : track.title_en;
    el.playerAlbum.textContent = isHi ? track.album_hi : track.album_en;
    el.timeDuration.textContent = track.duration;
    el.timeCurrent.textContent = "00:00";
    el.progressFill.style.width = "0%";

    const rows = el.trackList.querySelectorAll('.track-row');
    rows.forEach((row, i) => {
      if (i === index) row.classList.add('active');
      else row.classList.remove('active');
    });

    const lyrics = isHi ? track.lyrics_hi : track.lyrics_en;
    renderLyrics(lyrics);
    scrollLyricsToTime(0);
  }

  function initTrackList() {
    if (!el.trackList) return;
    el.trackList.innerHTML = '';
    state.audio.tracks.forEach((track, index) => {
      const row = document.createElement('div');
      row.className = `track-row ${index === state.audio.currentTrackIndex ? 'active' : ''}`;
      
      const isHi = state.lang === 'hi';
      const title = isHi ? track.title_hi : track.title_en;
      
      row.innerHTML = `
        <div class="track-left-info">
          <span class="track-number">${(index + 1).toString().padStart(2, '0')}</span>
          <span class="track-title">${title}</span>
        </div>
        <span class="track-duration">${track.duration}</span>
      `;
      row.addEventListener('click', () => {
        initAudioContext();
        loadTrack(index);
        playTrack();
      });
      el.trackList.appendChild(row);
    });
  }

  function renderLyrics(lyrics) {
    if (!el.lyricsContent) return;
    el.lyricsContent.innerHTML = '';
    lyrics.forEach((line) => {
      const p = document.createElement('p');
      p.className = 'lyric-line';
      p.setAttribute('data-time', line.time);
      p.textContent = line.text;
      el.lyricsContent.appendChild(p);
    });
  }

  function scrollLyricsToTime(seconds) {
    if (!el.lyricsContent) return;
    const lines = el.lyricsContent.querySelectorAll('.lyric-line');
    let activeLine = null;

    lines.forEach((line, i) => {
      const time = parseInt(line.getAttribute('data-time'));
      const nextTime = lines[i + 1] ? parseInt(lines[i + 1].getAttribute('data-time')) : Infinity;
      
      if (seconds >= time && seconds < nextTime) {
        line.classList.add('active');
        activeLine = line;
      } else {
        line.classList.remove('active');
      }
    });

    if (activeLine) {
      const containerHeight = el.lyricsContent.clientHeight;
      const lineTop = activeLine.offsetTop;
      const lineHeight = activeLine.clientHeight;
      el.lyricsContent.scrollTo({
        top: lineTop - (containerHeight / 2) + (lineHeight / 2),
        behavior: 'smooth'
      });
    }
  }

  function playTrack() {
    initAudioContext();
    if (state.audio.isPlaying) return;
    
    state.audio.isPlaying = true;
    if (el.btnPlayPause) el.btnPlayPause.innerHTML = '<i class="bi bi-pause-fill"></i>';
    if (el.playerCover) el.playerCover.classList.add('playing');
    
    runSynthMelody();
    animateVisualizer();

    state.audio.timeTicker = setInterval(() => {
      state.audio.currentTime++;
      if (state.audio.currentTime > state.audio.duration) {
        nextTrack();
        return;
      }
      
      const pct = (state.audio.currentTime / state.audio.duration) * 100;
      if (el.progressFill) el.progressFill.style.width = `${pct}%`;

      const mins = Math.floor(state.audio.currentTime / 60).toString().padStart(2, '0');
      const secs = (state.audio.currentTime % 60).toString().padStart(2, '0');
      if (el.timeCurrent) el.timeCurrent.textContent = `${mins}:${secs}`;

      scrollLyricsToTime(state.audio.currentTime);
    }, 1000);
  }

  function pauseTrack() {
    state.audio.isPlaying = false;
    if (el.btnPlayPause) el.btnPlayPause.innerHTML = '<i class="bi bi-play-fill"></i>';
    if (el.playerCover) el.playerCover.classList.remove('playing');

    clearInterval(state.audio.synthInterval);
    clearInterval(state.audio.timeTicker);
    animateVisualizer();
  }

  function nextTrack() {
    const nextIdx = (state.audio.currentTrackIndex + 1) % state.audio.tracks.length;
    const isPlaying = state.audio.isPlaying;
    pauseTrack();
    loadTrack(nextIdx);
    if (isPlaying) playTrack();
  }

  function prevTrack() {
    let prevIdx = state.audio.currentTrackIndex - 1;
    if (prevIdx < 0) prevIdx = state.audio.tracks.length - 1;
    const isPlaying = state.audio.isPlaying;
    pauseTrack();
    loadTrack(prevIdx);
    if (isPlaying) playTrack();
  }

  if (el.btnPlayPause) {
    el.btnPlayPause.addEventListener('click', () => {
      if (state.audio.isPlaying) pauseTrack();
      else playTrack();
    });
    if (el.btnNext) el.btnNext.addEventListener('click', nextTrack);
    if (el.btnPrev) el.btnPrev.addEventListener('click', prevTrack);
  }

  if (el.progressWrapper) {
    el.progressWrapper.addEventListener('click', (e) => {
      const rect = el.progressWrapper.getBoundingClientRect();
      const clickX = e.clientX - rect.left;
      const width = rect.width;
      const clickPct = clickX / width;
      
      state.audio.currentTime = Math.floor(clickPct * state.audio.duration);
      if (el.progressFill) el.progressFill.style.width = `${clickPct * 100}%`;

      const mins = Math.floor(state.audio.currentTime / 60).toString().padStart(2, '0');
      const secs = (state.audio.currentTime % 60).toString().padStart(2, '0');
      if (el.timeCurrent) el.timeCurrent.textContent = `${mins}:${secs}`;

      scrollLyricsToTime(state.audio.currentTime);
    });
  }

  if (el.volumeSlider) {
    el.volumeSlider.addEventListener('input', (e) => {
      state.audio.volume = parseFloat(e.target.value);
    });
  }

  // --- STORE & SHOPPING CART SYSTEM ---
  function initStore() {
    if (!el.storeGrid) return;
    el.storeGrid.innerHTML = '';
    state.store.products.forEach((prod, index) => {
      const card = document.createElement('div');
      card.className = `product-card glass-panel`;
      
      const isHi = state.lang === 'hi';
      const name = isHi ? prod.name_hi : prod.name_en;
      const category = isHi ? prod.category_hi : prod.category_en;
      
      card.innerHTML = `
        <div class="product-image-box">
          <img class="product-img" src="${prod.image}" alt="${name}">
          ${prod.price > 2000 ? `<span class="product-badge">${isHi ? 'बेस्ट सेलर' : 'Top Seller'}</span>` : ''}
          <div class="product-quick-view" data-id="${prod.id}">${isHi ? 'त्वरित विवरण' : 'Quick View'}</div>
        </div>
        <div class="product-details">
          <span class="product-category">${category}</span>
          <h3>${name}</h3>
          <div class="product-bottom-row">
            <span class="product-price">₹${prod.price}</span>
            <button class="btn-add-cart btn-primary-pill" style="padding:6px 12px; font-size:0.7rem;" data-id="${prod.id}">
              ${isHi ? 'जोड़ें +' : 'Add +'}
            </button>
          </div>
        </div>
      `;

      card.querySelector('.product-quick-view').addEventListener('click', (e) => {
        const id = parseInt(e.target.getAttribute('data-id'));
        openQuickViewModal(id);
      });

      card.querySelector('.btn-add-cart').addEventListener('click', (e) => {
        const id = parseInt(e.target.getAttribute('data-id'));
        addToCart(id);
      });

      el.storeGrid.appendChild(card);
    });
  }

  function addToCart(id, qty = 1) {
    const existing = state.store.cart.find(item => item.product.id === id);
    if (existing) {
      existing.quantity += qty;
    } else {
      const product = state.store.products.find(p => p.id === id);
      state.store.cart.push({ product, quantity: qty });
    }
    updateCartDOM();
    openCartDrawer();
  }

  function updateCartDOM() {
    if (!el.cartItems) return;
    el.cartItems.innerHTML = '';
    let totalItems = 0;
    let subtotal = 0;

    const isHi = state.lang === 'hi';

    if (state.store.cart.length === 0) {
      el.cartItems.innerHTML = `<div class="empty-cart-message">${isHi ? 'आपका बैग खाली है' : 'Your shopping bag is empty'}</div>`;
    } else {
      state.store.cart.forEach(item => {
        totalItems += item.quantity;
        subtotal += item.product.price * item.quantity;

        const cartItem = document.createElement('div');
        cartItem.className = 'cart-item';
        const name = isHi ? item.product.name_hi : item.product.name_en;

        cartItem.innerHTML = `
          <img class="cart-item-img" src="${item.product.image}" alt="${name}">
          <div class="cart-item-info">
            <span class="cart-item-name">${name}</span>
            <span class="cart-item-price">₹${item.product.price}</span>
            <div class="cart-item-actions">
              <button class="qty-btn btn-dec" data-id="${item.product.id}">-</button>
              <span class="item-qty">${item.quantity}</span>
              <button class="qty-btn btn-inc" data-id="${item.product.id}">+</button>
            </div>
          </div>
          <button class="cart-item-remove" data-id="${item.product.id}"><i class="bi bi-trash3"></i></button>
        `;

        cartItem.querySelector('.btn-dec').addEventListener('click', () => adjustCartQty(item.product.id, -1));
        cartItem.querySelector('.btn-inc').addEventListener('click', () => adjustCartQty(item.product.id, 1));
        cartItem.querySelector('.cart-item-remove').addEventListener('click', () => removeFromCart(item.product.id));

        el.cartItems.appendChild(cartItem);
      });
    }

    if (el.cartBadge) {
      el.cartBadge.textContent = totalItems;
      el.cartBadge.style.display = totalItems > 0 ? 'flex' : 'none';
    }
    if (el.cartSubtotal) el.cartSubtotal.textContent = `₹${subtotal}`;
  }

  function adjustCartQty(id, change) {
    const item = state.store.cart.find(i => i.product.id === id);
    if (!item) return;
    item.quantity += change;
    if (item.quantity <= 0) {
      removeFromCart(id);
    } else {
      updateCartDOM();
    }
  }

  function removeFromCart(id) {
    state.store.cart = state.store.cart.filter(item => item.product.id !== id);
    updateCartDOM();
  }

  function openCartDrawer() {
    if (el.cartDrawer) {
      el.cartDrawer.classList.add('open');
      el.cartOverlay.classList.add('open');
    }
  }

  function closeCartDrawer() {
    if (el.cartDrawer) {
      el.cartDrawer.classList.remove('open');
      el.cartOverlay.classList.remove('open');
    }
  }

  if (el.cartBtn) {
    el.cartBtn.addEventListener('click', openCartDrawer);
    el.cartClose.addEventListener('click', closeCartDrawer);
    el.cartOverlay.addEventListener('click', closeCartDrawer);
  }

  if (el.checkoutBtn) {
    el.checkoutBtn.addEventListener('click', () => {
      if (state.store.cart.length === 0) return;
      
      const isHi = state.lang === 'hi';
      el.checkoutBtn.disabled = true;
      el.checkoutBtn.innerHTML = isHi ? 'प्रक्रिया चल रही है...' : 'Processing...';
      
      setTimeout(() => {
        showToastNotification(
          isHi ? "ऑर्डर सफल!" : "Order Successful!", 
          isHi ? "धन्यवाद! आपका ऑर्डर स्वीकार कर लिया गया है।" : "Thank you! Your order has been placed.", 
          "success"
        );
        state.store.cart = [];
        updateCartDOM();
        closeCartDrawer();
        el.checkoutBtn.disabled = false;
        el.checkoutBtn.textContent = isHi ? 'चेकआउट करें' : 'Proceed to Checkout';
      }, 2000);
    });
  }

  // --- MODALS ENGINE ---
  function openModal(headerHtml, bodyHtml) {
    if (!el.modalOverlay) return;
    const headContainer = el.modalOverlay.querySelector('.modal-header-banner');
    const bodyContainer = el.modalOverlay.querySelector('.modal-body');
    
    headContainer.innerHTML = headerHtml;
    bodyContainer.innerHTML = bodyHtml;
    
    el.modalOverlay.classList.add('open');
  }

  function closeModal() {
    if (el.modalOverlay) el.modalOverlay.classList.remove('open');
  }

  if (el.modalClose) {
    el.modalClose.addEventListener('click', closeModal);
    el.modalOverlay.addEventListener('click', (e) => {
      if (e.target === el.modalOverlay) closeModal();
    });
  }

  // Quick View Merch modal builder
  function openQuickViewModal(id) {
    const prod = state.store.products.find(p => p.id === id);
    if (!prod) return;

    const isHi = state.lang === 'hi';
    const name = isHi ? prod.name_hi : prod.name_en;
    const category = isHi ? prod.category_hi : prod.category_en;
    const desc = isHi ? prod.description_hi : prod.description_en;

    const header = `<h2>${isHi ? 'मर्चेंडाइज विवरण' : 'Product Details'}</h2>`;
    const body = `
      <div class="quickview-layout">
        <div class="quickview-img-box">
          <img class="quickview-img" src="${prod.image}" alt="${name}">
        </div>
        <div class="quickview-details">
          <h2>${name}</h2>
          <span class="product-category">${category}</span>
          <p class="quickview-desc">${desc}</p>
          <div class="quickview-meta">
            <span>${isHi ? 'उपलब्धता: <strong>स्टॉक में है</strong>' : 'Availability: <strong>In Stock</strong>'}</span>
            <span>${isHi ? 'वितरण: <strong>३-५ दिनों में शिपिंग</strong>' : 'Delivery: <strong>Ships in 3-5 days</strong>'}</span>
          </div>
          <div class="quickview-actions">
            <div class="qty-input-box">
              <button class="btn-qv-dec">-</button>
              <span class="qty-val">1</span>
              <button class="btn-qv-inc">+</button>
            </div>
            <button class="btn-primary-pill btn-qv-add" style="padding: 8px 20px; font-size: 0.75rem;">
              ${isHi ? `बैग में जोड़ें (₹${prod.price})` : `Add to Bag (₹${prod.price})`}
            </button>
          </div>
        </div>
      </div>
    `;

    openModal(header, body);

    const modal = el.modalOverlay;
    const decBtn = modal.querySelector('.btn-qv-dec');
    const incBtn = modal.querySelector('.btn-qv-inc');
    const qtyVal = modal.querySelector('.qty-val');
    const addBtn = modal.querySelector('.btn-qv-add');

    let currentQty = 1;

    decBtn.addEventListener('click', () => {
      if (currentQty > 1) {
        currentQty--;
        qtyVal.textContent = currentQty;
      }
    });

    incBtn.addEventListener('click', () => {
      currentQty++;
      qtyVal.textContent = currentQty;
    });

    addBtn.addEventListener('click', () => {
      addToCart(prod.id, currentQty);
      closeModal();
    });
  }

  // --- TICKET BOOKING SEAT GRID MODAL ---
  const tourBookingButtons = document.querySelectorAll('.btn-buy-tickets');
  tourBookingButtons.forEach(btn => {
    btn.addEventListener('click', (e) => {
      const showRow = e.target.closest('.tour-row');
      const showTitle = showRow.querySelector('.col-event').textContent;
      const showVenue = showRow.querySelector('.col-venue').textContent;
      const showDate = showRow.querySelector('.col-date').textContent;
      
      state.tour.selectedShow = { title: showTitle, venue: showVenue, date: showDate };
      state.tour.selectedSeats = [];
      state.tour.ticketTier = 'general';
      
      openBookingModal();
    });
  });

  function openBookingModal() {
    const show = state.tour.selectedShow;
    const isHi = state.lang === 'hi';
    
    const header = `
      <h2>${isHi ? 'टिकट बुकिंग' : 'Ticket Reservation'}</h2>
      <p style="color: var(--accent-terracotta); margin-top: 5px; font-weight:700;">${show.title}</p>
      <p style="font-size: 0.8rem; opacity: 0.8; font-weight:600;">${show.venue} • ${show.date}</p>
    `;

    let seatingRowsHtml = '';
    const rows = ['A', 'B', 'C', 'D', 'E'];
    rows.forEach(r => {
      let rowHtml = `<div class="seating-row"><span style="width: 15px; font-weight: bold; margin-right: 5px; font-size: 0.8rem; align-self: center;">${r}</span>`;
      for (let s = 1; s <= 8; s++) {
        const occupied = Math.random() < 0.35;
        rowHtml += `
          <div class="seat ${occupied ? 'occupied' : 'available'}" data-seat="${r}${s}">
            ${s}
          </div>
        `;
      }
      rowHtml += '</div>';
      seatingRowsHtml += rowHtml;
    });

    const body = `
      <div class="seating-wrapper">
        <div class="stage-panel-indicator">${isHi ? 'मंच की ओर' : 'STAGE FLOOR'}</div>
        <div class="seating-grid">
          ${seatingRowsHtml}
        </div>

        <div class="seating-legend">
          <div class="legend-item"><div class="legend-box available"></div> ${isHi ? 'उपलब्ध' : 'Available'}</div>
          <div class="legend-item"><div class="legend-box selected"></div> ${isHi ? 'चयनित' : 'Your Selection'}</div>
          <div class="legend-item"><div class="legend-box occupied"></div> ${isHi ? 'आरक्षित' : 'Occupied'}</div>
        </div>

        <div class="booking-form-box">
          <div class="booking-info-pane">
            <h3 class="lang-en">Select Seats</h3>
            <h3 class="lang-hi">सीटें चुनें</h3>
            <p>${isHi ? 'दाम श्रेणी चुनें और सीटों पर क्लिक करें' : 'Select tier and click on seats above.'}</p>
            
            <div class="price-summary">
              <span>${isHi ? 'कुल मूल्य:' : 'Bill:'} <strong id="booked-seats-total" style="color:var(--accent-terracotta);">₹0</strong></span>
            </div>
          </div>
          
          <div class="booking-inputs-pane">
            <div class="form-group">
              <label>${isHi ? 'सीट श्रेणी' : 'Seat Tier'}</label>
              <select class="form-input" id="ticket-tier-select" style="background:#ECE9E1;">
                <option value="general">${isHi ? 'सामान्य - ₹५९९' : 'General GA - ₹599'}</option>
                <option value="vip">${isHi ? 'वीआईपी फ्रंट - ₹१,४९९' : 'VIP Front - ₹1,499'}</option>
              </select>
            </div>
            
            <div style="font-size:0.8rem; margin: 5px 0;">
              ${isHi ? 'चुनी गई सीटें:' : 'Selected:'} <strong id="booked-seats-list">-</strong>
            </div>

            <button class="btn-primary-pill btn-confirm-booking" style="width: 100%; font-size:0.75rem; margin-top:5px;" disabled>
              ${isHi ? 'बुकिंग पक्की करें' : 'Confirm Reservation'}
            </button>
          </div>
        </div>
      </div>
    `;

    openModal(header, body);

    const modal = el.modalOverlay;
    const tierSelect = modal.querySelector('#ticket-tier-select');
    const seats = modal.querySelectorAll('.seat.available');
    const confirmBtn = modal.querySelector('.btn-confirm-booking');
    const listDisplay = modal.querySelector('#booked-seats-list');
    const totalDisplay = modal.querySelector('#booked-seats-total');

    tierSelect.addEventListener('change', (e) => {
      state.tour.ticketTier = e.target.value;
      updateTicketCalculation(listDisplay, totalDisplay, confirmBtn);
    });

    seats.forEach(seat => {
      seat.addEventListener('click', () => {
        const seatId = seat.getAttribute('data-seat');
        const idx = state.tour.selectedSeats.indexOf(seatId);
        
        if (idx > -1) {
          state.tour.selectedSeats.splice(idx, 1);
          seat.classList.remove('selected');
        } else {
          state.tour.selectedSeats.push(seatId);
          seat.classList.add('selected');
        }
        
        updateTicketCalculation(listDisplay, totalDisplay, confirmBtn);
      });
    });

    confirmBtn.addEventListener('click', () => {
      confirmBtn.disabled = true;
      confirmBtn.innerHTML = isHi ? 'सीटें सुरक्षित की जा रही हैं...' : 'Securing your seats...';
      
      setTimeout(() => {
        const barcodeVal = Math.floor(100000000000 + Math.random() * 900000000000);
        const receiptHtml = `
          <div style="text-align: center; display: flex; flex-direction: column; gap: 15px;">
            <div style="font-size: 3rem; color: green;"><i class="bi bi-check-circle-fill"></i></div>
            <h2>${isHi ? 'टिकट बुक हो गया!' : 'Reservation Confirmed!'}</h2>
            <p>${isHi ? `आराध्य लाइव कंसर्ट <strong>${show.title}</strong> के लिए आपकी सीटें सुरक्षित कर ली गई हैं।` : `Your seats for <strong>${show.title}</strong> are successfully secured.`}</p>
            
            <div class="glass-panel" style="padding: 20px; display: inline-block; margin: 10px auto; text-align: left; max-width: 320px; border:1.5px solid var(--text-strong); background-color:var(--bg-secondary);">
              <p style="font-size: 0.65rem; color: var(--text-muted); text-transform: uppercase; font-weight:700;">${isHi ? 'टिकट धारक' : 'Ticket Holder'}</p>
              <h4 style="margin-bottom: 10px;">Akshay Mishra Fan</h4>
              
              <p style="font-size: 0.65rem; color: var(--text-muted); text-transform: uppercase; font-weight:700;">${isHi ? 'सीटें' : 'Seats'}</p>
              <h4 style="margin-bottom: 10px;">${state.tour.selectedSeats.join(', ')}</h4>
              
              <p style="font-size: 0.65rem; color: var(--text-muted); text-transform: uppercase; font-weight:700;">${isHi ? 'स्थान और दिनांक' : 'Venue & Time'}</p>
              <p style="font-size: 0.85rem; margin-bottom: 10px; font-weight:600;">${show.venue}<br>${show.date}</p>
              
              <div style="border-top: 1px dashed var(--text-strong); padding-top: 15px; text-align: center; margin-top:10px;">
                <div style="background: white; padding: 10px; display: inline-block; border-radius: 4px; border:1px solid #111;">
                  <img src="https://api.qrserver.com/v1/create-qr-code/?size=100x100&data=${barcodeVal}" alt="QR Ticket Code" style="display:block;">
                </div>
                <p style="font-family: monospace; font-size: 0.72rem; color: var(--text-muted); margin-top: 8px;">TXN-${barcodeVal}</p>
              </div>
            </div>
            <button class="btn-primary-pill" style="align-self:center;" onclick="document.getElementById('modal-overlay').classList.remove('open')">
              ${isHi ? 'बंद करें' : 'Close Receipt'}
            </button>
          </div>
        `;
        openModal(`<h2>${isHi ? 'बुकिंग रसीद' : 'Booking Receipt'}</h2>`, receiptHtml);
      }, 1800);
    });
  }

  function updateTicketCalculation(listEl, totalEl, btnEl) {
    const seats = state.tour.selectedSeats;
    const tier = state.tour.ticketTier;
    const pricePerSeat = state.tour.prices[tier];
    
    if (seats.length === 0) {
      listEl.textContent = '-';
      totalEl.textContent = '₹0';
      btnEl.disabled = true;
    } else {
      listEl.textContent = seats.join(', ');
      const total = seats.length * pricePerSeat;
      totalEl.textContent = `₹${total}`;
      btnEl.disabled = false;
    }
  }

  // --- EPK TAB CONTROLLER ---
  el.epkTabs.forEach(tab => {
    tab.addEventListener('click', () => {
      const targetPane = tab.getAttribute('data-tab');
      
      el.epkTabs.forEach(t => t.classList.remove('active'));
      el.epkPanes.forEach(p => p.classList.remove('active'));
      
      tab.classList.add('active');
      const paneEl = document.getElementById(`epk-${targetPane}`);
      if (paneEl) paneEl.classList.add('active');
    });
  });

  // --- INQUIRY AND NEWSLETTER FORMS ---
  if (el.contactForm) {
    el.contactForm.addEventListener('submit', (e) => {
      e.preventDefault();
      const btn = el.contactForm.querySelector('button[type="submit"]');
      const isHi = state.lang === 'hi';
      
      btn.disabled = true;
      btn.textContent = isHi ? 'भेजा जा रहा है...' : 'Sending...';

      setTimeout(() => {
        showToastNotification(
          isHi ? "पूछताछ दर्ज!" : "Inquiry Sent!", 
          isHi ? "मैसेज भेजने के लिए धन्यवाद। हमारी टीम जल्द ही आपसे संपर्क करेगी।" : "Thank you for reaching out. Akshay's management team will reply shortly.", 
          "success"
        );
        el.contactForm.reset();
        btn.disabled = false;
        btn.textContent = isHi ? 'भेजें' : 'Send';
      }, 1500);
    });
  }

  if (el.newsletterForm) {
    el.newsletterForm.addEventListener('submit', (e) => {
      e.preventDefault();
      const emailInput = el.newsletterForm.querySelector('input[type="email"]');
      const btn = el.newsletterForm.querySelector('button');
      const isHi = state.lang === 'hi';

      btn.disabled = true;
      btn.textContent = '• • •';

      setTimeout(() => {
        showToastNotification(
          isHi ? "सब्सक्राइब संपन्न!" : "Subscribed!", 
          isHi ? "इनर सर्कल में आपका स्वागत है! लाइव संगीत अपडेट आपके इनबॉक्स में भेजे जाएंगे।" : "Welcome to the inner circle! Live music updates will be sent to your inbox.", 
          "success"
        );
        emailInput.value = '';
        btn.disabled = false;
        btn.textContent = isHi ? 'सदस्य बनें' : 'Subscribe';
      }, 1200);
    });
  }

  // --- TOAST NOTIFICATIONS UTILITY ---
  function showToastNotification(title, message, type = 'success') {
    let toastContainer = document.getElementById('toast-container');
    if (!toastContainer) {
      toastContainer = document.createElement('div');
      toastContainer.id = 'toast-container';
      toastContainer.style.position = 'fixed';
      toastContainer.style.bottom = '30px';
      toastContainer.style.right = '30px';
      toastContainer.style.zIndex = '9999';
      toastContainer.style.display = 'flex';
      toastContainer.style.flexDirection = 'column';
      toastContainer.style.gap = '10px';
      document.body.appendChild(toastContainer);
    }

    const toast = document.createElement('div');
    toast.className = 'toast-notice show';
    toast.style.borderLeft = `4px solid ${type === 'success' ? 'green' : 'red'}`;

    const icon = type === 'success' ? 'check-circle-fill' : 'exclamation-circle-fill';
    const iconColor = type === 'success' ? 'green' : 'red';

    toast.innerHTML = `
      <div class="toast-icon" style="color: ${iconColor};"><i class="bi bi-${icon}"></i></div>
      <div class="toast-content">
        <h4>${title}</h4>
        <p>${message}</p>
      </div>
    `;

    toastContainer.appendChild(toast);

    setTimeout(() => {
      toast.classList.remove('show');
      setTimeout(() => toast.remove(), 400);
    }, 4000);
  }

  // --- INITIALIZE APPLICATION ---
  initTrackList();
  loadTrack(0);
  initStore();
  updateCartDOM();
});
