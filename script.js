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
    goFundMeUrl: '', // Paste verified GoFundMe URL here when ready
    organizerEmail: 'info@thebeautylibrary.co'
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
      lp_2: '<strong>Creatividad e Impresión:</strong> Servicios de impresión, manuales y
