// assets/translate.js
(() => {
  'use strict';

  /*** Config ***/
  const KEY = 'fs_lang';                   // clave en localStorage
  const SUPPORTED = ['en', 'es'];          // idiomas soportados
  const DEFAULT = 'en';                    // idioma por defecto

  /*** Diccionario ***/
  const dict = {
    en: {
      // Navbar
      'nav.home': 'HOME',
      'nav.about': 'ABOUT',
      'nav.segments': 'INDUSTRIES',
      'nav.benefits': 'BENEFITS',
      'nav.plans': 'PLANS',
      'nav.testimonials': 'TESTIMONIALS',
      'nav.contact': 'CONTACT',
      'nav.language': 'LANGUAGE',

      // Hero
      'hero.kicker': 'FOR RESTAURANTS AND COLD-CHAIN FOOD DISTRIBUTORS',
      'hero.title': "PROTECT YOUR RESTAURANT'S FOOD AND YOUR COLD CHAIN WITH FRESHSENSE",
      'hero.lead':
        'Monitor the temperature, humidity and ethylene of your cold rooms, manage your inventory and reduce food waste in your kitchen or distribution warehouse with real-time alerts.',
      'hero.cta.primary': 'GET STARTED',
      'hero.cta.secondary': 'WATCH DEMO',
      'hero.scroll': 'EXPLORE SMART FEATURES',

      // How it works
      'works.title': 'HOW FRESHSENSE WORKS',
      'works.step1.title': 'STEP 1: Place the Sensor',
      'works.step1.text':
        'Install the FreshSense device inside your cold room, walk-in cooler or display case. It starts measuring temperature, humidity and ethylene gas right away.',
      'works.step2.title': 'STEP 2: Real-Time Data',
      'works.step2.text':
        'FreshSense sends live data to your business dashboard. Track the condition of your stock anytime, from the web or your phone.',
      'works.step3.title': 'STEP 3: Smart Alerts',
      'works.step3.text':
        'Get instant alerts when a cold room loses temperature or a product is about to spoil, so your team can act before it becomes waste.',
      'works.more': 'Learn More',

      // Benefits
      'benefits.title': 'BENEFITS',
      'benefits.subtitle': 'FOR RESTAURANTS AND DISTRIBUTORS',

      // Segments
      'segments.title': 'BUILT FOR YOUR BUSINESS',
      'segments.subtitle': 'One platform for commercial kitchens and cold-chain warehouses',
      'segments.rest.title': 'Restaurants',
      'segments.rest.text': 'For owners and managers who need to keep kitchen supplies in good condition and cut waste.',
      'segments.rest.p1': 'Temperature and humidity of every kitchen fridge and cold room',
      'segments.rest.p2': 'Supplies close to expiring, highlighted before service',
      'segments.rest.p3': 'Alerts on your phone when the cold chain fails',
      'segments.dist.title': 'Cold-chain distributors',
      'segments.dist.text': 'For managers of businesses that store and distribute refrigerated perishable food.',
      'segments.dist.p1': 'Continuous monitoring of cold rooms and display cases',
      'segments.dist.p2': 'Ethylene readings to dispatch the most at-risk stock first',
      'segments.dist.p3': 'Stock and expiry dates organized in one place',
      'benefits.b1.title': 'Control costs',
      'benefits.b1.text':
        'Analyze losses and optimize your business purchases',
      'benefits.b2.title': 'Reduce waste',
      'benefits.b2.text':
        'Receive alerts about products that need attention',
      'benefits.b3.title': 'Monitoring',
      'benefits.b3.text':
        'Check the temperature, humidity and ethylene of your stored food',
      'benefits.b4.title': 'Manage inventory',
      'benefits.b4.text':
        'Organize and check your perishable products from the platform',

      // Pricing
      'pricing.title': 'PRICING PLANS',
      'pricing.subtitle': 'Simple Plans for Every Business',
      'pricing.perMonth': '/MON',
      'pricing.signup': 'SIGN UP',

      'pricing.basic.f1': '1 device',
      'pricing.basic.f2': 'Temperature, humidity and ethylene gas monitoring',
      'pricing.basic.f3': 'Spoilage alerts',
      'pricing.basic.f4': '7-day history',
      'pricing.basic.f5': 'Web dashboard with overall food status',
      'pricing.basic.f6': 'Standard support',

      'pricing.std.f1': '2 FreshSense devices',
      'pricing.std.f2': 'Automatic inventory logging',
      'pricing.std.f3': 'Smart expiration alerts',
      'pricing.std.f4': 'Recipe suggestions based on items',
      'pricing.std.f5': '30-day history',
      'pricing.std.f6': 'Monthly savings reports',
      'pricing.std.f7': 'Detailed stats and charts',

      'pricing.prem.f1': 'Unlimited devices',
      'pricing.prem.f2': 'Recipes prioritizing items close to expiring',
      'pricing.prem.f3': 'Smart expiration alerts',
      'pricing.prem.f4': '30-day history',
      'pricing.prem.f5': 'Detailed personalized reports',
      'pricing.prem.f6': '24/7 priority support',

      // Testimonials
      'testimonials.title': 'TESTIMONIALS',
      'testimonials.subtitle': 'What Our Users Say',
      't1.text':
        '“I love that FreshSense not only helps us save money, it also reduces our environmental impact.”',
      't1.role': 'Restaurant Owner',
      't2.text':
        '“I work all day and used to let food go bad. Now FreshSense warns me before something expires, so I can use it in time.”',
      't2.role': 'User',
      't3.text':
        '“I’ve used FreshSense for a year. Food hits the sweet spot and I waste less.”',
      't3.role': 'Entrepreneur',

      // Contact
      'contact.title': 'CONTACT US',
      'contact.subtitle': 'Get in Touch with Us',
      'contact.name.ph': 'Name',
      'contact.lastname.ph': 'Last Name',
      'contact.email.ph': 'Email',
      'contact.message.ph': 'Message',
      'contact.submit': 'SUBMIT',

      // Footer
      'footer.blurb':
        'FreshSense helps restaurants and cold-chain distributors preserve food longer, control their stock and reduce waste with IoT monitoring and real-time alerts.',
      'video.product': 'VIDEO ABOUT THE PRODUCT',
      'video.team': 'VIDEO ABOUT THE TEAM',
      'footer.contact.title': 'Contact Us',
      'footer.contact.text': 'Feel free to contact and reach us !!',
      'footer.contact.addr': 'Imaginary address',
      'footer.follow': 'FOLLOW US',
      'footer.rights': 'All rights reserved',
      'footer.privacy': 'Privacy Policy',
      'footer.terms': 'Term & Condition',
      'footer.faq': 'FAQ'
    },

    es: {
      // Navbar
      'nav.home': 'INICIO',
      'nav.about': 'NOSOTROS',
      'nav.segments': 'SECTORES',
      'nav.benefits': 'BENEFICIOS',
      'nav.plans': 'PLANES',
      'nav.testimonials': 'TESTIMONIOS',
      'nav.contact': 'CONTACTO',
      'nav.language': 'IDIOMA',

      // Hero
      'hero.kicker': 'PARA RESTAURANTES Y DISTRIBUIDORAS DE ALIMENTOS EN FRÍO',
      'hero.title': 'PROTEGE LOS ALIMENTOS DE TU RESTAURANTE Y TU CADENA DE FRÍO CON FRESHSENSE',
      'hero.lead':
        'Monitorea la temperatura, la humedad y el etileno de tus cámaras, gestiona tu inventario y reduce las mermas en tu cocina o en tu almacén de distribución con alertas en tiempo real.',
      'hero.cta.primary': 'EMPEZAR',
      'hero.cta.secondary': 'VER DEMO',
      'hero.scroll': 'DESCUBRE LAS FUNCIONES',

      // How it works
      'works.title': '¿CÓMO FUNCIONA FRESHSENSE?',
      'works.step1.title': 'PASO 1: Coloca el sensor',
      'works.step1.text':
        'Instala el dispositivo FreshSense en tu cámara frigorífica, walk-in o vitrina. Empezará a medir temperatura, humedad y gas etileno al instante.',
      'works.step2.title': 'PASO 2: Datos en tiempo real',
      'works.step2.text':
        'FreshSense envía datos en vivo al panel de tu negocio. Revisa el estado de tu mercadería cuando quieras, desde la web o el celular.',
      'works.step3.title': 'PASO 3: Alertas inteligentes',
      'works.step3.text':
        'Recibe alertas cuando una cámara pierde temperatura o un producto está por malograrse, para que tu equipo actúe antes de que se convierta en merma.',
      'works.more': 'Saber más',

      // Benefits
      'benefits.title': 'BENEFICIOS',
      'benefits.subtitle': 'PARA RESTAURANTES Y DISTRIBUIDORAS',

      // Segments
      'segments.title': 'PENSADO PARA TU NEGOCIO',
      'segments.subtitle': 'Una sola plataforma para cocinas comerciales y almacenes de cadena de frío',
      'segments.rest.title': 'Restaurantes',
      'segments.rest.text': 'Para propietarios y administradores que necesitan conservar sus insumos de cocina y reducir las mermas.',
      'segments.rest.p1': 'Temperatura y humedad de cada refrigerador y cámara de la cocina',
      'segments.rest.p2': 'Insumos próximos a vencer destacados antes del servicio',
      'segments.rest.p3': 'Alertas en el celular cuando falla la cadena de frío',
      'segments.dist.title': 'Distribuidoras en frío',
      'segments.dist.text': 'Para encargados de negocios que almacenan y distribuyen alimentos perecibles refrigerados.',
      'segments.dist.p1': 'Monitoreo continuo de cámaras frigoríficas y vitrinas',
      'segments.dist.p2': 'Lecturas de etileno para despachar primero la mercadería en riesgo',
      'segments.dist.p3': 'Stock y fechas de vencimiento organizados en un solo lugar',
      'benefits.b1.title': 'Controla costos',
      'benefits.b1.text':
        'Analiza pérdidas y optimiza las compras de tu negocio',
      'benefits.b2.title': 'Reduce mermas',
      'benefits.b2.text':
        'Recibe alertas sobre productos que requieren atención',
      'benefits.b3.title': 'Monitoreo',
      'benefits.b3.text':
        'Consulta la temperatura, la humedad y el etileno de tus alimentos',
      'benefits.b4.title': 'Gestiona inventario',
      'benefits.b4.text':
        'Organiza y consulta tus productos perecibles desde la plataforma',

      // Pricing
      'pricing.title': 'PLANES',
      'pricing.subtitle': 'Planes simples para cada negocio',
      'pricing.perMonth': '/MES',
      'pricing.signup': 'REGISTRARME',

      'pricing.basic.f1': '1 dispositivo',
      'pricing.basic.f2': 'Monitoreo de temperatura, humedad y gas etileno',
      'pricing.basic.f3': 'Alertas de descomposición',
      'pricing.basic.f4': 'Historial de 7 días',
      'pricing.basic.f5': 'Panel web con estado general de alimentos',
      'pricing.basic.f6': 'Soporte técnico estándar',

      'pricing.std.f1': '2 dispositivos FreshSense',
      'pricing.std.f2': 'Registro de inventario automático',
      'pricing.std.f3': 'Alertas inteligentes de caducidad',
      'pricing.std.f4': 'Recetas sugeridas según los alimentos',
      'pricing.std.f5': 'Historial de 30 días',
      'pricing.std.f6': 'Reportes mensuales de ahorro',
      'pricing.std.f7': 'Estadísticas detalladas y gráficas',

      'pricing.prem.f1': 'Dispositivos ilimitados',
      'pricing.prem.f2': 'Recetas que priorizan ingredientes próximos a vencer',
      'pricing.prem.f3': 'Alertas inteligentes de caducidad',
      'pricing.prem.f4': 'Historial de 30 días',
      'pricing.prem.f5': 'Reportes detallados personalizados',
      'pricing.prem.f6': 'Soporte prioritario 24/7',

      // Testimonials
      'testimonials.title': 'TESTIMONIOS',
      'testimonials.subtitle': 'Lo que dicen nuestros usuarios',
      't1.text':
        '«Me encanta que FreshSense no solo nos ayuda a ahorrar dinero, también reduce nuestro impacto ambiental.»',
      't1.role': 'Dueño de restaurante',
      't2.text':
        '«Trabajo todo el día y antes se me echaban a perder los alimentos. Ahora FreshSense me avisa antes de que venzan y los aprovecho a tiempo.»',
      't2.role': 'Usuario',
      't3.text':
        '«Uso FreshSense hace un año; me encanta. Aprovecho los alimentos a su mejor punto y desperdicio menos.»',
      't3.role': 'Emprendedor',

      // Contact
      'contact.title': 'CONTÁCTANOS',
      'contact.subtitle': 'Ponte en contacto con nosotros',
      'contact.name.ph': 'Nombre',
      'contact.lastname.ph': 'Apellido',
      'contact.email.ph': 'Correo',
      'contact.message.ph': 'Mensaje',
      'contact.submit': 'ENVIAR',

      // Footer
      'footer.blurb':
        'FreshSense ayuda a restaurantes y distribuidoras en frío a conservar sus alimentos por más tiempo, controlar su stock y reducir mermas con monitoreo IoT y alertas en tiempo real.',
      'video.product': 'VIDEO SOBRE EL PRODUCTO',
      'video.team': 'VIDEO SOBRE EL EQUIPO',
      'footer.contact.title': 'Contáctanos',
      'footer.contact.text': '¡No dudes en escribirnos!',
      'footer.contact.addr': 'Dirección imaginaria',
      'footer.follow': 'SÍGUENOS',
      'footer.rights': 'Todos los derechos reservados',
      'footer.privacy': 'Política de Privacidad',
      'footer.terms': 'Términos y Condiciones',
      'footer.faq': 'Preguntas Frecuentes'
    }
  };

  /*** Helpers ***/
  const getLang = () => {
    const saved = localStorage.getItem(KEY);
    if (SUPPORTED.includes(saved)) return saved;
    const nav = (navigator.language || DEFAULT).slice(0, 2);
    return SUPPORTED.includes(nav) ? nav : DEFAULT;
  };

  const t = (key, lang) => dict[lang]?.[key] ?? dict[DEFAULT]?.[key] ?? '';

  const apply = (lang) => {
    // texto
    document.querySelectorAll('[data-i18n]').forEach(el => {
      const key = el.getAttribute('data-i18n');
      const val = t(key, lang);
      if (val !== '') el.textContent = val;
    });
    // atributos (placeholder, title, aria-label…)
    document.querySelectorAll('[data-i18n-attr]').forEach(el => {
      const key = el.getAttribute('data-i18n');
      (el.getAttribute('data-i18n-attr') || '')
        .split(',')
        .map(s => s.trim())
        .filter(Boolean)
        .forEach(attr => {
          const k = attr === 'placeholder' ? key + '.ph' : key;
          const val = t(k, lang);
          if (val !== '') el.setAttribute(attr, val);
        });
    });
  };

  const setLang = (lang) => {
    if (!SUPPORTED.includes(lang)) lang = DEFAULT;
    localStorage.setItem(KEY, lang);
    document.documentElement.setAttribute('lang', lang);
    apply(lang);
    const sel = document.getElementById('lang-switch');
    if (sel && sel.value !== lang) sel.value = lang;
  };

  // Export pequeñito por si otros scripts lo necesitan
  window.I18N = { setLang, getLang, t };

  /*** Init ***/
  document.addEventListener('DOMContentLoaded', () => {
    const lang = getLang();
    setLang(lang);

    const sel = document.getElementById('lang-switch');
    if (sel) {
      sel.value = lang;
      sel.addEventListener('change', e => setLang(e.target.value));
    }
  });
})();
