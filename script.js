/* ==========================================================================
   THE GIVING CHAPTER 2026 — INTERACTIVITY, BILINGUAL TOGGLE & DISCLOSURES
   ========================================================================== */

document.addEventListener('DOMContentLoaded', () => {
  /* ------------------------------------------------------------------------
     1. Campaign Configuration
     ------------------------------------------------------------------------ */
  const CAMPAIGN_CONFIG = {
    liveUrl: 'https://noemiamador-git.github.io/TheGivingChapter/',
    nominationFormUrl: 'https://docs.google.com/forms/d/e/1FAIpQLSf1wAwi1X_O9ckcmx0PnGohTJe2BMdwKEdSWVtlfBAkdRiOxw/viewform',
    goFundMeUrl: '', // Paste verified GoFundMe URL here when ready
    organizerEmail: 'hello@thebeautylibrary.co'
  };

  if (CAMPAIGN_CONFIG.nominationFormUrl) {
    document.querySelectorAll('[data-track="nominate_click"]').forEach((link) => {
      link.href = CAMPAIGN_CONFIG.nominationFormUrl;
      link.target = '_blank';
      link.rel = 'noopener noreferrer';
    });
  }

  const goFundMeBtn = document.getElementById('gofundme-cta-btn');
  if (goFundMeBtn && CAMPAIGN_CONFIG.goFundMeUrl) {
    goFundMeBtn.href = CAMPAIGN_CONFIG.goFundMeUrl;
    goFundMeBtn.target = '_blank';
    goFundMeBtn.rel = 'noopener noreferrer';
  }

  /* ------------------------------------------------------------------------
     2. English / Spanish Language Toggle
     ------------------------------------------------------------------------ */
  const TRANSLATIONS = {
    es: {
      nav_about: 'Acerca de',
      nav_nominate: 'Nominar',
      nav_support: 'Apoyar',
      nav_partner: 'Aliados',
      nav_faqs: 'Preguntas',
      cta_nominate: 'Nominar a Alguien',
      cta_support: 'Apoyar la Iniciativa',
      cta_partner: 'Conviértete en Aliado de Campaña →',
      cta_partner_short: 'Ser Aliado →',
      cta_contrib: 'Hacer una Contribución →',
      cta_share: 'Compartir la Iniciativa →',
      cta_submit_nom: 'Enviar una Nominación',
      cta_gofundme: 'Hacer una Contribución (Monto Sugerido o Personalizado)',
      hero_eyebrow: 'The Beauty Library Co. Presenta',
      hero_title: 'Cuatro lugares. Cuatro historias. <span class="italic-accent">Cuatro nuevos comienzos.</span>',
      hero_lead: 'Presentamos <strong>The Giving Chapter 2026</strong>, una iniciativa educativa respaldada por la comunidad dedicada a crear oportunidades a través de la educación profesional en belleza.',
      hero_body: 'Este diciembre, cuatro futuros profesionales de la belleza recibirán capacitación gratuita en extensiones de pestañas, materiales profesionales, recursos educativos y mentoría. Juntos podemos ayudar a alguien a comenzar su próximo capítulo.',
      hero_dates: '26–27 de diciembre de 2026',
      hero_lang: 'Instrucción en Inglés y Español',
      stat_1: 'Futuros profesionales de la belleza',
      stat_2: 'Valor combinado de matrícula',
      stat_3: 'Horas programadas de capacitación',
      stat_4: 'Comunidad creando oportunidades',
      stats_caption: 'Cuatro personas. Cuatro caminos únicos. Una oportunidad compartida para construir las bases de su futuro.',
      founder_eyebrow: 'Una Carta de Nuestra Fundadora',
      founder_role: 'Fundadora y Educadora Principal, The Beauty Library Co.',
      founder_heading: 'Toda Oportunidad Comienza Con Alguien Que Cree en Ti.',
      founder_p1: 'Cuando entré por primera vez a la industria de la belleza, nunca imaginé que lo que comenzó como un pequeño proyecto paralelo se convertiría en un negocio centrado en la educación, el emprendimiento y en ayudar a otros a reconocer su potencial.',
      founder_p2: 'A lo largo de mi trayectoria como profesional y educadora de belleza, he sido testigo de cómo la educación puede crear oportunidades, construir confianza y cambiar el rumbo de la vida de alguien.',
      founder_p3: 'También entiendo que tener la ambición de emprender algo nuevo no siempre significa contar con los recursos necesarios para comenzar. Por eso creé <strong>The Giving Chapter</strong>.',
      founder_p4: 'Mi esperanza es reunir a personas, negocios y profesionales de la industria de la belleza que crean que vale la pena invertir en la educación y compartir las oportunidades. Esta iniciativa va más allá de enseñar a aplicar extensiones de pestañas: se trata de brindar una base, abrir una puerta y recordar a alguien que vale la pena perseguir sus metas.',
      founder_p5: 'Gracias por ser parte de este capítulo.',
      mission_eyebrow: 'Propósito y Dirección',
      mission_heading: 'Creando Acceso. Cultivando Oportunidades.',
      mission_sub: 'La educación abre puertas. La comunidad lo hace posible.',
      our_mission_title: 'Nuestra Misión',
      our_mission_body: 'The Giving Chapter existe para crear acceso significativo a la educación profesional en belleza conectando a futuros profesionales con capacitación, recursos, mentoría y apoyo comunitario.',
      our_vision_title: 'Nuestra Visión',
      our_vision_body: 'Nuestra visión es establecer una iniciativa anual que empodere a las personas para alcanzar sus metas profesionales, fortalezca la industria de la belleza y fomente una cultura de generosidad a través de la educación.',
      val_1_t: 'Educación',
      val_1_d: 'Brindar una base sólida mediante instrucción profesional.',
      val_2_t: 'Oportunidad',
      val_2_d: 'Ayudar a reducir las barreras económicas para la capacitación profesional.',
      val_3_t: 'Comunidad',
      val_3_d: 'Unir a personas y empresas con un propósito compartido.',
      val_4_t: 'Empoderamiento',
      val_4_d: 'Fomentar la confianza, la independencia y el crecimiento continuo.',
      edu_eyebrow: 'La Masterclass',
      edu_heading: 'Más Que Una Clase. Una Base Para el Futuro.',
      edu_sub: 'Cuatro personas seleccionadas participarán en la Masterclass de Extensiones de Pestañas de dos días de The Beauty Library Co., una experiencia educativa inmersiva diseñada para enseñar técnicas profesionales, fundamentos de la industria y negocios de belleza.',
      log_dates_l: 'Fechas',
      log_sched_l: 'Horario',
      log_sched_v: '9:00 AM – 5:00 PM Cada Día',
      log_loc_l: 'Ubicación',
      log_inst_l: 'Instrucción y Valor',
      log_inst_v: 'Inglés y Español · $998/lugar',
      curr_tech: 'Educación Técnica',
      curr_prof: 'Desarrollo Profesional',
      pkg_eyebrow: 'Paquete Completo',
      pkg_heading: 'Equipados Para Comenzar.',
      pkg_sub: 'Cada participante seleccionado recibe recursos educativos, suministros profesionales esenciales y orientación continua más allá del aula.',
      pkg_1_t: 'Masterclass de Extensiones de Pestañas (2 Días)',
      pkg_1_d: 'Instrucción profesional integral y práctica guiada.',
      pkg_2_t: 'Kit Inicial Profesional',
      pkg_2_d: 'Suministros esenciales de extensiones de pestañas para apoyar el aprendizaje y la práctica continua.',
      pkg_3_t: 'Manual Educativo de Capacitación',
      pkg_3_d: 'Una guía de referencia que los participantes pueden seguir utilizando después de clase.',
      pkg_4_t: 'Certificado de Finalización',
      pkg_4_d: 'Reconocimiento por completar satisfactoriamente el programa educativo.',
      pkg_5_t: 'Mentoría Continua',
      pkg_5_d: 'Orientación y apoyo más allá de la experiencia inicial de capacitación.',
      pkg_6_t: 'Almuerzo Incluido',
      pkg_6_d: 'Se proporcionará almuerzo durante ambos días de capacitación.',
      training_disclosure: '<strong>Divulgación de Capacitación:</strong> Un certificado de finalización no es una licencia profesional emitida por el estado. Los participantes son responsables de cumplir con los requisitos estatales y regulatorios aplicables antes de ofrecer servicios regulados de belleza.',
      nom_eyebrow: 'Nomina a Alguien Especial',
      nom_heading: '¿A Quién Le Darías un Nuevo Capítulo?',
      nom_p1: 'Piensa en alguien que haya expresado interés en la industria de la belleza. Alguien con ambición, determinación y ganas de aprender, pero que aún no ha tenido la oportunidad de acceder a capacitación profesional.',
      nom_p2: 'Buscamos personas que demuestren un interés genuino en la educación de belleza, disposición para aprender y compromiso para aprovechar al máximo esta oportunidad.',
      nom_micro: 'Las nominaciones son gratuitas. No se requiere compra ni contribución económica.',
      elig_heading: '¿Quién Es Elegible?',
      elig_sub: 'Los nominados deben cumplir con los siguientes criterios:',
      elig_1: 'Tener al menos 17 años de edad (se requiere consentimiento de padre o tutor legal para menores).',
      elig_2: 'Demostrar un interés genuino en seguir una educación profesional en belleza.',
      elig_3: 'Estar disponible para asistir ambos días de capacitación (26–27 de diciembre de 2026) en Duncanville, Texas.',
      elig_4: 'Estar dispuesto a participar plenamente en la experiencia educativa.',
      elig_5: 'Demostrar compromiso con el aprendizaje continuo y el desarrollo profesional.',
      elig_6: 'Contar con una modelo adecuada para la parte práctica correspondiente, sujeto a requisitos legales.',
      elig_note: 'Las nominaciones no se limitan a residentes de Duncanville o el área de Dallas–Fort Worth, siempre que el participante pueda asistir en persona. No se requiere compra, contribución ni seguidores en redes sociales.',
      steps_eyebrow: 'Cómo Funciona',
      steps_heading: 'Cuatro Pasos Sencillos Hacia un Nuevo Comienzo.',
      step_1_t: 'Envía una Nominación',
      step_1_d: 'Cuéntanos sobre alguien que creas que se beneficiaría de esta oportunidad educativa.',
      step_2_t: 'Revisión de Nominaciones',
      step_2_d: 'Las nominaciones elegibles serán revisadas mediante un proceso estructurado de selección.',
      step_3_t: 'Selección de Participantes',
      step_3_d: 'Las personas seleccionadas serán contactadas para confirmar elegibilidad, disponibilidad y participación.',
      step_4_t: 'Comienza un Nuevo Capítulo',
      step_4_d: 'Cuatro participantes confirmados asistirán a la experiencia educativa del 26 y 27 de diciembre.',
      steps_quote: '“Cada nominación representa la confianza de alguien en el potencial de otra persona. Gracias por tomarte el tiempo de compartir su historia.”',
      time_eyebrow: 'Calendario 2026',
      time_heading: 'Fechas Importantes',
      comm_eyebrow: 'Participación Comunitaria',
      comm_heading: 'Hay Más de Una Forma de Dar.',
      comm_sub: 'Ya sea nominando a alguien, haciendo una contribución financiera, compartiendo nuestra iniciativa o representando a un negocio interesado en apoyar la educación, tu participación importa.',
      way_1_t: 'Nominar',
      way_1_d: 'Ayúdanos a descubrir a alguien listo para desarrollar su potencial.',
      way_2_t: 'Contribuir',
      way_2_d: 'Ayuda a respaldar la experiencia educativa y sus recursos.',
      way_3_t: 'Asociarse',
      way_3_d: 'Únete como negocio o aliado de la industria de la belleza.',
      way_4_t: 'Compartir',
      way_4_d: 'Ayúdanos a dar a conocer The Giving Chapter a más personas.',
      contrib_eyebrow: 'Contribuciones Financieras Individuales',
      contrib_heading: 'Ayuda a Hacer Posible el Próximo Capítulo de Alguien.',
      contrib_sub: 'Tu contribución financiera ayuda a respaldar una experiencia educativa diseñada para brindar capacitación, suministros profesionales, materiales de aprendizaje y mentoría.',
      suggested_contrib: 'Contribución sugerida',
      contrib_disclosure: 'Los montos mostrados son contribuciones sugeridas para la iniciativa educativa en general. Las contribuciones no son donaciones caritativas deducibles de impuestos.',
      final_heading: 'Todo nuevo comienzo empieza en algún lugar.',
      final_lead: 'Juntos podemos ayudar a alguien a dar el primer paso hacia el futuro que ha imaginado para sí mismo. Gracias por ayudarnos a escribir este capítulo.'
    }
  };

  const englishCache = {};
  document.querySelectorAll('[data-i18n]').forEach((el) => {
    const key = el.getAttribute('data-i18n');
    englishCache[key] = el.innerHTML;
  });

  let currentLang = 'en';
  const langToggleBtn = document.getElementById('lang-toggle');

  if (langToggleBtn) {
    langToggleBtn.addEventListener('click', () => {
      currentLang = currentLang === 'en' ? 'es' : 'en';
      document.documentElement.lang = currentLang;
      langToggleBtn.textContent = currentLang === 'en' ? 'ESPAÑOL' : 'ENGLISH';

      document.querySelectorAll('[data-i18n]').forEach((el) => {
        const key = el.getAttribute('data-i18n');
        if (currentLang === 'es' && TRANSLATIONS.es[key]) {
          el.innerHTML = TRANSLATIONS.es[key];
        } else if (englishCache[key]) {
          el.innerHTML = englishCache[key];
        }
      });
    });
  }

  /* ------------------------------------------------------------------------
     3. Mobile Navigation Toggle
     ------------------------------------------------------------------------ */
  const navToggle = document.getElementById('nav-toggle');
  const primaryNav = document.getElementById('primary-nav');

  if (navToggle && primaryNav) {
    navToggle.addEventListener('click', () => {
      const isOpen = primaryNav.classList.toggle('open');
      navToggle.setAttribute('aria-expanded', String(isOpen));
    });

    primaryNav.querySelectorAll('a').forEach((link) => {
      link.addEventListener('click', () => {
        primaryNav.classList.remove('open');
        navToggle.setAttribute('aria-expanded', 'false');
      });
    });
  }

  /* ------------------------------------------------------------------------
     4. Accessible FAQ Accordion
     ------------------------------------------------------------------------ */
  const faqButtons = document.querySelectorAll('.faq-question');

  faqButtons.forEach((btn) => {
    btn.addEventListener('click', () => {
      const expanded = btn.getAttribute('aria-expanded') === 'true';
      const answer = btn.nextElementSibling;
      const icon = btn.querySelector('.faq-icon');

      faqButtons.forEach((otherBtn) => {
        if (otherBtn !== btn) {
          otherBtn.setAttribute('aria-expanded', 'false');
          otherBtn.nextElementSibling.hidden = true;
          const otherIcon = otherBtn.querySelector('.faq-icon');
          if (otherIcon) otherIcon.textContent = '+';
        }
      });

      btn.setAttribute('aria-expanded', String(!expanded));
      answer.hidden = expanded;
      if (icon) icon.textContent = expanded ? '+' : '−';
    });
  });

  /* ------------------------------------------------------------------------
     5. Copy Campaign Link for Instagram / Social Sharing
     ------------------------------------------------------------------------ */
  const copyLinkBtn = document.getElementById('copy-link-btn');
  const copyFeedback = document.getElementById('copy-feedback');

  if (copyLinkBtn && copyFeedback) {
    copyLinkBtn.addEventListener('click', async () => {
      try {
        await navigator.clipboard.writeText(CAMPAIGN_CONFIG.liveUrl);
        copyFeedback.textContent = 'Campaign link copied to clipboard: ' + CAMPAIGN_CONFIG.liveUrl;
      } catch (err) {
        copyFeedback.textContent = 'Share link: ' + CAMPAIGN_CONFIG.liveUrl;
      }
    });
  }

  /* ------------------------------------------------------------------------
     6. Partnership Inquiry Form Submission
     ------------------------------------------------------------------------ */
  const partnerForm = document.getElementById('partnership-form');
  const partnerFeedback = document.getElementById('partner-form-feedback');

  if (partnerForm && partnerFeedback) {
    partnerForm.addEventListener('submit', (e) => {
      e.preventDefault();

      if (!partnerForm.checkValidity()) {
        partnerForm.reportValidity();
        return;
      }

      trackEvent('partner_submit');

      partnerFeedback.hidden = false;
      partnerFeedback.innerHTML =
        '<strong>Thank you for your interest in supporting The Giving Chapter 2026.</strong> We appreciate your willingness to invest in education and opportunity. Our team will review your inquiry and follow up regarding potential partnership opportunities.';
      partnerForm.reset();
    });
  }

  /* ------------------------------------------------------------------------
     7. Official Disclosures Modal
     ------------------------------------------------------------------------ */
  const DISCLOSURES = {
    'rules-modal': {
      title: 'Official Nomination Rules (Working Summary)',
      body: `
        <p><strong>Eligibility:</strong> Nominees must be at least 17 years of age (parent or legal guardian consent required for minors), demonstrate genuine interest in professional beauty education, and be available to attend both training days in person in Duncanville, Texas on December 26–27, 2026.</p>
        <p><strong>No Purchase Necessary:</strong> Nominations are free. No purchase, financial contribution, social media following, or public post is required to nominate or be selected.</p>
        <p><strong>Selection:</strong> Eligible nominations are reviewed by a selection committee based on interest, commitment, and potential to benefit from the training—not popularity or financial support.</p>
      `
    },
    'privacy-modal': {
      title: 'Privacy Policy',
      body: `
        <p><strong>Use of Information:</strong> Information submitted through nomination and partnership inquiry forms is used solely to administer The Giving Chapter 2026, evaluate eligible nominations, and coordinate approved partnerships.</p>
        <p><strong>Confidentiality:</strong> Nomination responses remain private and accessible only to authorized campaign personnel. Personal stories, photographs, and recipient announcements are published only with explicit consent.</p>
      `
    },
    'contribution-modal': {
      title: 'Contribution Information',
      body: `
        <p><strong>Organizer Status:</strong> The Giving Chapter is a community-supported educational initiative organized by The Beauty Library Co., a private business in Duncanville, Texas. The Beauty Library Co. is not a 501(c)(3) nonprofit organization.</p>
        <p><strong>Tax Status:</strong> Financial and in-kind contributions are not tax-deductible charitable donations. Contributions support the educational experience, professional starter kits, training manuals, and program needs.</p>
      `
    },
    'training-modal': {
      title: 'Training & Licensing Disclosure',
      body: `
        <p><strong>Certificate of Completion:</strong> Upon completing the two-day Lash Extension Masterclass (16 scheduled program hours inclusive of breaks), recipients receive a Certificate of Completion from The Beauty Library Co.</p>
        <p><strong>State Licensing:</strong> A certificate of completion is not a state-issued professional license. Recipients are responsible for meeting applicable Texas or local licensing and regulatory requirements before providing regulated beauty services.</p>
      `
    }
  };

  const modal = document.getElementById('disclosure-modal');
  const modalTitle = document.getElementById('modal-title');
  const modalBody = document.getElementById('modal-body');
  const modalClose = document.getElementById('modal-close');

  document.querySelectorAll('[data-modal]').forEach((trigger) => {
    trigger.addEventListener('click', () => {
      const key = trigger.getAttribute('data-modal');
      const content = DISCLOSURES[key];
      if (content && modal) {
        modalTitle.textContent = content.title;
        modalBody.innerHTML = content.body;
        modal.hidden = false;
        modalClose.focus();
      }
    });
  });

  if (modalClose && modal) {
    modalClose.addEventListener('click', () => {
      modal.hidden = true;
    });

    modal.addEventListener('click', (e) => {
      if (e.target === modal) modal.hidden = true;
    });

    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape' && !modal.hidden) modal.hidden = true;
    });
  }

  /* ------------------------------------------------------------------------
     8. Privacy-Safe Analytics Event Helper (GA4 Ready)
     ------------------------------------------------------------------------ */
  function trackEvent(eventName) {
    if (typeof window.gtag === 'function') {
      window.gtag('event', eventName, {
        campaign: 'the_giving_chapter_2026'
      });
    }
  }

  trackEvent('giving_chapter_view');

  document.querySelectorAll('[data-track]').forEach((el) => {
    el.addEventListener('click', () => {
      const eventName = el.getAttribute('data-track');
      if (eventName) trackEvent(eventName);
    });
  });
});
