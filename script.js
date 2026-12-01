/* ==========================================================================
   THE GIVING CHAPTER 2026 — INTERACTIVITY, DISCLOSURES & ANALYTICS HOOKS
   ========================================================================== */

document.addEventListener('DOMContentLoaded', () => {
  /* ------------------------------------------------------------------------
     1. Campaign Configuration
     ------------------------------------------------------------------------ */
  const CAMPAIGN_CONFIG = {
    liveUrl: 'https://noemiamador-git.github.io/TheGivingChapter/',
    nominationFormUrl: 'https://docs.google.com/forms/d/e/1FAIpQLSd7VlX6POgDmyRtLxlwVzLYF8PfAcGHtpQ_q79eINj1HEshtg/viewform?usp=header',
    goFundMeUrl: '', // Paste verified GoFundMe URL here when ready
    organizerEmail: 'hello@thebeautylibrary.co'
  };

  // Wire ALL nomination buttons/links across the page to the Google Form
  if (CAMPAIGN_CONFIG.nominationFormUrl) {
    document.querySelectorAll('[data-track="nominate_click"]').forEach((link) => {
      link.href = CAMPAIGN_CONFIG.nominationFormUrl;
      link.target = '_blank';
      link.rel = 'noopener noreferrer';
    });
  }

  // Wire GoFundMe CTA if configured
  const goFundMeBtn = document.getElementById('gofundme-cta-btn');
  if (goFundMeBtn && CAMPAIGN_CONFIG.goFundMeUrl) {
    goFundMeBtn.href = CAMPAIGN_CONFIG.goFundMeUrl;
    goFundMeBtn.target = '_blank';
    goFundMeBtn.rel = 'noopener noreferrer';
  }

  /* ------------------------------------------------------------------------
     2. Mobile Navigation Toggle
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
     3. Accessible FAQ Accordion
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
     4. Copy Campaign Link for Instagram / Social Sharing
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
     5. Partnership Inquiry Form Submission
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
     6. Official Disclosures Modal (Rules, Privacy, Contributions, Training)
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
     7. Privacy-Safe Analytics Event Helper (GA4 Ready)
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
