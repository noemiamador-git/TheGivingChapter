/* ==========================================================================
   THE GIVING CHAPTER 2026 — INTERACTIVITY, FULL EN/ES TOGGLE & DISCLOSURES
   ========================================================================== */

document.addEventListener('DOMContentLoaded', () => {
  /* ------------------------------------------------------------------------
     1. Campaign Configuration
     ------------------------------------------------------------------------ */
  const CAMPAIGN_CONFIG = {
    liveUrl: 'https://noemiamador-git.github.io/TheGivingChapter/',
    nominationFormUrl: 'https://docs.google.com/forms/d/e/1FAIpQLSf1wAwi1X_O9ckcmx0PnGohTJe2BMdwKEdSWVtlfBAkdRiOxw/viewform',
    goFundMeUrl: 'https://www.gofundme.com/f/the-giving-chapter-invest-in-4-future-lash-artists?attribution_id=sl:3c48fccd-78b9-4c56-b608-15dbeac2d77b&ts=1796244956&utm_campaign=natman_today_preferred_share_modal_ios&utm_medium=customer&utm_source=copy_link&video_sharing=enabled',
    organizerEmail: 'info@thebeautylibrary.co'
  };

  // Wire ALL nomination buttons/links to the Google Form
  if (CAMPAIGN_CONFIG.nominationFormUrl) {
    document.querySelectorAll('[data-track="nominate_click"]').forEach((link) => {
      link.href = CAMPAIGN_CONFIG.nominationFormUrl;
      link.target = '_blank';
      link.rel = 'noopener noreferrer';
    });
  }

  // Wire ALL contribution buttons/links ("Support the Initiative" & "Make a Contribution") to GoFundMe
  if (CAMPAIGN_CONFIG.goFundMeUrl) {
    document.querySelectorAll('[data-track="contribute_click"]').forEach((link) => {
      link.href = CAMPAIGN_CONFIG.goFundMeUrl;
      link.target = '_blank';
      link.rel = 'noopener noreferrer';
    });
  }

  /* ------------------------------------------------------------------------
     2. Complete English / Spanish Translations
     ------------------------------------------------------------------------ */
  const TRANSLATIONS = {
    es: {
      skip_link: 'Saltar al contenido principal',
      nav_about: 'Acerca de',
      nav_nominate: 'Nominar',
      nav_support: 'Apoyar',
      nav_partner: 'Aliados',
      nav_faqs: 'Preguntas',
      cta_nominate: 'Nominar a Alguien',
      cta_nominate_arrow: 'Nominar a Alguien →',
      cta_support: 'Apoyar la Iniciativa',
      cta_partner: 'Conviértete en Aliado de Campaña →',
      cta_partner_plain: 'Conviértete en Aliado de Campaña',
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
      tech_1: 'Extensiones de pestañas clásicas',
      tech_2: 'Clásicas 2.0 / Efecto húmedo (Wet Set)',
      tech_3: 'Técnicas híbridas',
      tech_4: 'Fundamentos de volumen',
      tech_5: 'Fundamentos de mega volumen',
      tech_6: 'Mapeo y diseño de pestañas',
      tech_7: 'Aislamiento y colocación',
      tech_8: 'Adhesivo y retención',
      tech_9: 'Sanitización y seguridad',

      curr_prof: 'Desarrollo Profesional',
      prof_1: 'Consultas con clientes',
      prof_2: 'Experiencia del cliente',
      prof_3: 'Estándares profesionales',
      prof_4: 'Fundamentos de precios',
      prof_5: 'Emprendimiento en belleza',
      prof_6: 'Crecimiento profesional continuo',
      prof_7: 'Fundamentos de retención de clientes',
      prof_8: 'Responsabilidad profesional',
      prof_9: 'Expectativas de la industria',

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
      t_date_1: '1 de diciembre de 2026',
      t_title_1: 'Presentación de la Campaña',
      t_desc_1: 'Presentamos The Giving Chapter a la comunidad.',
      t_date_2: '3 de diciembre de 2026',
      t_title_2: 'Apertura de Nominaciones',
      t_desc_2: 'Comenzamos a recibir nominaciones elegibles de terceros.',
      t_date_3: '13 de diciembre de 2026',
      t_title_3: 'Cierre de Nominaciones',
      t_desc_3: 'Fecha límite de envío: 11:59 PM Hora Central.',
      t_date_4: '14–15 de diciembre de 2026',
      t_title_4: 'Revisión del Comité de Selección',
      t_desc_4: 'Las nominaciones elegibles se evalúan mediante nuestra rúbrica estructurada.',
      t_date_5: '16 de diciembre de 2026',
      t_title_5: 'Notificación a Participantes',
      t_desc_5: 'Las personas seleccionadas reciben notificaciones condicionales.',
      t_date_6: '19 de diciembre de 2026',
      t_title_6: 'Anuncio de Participantes',
      t_desc_6: 'Los participantes confirmados pueden ser presentados con su autorización.',
      t_date_7: '26–27 de diciembre de 2026',
      t_title_7: 'Masterclass The Giving Chapter',
      t_desc_7: 'Cuatro participantes asisten al programa educativo de dos días en Duncanville, TX.',
      t_date_8: 'Después de la Capacitación',
      t_title_8: 'Resumen de Impacto Comunitario',
      t_desc_8: 'Compartimos los resultados de la campaña y reconocemos a quienes la hicieron posible.',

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

      prog_eyebrow: 'Progreso de la Campaña',
      prog_heading: 'Cada Contribución Cuenta',
      prog_sub: 'Sigue nuestro progreso mientras trabajamos para crear una experiencia educativa significativa para cuatro futuros profesionales de la belleza.',
      prog_val_1: 'Total verificado pendiente',
      prog_lbl_1: 'Fondos Recaudados',
      prog_lbl_2: 'Colaboradores Comunitarios',
      prog_lbl_3: 'Aliados Confirmados',
      prog_note: 'Los totales en vivo se actualizan a partir de registros verificados de la campaña. Las contribuciones financieras y los apoyos en especie se registran por separado.',

      part_eyebrow: 'Alianzas de Marca y Comunidad',
      part_heading: 'Invierte en Educación. Impulsa el Potencial.',
      part_sub: 'A través de contribuciones financieras, productos profesionales y servicios en especie, marcas de belleza y negocios locales pueden ayudar a crear una experiencia educativa significativa para cuatro futuros profesionales.',
      brand_part_title: 'Alianzas con Marcas de la Industria de la Belleza',
      brand_part_sub: 'Acerca a futuros artistas de pestañas las herramientas y recursos profesionales que necesitan para seguir desarrollando sus habilidades:',
      bp_1: '<strong>Productos Profesionales:</strong> Blísters de pestañas, adhesivos, pinzas',
      bp_2: '<strong>Suministros de Práctica:</strong> Materiales de entrenamiento y desechables',
      bp_3: '<strong>Equipo:</strong> Iluminación profesional y accesorios',
      bp_4: '<strong>Recursos Educativos:</strong> Materiales de aprendizaje y guías de la industria',
      bp_5: '<strong>Apoyo Financiero:</strong> Contribuciones para la experiencia educativa',

      local_part_title: 'Alianzas con Negocios Locales y Comunidad',
      local_part_sub: 'Las comunidades fuertes se construyen con personas y negocios dispuestos a invertir unos en otros:',
      lp_1: '<strong>Hospitalidad:</strong> Almuerzos para los participantes durante la capacitación',
      lp_2: '<strong>Creatividad e Impresión:</strong> Servicios de impresión, manuales y fotografía de campaña',
      lp_3: '<strong>Suministros y Recursos:</strong> Materiales educativos y obsequios para participantes',
      lp_4: '<strong>Difusión y Apoyo Financiero:</strong> Difusión comunitaria o respaldo económico',

      callout_part_title: 'Sé Parte de la Comunidad Detrás de Este Capítulo.',
      callout_part_sub: 'Únete a nosotros para crear oportunidades educativas para la próxima generación de profesionales de la belleza.',

      form_eyebrow: 'Solicitud de Alianza',
      form_heading: 'Creemos Juntos una Oportunidad.',
      form_sub: 'Comparte un poco de información sobre ti o tu negocio para explorar cómo te gustaría apoyar esta iniciativa.',
      lbl_name: 'Nombre de Contacto <span aria-hidden="true">*</span>',
      lbl_org: 'Nombre del Negocio u Organización <span aria-hidden="true">*</span>',
      lbl_email: 'Correo Electrónico <span aria-hidden="true">*</span>',
      lbl_phone: 'Teléfono (Opcional)',
      lbl_web: 'Sitio Web o Redes Sociales (Opcional)',
      ph_web: 'https:// o @usuario',
      lbl_interest: 'Tipo de Alianza de Interés <span aria-hidden="true">*</span>',
      opt_default: 'Selecciona una opción...',
      opt_1: 'Apoyo financiero',
      opt_2: 'Productos profesionales de belleza',
      opt_3: 'Equipo o suministros',
      opt_4: 'Alimentos u hospitalidad',
      opt_5: 'Servicios profesionales',
      opt_6: 'Difusión comunitaria',
      opt_7: 'Otro',
      lbl_contrib: 'Contribución Propuesta (Opcional)',
      ph_contrib: 'ej., 4 kits iniciales, almuerzo para 1 día o contribución de $500',
      lbl_notes: 'Información Adicional',
      lbl_privacy: 'Reconozco la <button type="button" class="inline-modal-trigger" data-modal="privacy-modal">Política de Privacidad</button> y entiendo que enviar esta solicitud no confirma automáticamente el patrocinio ni el reconocimiento público. <span aria-hidden="true">*</span>',
      btn_submit_partner: 'Enviar Solicitud de Alianza',

      sel_eyebrow: 'Integridad e Imparcialidad',
      sel_heading: 'Un Proceso de Selección Cuidadoso e Intencional.',
      sel_sub: 'The Giving Chapter se compromete a brindar una experiencia de nominación justa, respetuosa y transparente.',
      sel_p1: 'Las nominaciones elegibles son evaluadas por nuestro comité de selección—encabezado por la Fundadora y Educadora Principal <strong>Christine Rangel</strong> junto con evaluadores independientes—mediante un proceso estructurado que considera el interés, motivación, compromiso y potencial de cada nominado.',
      sel_p2: '<strong>El proceso de selección está diseñado para priorizar el potencial individual por encima de la popularidad, presencia en redes sociales o contribuciones financieras.</strong>',

      faq_eyebrow: 'Preguntas y Respuestas',
      faq_heading: 'Todo Lo Que Necesitas Saber.',
      faq_q1: '¿Qué es The Giving Chapter?',
      faq_a1: 'The Giving Chapter es una iniciativa educativa anual respaldada por la comunidad y organizada por The Beauty Library Co. para ayudar a futuros profesionales de la belleza a acceder a capacitación profesional, recursos educativos y mentoría.',
      faq_q2: '¿Cuántos participantes serán seleccionados y qué incluye?',
      faq_a2: 'Se seleccionarán cuatro participantes para la campaña 2026. Cada participante recibe matrícula gratuita para la Masterclass de Extensiones de Pestañas de dos días (valor de $998 por lugar), un kit inicial profesional, manual educativo de capacitación, certificado de finalización, mentoría continua y almuerzo durante ambos días.',
      faq_q3: '¿Tiene algún costo enviar una nominación?',
      faq_a3: 'No. Las nominaciones son completamente gratuitas. No se requiere compra, contribución económica ni seguidores en redes sociales para nominar a alguien o ser seleccionado.',
      faq_q4: '¿Se requiere experiencia previa en pestañas?',
      faq_a4: 'No se requiere experiencia previa en extensiones de pestañas. La masterclass de dos días cubre desde técnicas fundamentales hasta avanzadas, sanitización, seguridad y emprendimiento en belleza.',
      faq_q5: '¿Los participantes deben vivir en Duncanville?',
      faq_a5: 'Las nominaciones no se limitan a residentes de Duncanville o el área de Dallas–Fort Worth; sin embargo, los participantes deben poder asistir en persona ambos días de capacitación en Duncanville, Texas el 26 y 27 de diciembre de 2026.',
      faq_q6: '¿La capacitación está disponible en español?',
      faq_a6: 'Sí. La instrucción está disponible tanto en inglés como en español.',
      faq_q7: '¿Hacer una contribución aumenta las probabilidades de que alguien sea seleccionado?',
      faq_a7: 'No. Las contribuciones financieras y patrocinios no influyen en las decisiones de selección. Las nominaciones se evalúan de manera independiente según el interés, compromiso y potencial de cada nominado.',
      faq_q8: '¿La capacitación otorga una licencia profesional estatal?',
      faq_a8: 'No. Los participantes reciben un Certificado de Finalización que reconoce su participación en el programa educativo, el cual no es una licencia profesional emitida por el estado. Los participantes son responsables de cumplir con los requisitos estatales y regulatorios aplicables antes de ofrecer servicios regulados de belleza.',
      faq_q9: '¿Las contribuciones financieras son deducibles de impuestos?',
      faq_a9: 'No. The Giving Chapter es una iniciativa educativa respaldada por la comunidad y organizada por The Beauty Library Co., y las contribuciones no son donaciones caritativas deducibles de impuestos.',

      acc_eyebrow: 'Responsabilidad',
      acc_heading: 'Dando Con Propósito y Transparencia.',
      acc_sub: 'The Giving Chapter es organizado por The Beauty Library Co. con el propósito de crear acceso a la educación profesional en belleza. Después de la capacitación de diciembre de 2026, publicaremos un resumen de impacto comunitario compartiendo resultados y reconociendo a quienes lo hicieron posible.',
      disc_rules: 'Reglas Oficiales de Nominación',
      disc_privacy: 'Política de Privacidad',
      disc_contrib: 'Información de Contribuciones',
      disc_training: 'Divulgación de Capacitación',

      share_heading: 'Comparte The Giving Chapter',
      share_sub: 'Ayúdanos a llegar a alguien listo para su próximo capítulo.',
      btn_copy: 'Copiar Enlace para Instagram',
      btn_fb: 'Compartir en Facebook',
      btn_sms: 'Compartir por Mensaje',
      btn_email: 'Compartir por Correo',

      final_heading: 'Todo nuevo comienzo empieza en algún lugar.',
      final_lead: 'Juntos podemos ayudar a alguien a dar el primer paso hacia el futuro que ha imaginado para sí mismo. Gracias por ayudarnos a escribir este capítulo.',

      footer_sub: 'Una iniciativa educativa presentada por <strong>The Beauty Library Co.</strong><br />Duncanville, Texas',
      foot_about: 'Acerca de la Iniciativa',
      foot_contrib: 'Contribuir',
      foot_part: 'Alianzas',
      foot_rules: 'Reglas Oficiales',
      foot_contact: 'Contacto',
      foot_copy: '© 2026 The Beauty Library Co. Todos los derechos reservados.'
    }
  };

  const englishCache = {};
  document.querySelectorAll('[data-i18n]').forEach((el) => {
    const key = el.getAttribute('data-i18n');
    englishCache[key] = el.innerHTML;
  });

  const englishPlaceholderCache = {};
  document.querySelectorAll('[data-i18n-placeholder]').forEach((el) => {
    const key = el.getAttribute('data-i18n-placeholder');
    englishPlaceholderCache[key] = el.getAttribute('placeholder');
  });

  let currentLang = 'en';
  const langToggleBtn = document.getElementById('lang-toggle');

  function bindModalTriggers() {
    document.querySelectorAll('[data-modal]').forEach((trigger) => {
      if (trigger.dataset.modalBound) return;
      trigger.dataset.modalBound = 'true';
      trigger.addEventListener('click', () => {
        const key = trigger.getAttribute('data-modal');
        const langSet = DISCLOSURES[currentLang] || DISCLOSURES.en;
        const content = langSet[key];
        if (content && modal) {
          modalTitle.textContent = content.title;
          modalBody.innerHTML = content.body;
          modal.hidden = false;
          modalClose.focus();
        }
      });
    });
  }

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

      document.querySelectorAll('[data-i18n-placeholder]').forEach((el) => {
        const key = el.getAttribute('data-i18n-placeholder');
        if (currentLang === 'es' && TRANSLATIONS.es[key]) {
          el.setAttribute('placeholder', TRANSLATIONS.es[key]);
        } else if (englishPlaceholderCache[key]) {
          el.setAttribute('placeholder', englishPlaceholderCache[key]);
        }
      });

      bindModalTriggers();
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
        copyFeedback.textContent =
          currentLang === 'es'
            ? 'Enlace copiado al portapapeles: ' + CAMPAIGN_CONFIG.liveUrl
            : 'Campaign link copied to clipboard: ' + CAMPAIGN_CONFIG.liveUrl;
      } catch (err) {
        copyFeedback.textContent =
          (currentLang === 'es' ? 'Enlace para compartir: ' : 'Share link: ') + CAMPAIGN_CONFIG.liveUrl;
      }
    });
  }

  /* ------------------------------------------------------------------------
     6. Partnership Inquiry Form -> Opens Pre-filled Email to info@thebeautylibrary.co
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

      const contactName = document.getElementById('partner-name').value.trim();
      const orgName = document.getElementById('partner-org').value.trim();
      const email = document.getElementById('partner-email').value.trim();
      const phone = document.getElementById('partner-phone').value.trim() || 'N/A';
      const website = document.getElementById('partner-web').value.trim() || 'N/A';
      const interest = document.getElementById('partner-interest').value;
      const contribution = document.getElementById('partner-contribution').value.trim() || 'N/A';
      const notes = document.getElementById('partner-notes').value.trim() || 'N/A';

      const subject = encodeURIComponent(
        `The Giving Chapter 2026 Partnership Inquiry — ${orgName}`
      );
      const body = encodeURIComponent(
        `Hello The Beauty Library Co. Team,\n\n` +
        `I would like to submit a partnership inquiry for The Giving Chapter 2026:\n\n` +
        `• Contact Name: ${contactName}\n` +
        `• Business / Organization: ${orgName}\n` +
        `• Email: ${email}\n` +
        `• Phone: ${phone}\n` +
        `• Website / Social Media: ${website}\n` +
        `• Partnership Interest: ${interest}\n` +
        `• Proposed Contribution: ${contribution}\n` +
        `• Additional Information: ${notes}\n\n` +
        `Thank you!`
      );

      trackEvent('partner_submit');

      window.location.href = `mailto:${CAMPAIGN_CONFIG.organizerEmail}?subject=${subject}&body=${body}`;

      partnerFeedback.hidden = false;
      partnerFeedback.innerHTML =
        currentLang === 'es'
          ? `<strong>Abriendo tu correo hacia ${CAMPAIGN_CONFIG.organizerEmail}...</strong> Si tu aplicación de correo no se abrió automáticamente, escríbenos directamente a <a href="mailto:${CAMPAIGN_CONFIG.organizerEmail}">${CAMPAIGN_CONFIG.organizerEmail}</a>.`
          : `<strong>Opening your email to ${CAMPAIGN_CONFIG.organizerEmail}...</strong> If your email app did not open automatically, please email us directly at <a href="mailto:${CAMPAIGN_CONFIG.organizerEmail}">${CAMPAIGN_CONFIG.organizerEmail}</a>.`;
    });
  }

  /* ------------------------------------------------------------------------
     7. Official Disclosures Modal (Bilingual EN & ES)
     ------------------------------------------------------------------------ */
  const DISCLOSURES = {
    en: {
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
    },
    es: {
      'rules-modal': {
        title: 'Reglas Oficiales de Nominación (Resumen)',
        body: `
          <p><strong>Elegibilidad:</strong> Los nominados deben tener al menos 17 años de edad (se requiere consentimiento de padre o tutor legal para menores), demostrar interés genuino en la educación profesional en belleza y estar disponibles para asistir en persona ambos días de capacitación en Duncanville, Texas el 26 y 27 de diciembre de 2026.</p>
          <p><strong>Sin Requisito de Compra:</strong> Las nominaciones son gratuitas. No se requiere compra, contribución financiera, seguidores ni publicaciones en redes sociales para nominar o ser seleccionado.</p>
          <p><strong>Selección:</strong> Las nominaciones elegibles son evaluadas por un comité de selección según el interés, compromiso y potencial de cada nominado, no por popularidad ni apoyo financiero.</p>
        `
      },
      'privacy-modal': {
        title: 'Política de Privacidad',
        body: `
          <p><strong>Uso de la Información:</strong> La información enviada mediante los formularios de nominación y solicitud de alianza se utiliza únicamente para administrar The Giving Chapter 2026, evaluar nominaciones elegibles y coordinar alianzas aprobadas.</p>
          <p><strong>Confidencialidad:</strong> Las respuestas de nominación son privadas y solo tiene acceso el personal autorizado de la campaña. Las historias personales, fotografías y anuncios se publican únicamente con consentimiento explícito.</p>
        `
      },
      'contribution-modal': {
        title: 'Información de Contribuciones',
        body: `
          <p><strong>Estatus del Organizador:</strong> The Giving Chapter es una iniciativa educativa respaldada por la comunidad y organizada por The Beauty Library Co., una empresa privada en Duncanville, Texas. The Beauty Library Co. no es una organización sin fines de lucro 501(c)(3).</p>
          <p><strong>Estatus Fiscal:</strong> Las contribuciones financieras y en especie no son donaciones caritativas deducibles de impuestos. Las contribuciones apoyan la experiencia educativa, kits iniciales profesionales, manuales y necesidades del programa.</p>
        `
      },
      'training-modal': {
        title: 'Divulgación de Capacitación y Licencias',
        body: `
          <p><strong>Certificado de Finalización:</strong> Al completar la Masterclass de Extensiones de Pestañas de dos días (16 horas programadas incluyendo descansos), los participantes reciben un Certificado de Finalización de The Beauty Library Co.</p>
          <p><strong>Licencia Estatal:</strong> Un certificado de finalización no es una licencia profesional emitida por el estado. Los participantes son responsables de cumplir con los requisitos estatales y regulatorios aplicables antes de ofrecer servicios regulados de belleza.</p>
        `
      }
    }
  };

  const modal = document.getElementById('disclosure-modal');
  const modalTitle = document.getElementById('modal-title');
  const modalBody = document.getElementById('modal-body');
  const modalClose = document.getElementById('modal-close');

  bindModalTriggers();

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
