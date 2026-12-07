/* ==========================================================================
   22 MONTHS OF YOU & ME — Interactive Scrapbook Scripts
   ========================================================================== */

document.addEventListener('DOMContentLoaded', () => {
  initMobileNav();
  initAmbientFloatingDecor();
  initReasonsPage();
  initMemoriesLightbox();
  initOpenWhenLetters();
  initLetterWaxSeal();
  initExamEnvelope();
  initSurpriseGift();
});

/* 1. Mobile Navigation Drawer */
function initMobileNav() {
  const toggle = document.querySelector('.nav-toggle');
  const links = document.querySelector('.nav-links');
  if (!toggle || !links) return;

  toggle.addEventListener('click', () => {
    const isOpen = links.classList.toggle('open');
    toggle.setAttribute('aria-expanded', String(isOpen));
  });

  links.querySelectorAll('a').forEach((link) => {
    link.addEventListener('click', () => {
      links.classList.remove('open');
      toggle.setAttribute('aria-expanded', 'false');
    });
  });
}

/* 2. Gentle Floating Hearts & Sparkles Background */
function initAmbientFloatingDecor() {
  const layer = document.querySelector('.ambient-layer');
  if (!layer) return;

  const symbols = ['♡', '✦', '❀', '✧', '♥', '⋆'];
  const colors = ['#ff8fab', '#a2d2ff', '#cbb2fe', '#f4c95d', '#ffbfa0'];
  const count = 16;

  for (let i = 0; i < count; i++) {
    const el = document.createElement('span');
    el.className = 'floating-item';
    el.textContent = symbols[i % symbols.length];
    el.style.left = `${(i * 6.3 + Math.random() * 4) % 98}%`;
    el.style.fontSize = `${14 + (i % 4) * 5}px`;
    el.style.color = colors[i % colors.length];
    el.style.animationDuration = `${11 + (i % 6) * 2.5}s`;
    el.style.animationDelay = `${-(i * 1.4)}s`;
    layer.appendChild(el);
  }
}

/* 3. Confetti & Heart Burst Helper */
function launchPastelBurst(total = 38) {
  const shapes = ['♡', '♥', '✦', '❀', '★'];
  const colors = ['#ff8fab', '#ffb3c6', '#8ecae6', '#cbb2fe', '#ffe066', '#ffbfa0'];

  for (let i = 0; i < total; i++) {
    const piece = document.createElement('span');
    piece.className = 'confetti-piece';
    piece.textContent = shapes[i % shapes.length];
    piece.style.left = `${Math.random() * 100}vw`;
    piece.style.fontSize = `${14 + Math.random() * 14}px`;
    piece.style.color = colors[i % colors.length];
    piece.style.animationDuration = `${2.2 + Math.random() * 2}s`;
    piece.style.animationDelay = `${Math.random() * 0.4}s`;
    document.body.appendChild(piece);

    setTimeout(() => piece.remove(), 4600);
  }
}

/* 4. Page 3: 22 Reasons Flip Cards */
function initReasonsPage() {
  const cards = document.querySelectorAll('.reason-card');
  if (!cards.length) return;

  const countEl = document.getElementById('reasons-count');
  const progressFill = document.getElementById('reasons-progress');
  const banner = document.getElementById('all-opened-banner');
  const resetBtn = document.getElementById('reset-reasons-btn');
  const openAllBtn = document.getElementById('open-all-reasons-btn');
  let celebrated = false;

  function updateProgress() {
    const opened = document.querySelectorAll('.reason-card.is-flipped').length;
    if (countEl) countEl.textContent = `${opened} / ${cards.length} Reasons Opened ♡`;
    if (progressFill) progressFill.style.width = `${(opened / cards.length) * 100}%`;

    if (opened === cards.length && banner) {
      banner.classList.add('visible');
      if (!celebrated) {
        celebrated = true;
        launchPastelBurst(46);
      }
    } else if (banner) {
      banner.classList.remove('visible');
      celebrated = false;
    }
  }

  cards.forEach((card) => {
    card.addEventListener('click', () => {
      card.classList.toggle('is-flipped');
      const isFlipped = card.classList.contains('is-flipped');
      card.setAttribute('aria-pressed', String(isFlipped));
      updateProgress();
    });
  });

  if (openAllBtn) {
    openAllBtn.addEventListener('click', () => {
      cards.forEach((card) => {
        card.classList.add('is-flipped');
        card.setAttribute('aria-pressed', 'true');
      });
      updateProgress();
    });
  }

  if (resetBtn) {
    resetBtn.addEventListener('click', () => {
      cards.forEach((card) => {
        card.classList.remove('is-flipped');
        card.setAttribute('aria-pressed', 'false');
      });
      updateProgress();
    });
  }

  updateProgress();
}

/* 5. Page 4: Memories Lightbox & Graceful Missing-Photo Handler */
window.handleMissingPhoto = function handleMissingPhoto(imgEl) {
  const frame = imgEl.closest('.polaroid-frame');
  if (frame) {
    frame.classList.add('is-missing');
  }
};

function initMemoriesLightbox() {
  const modal = document.getElementById('lightbox-modal');
  const modalImg = document.getElementById('lightbox-img');
  const modalCaption = document.getElementById('lightbox-caption');
  const closeBtn = document.getElementById('lightbox-close');
  const cards = document.querySelectorAll('.polaroid-card[data-photo]');

  if (!modal || !cards.length) return;

  cards.forEach((card) => {
    card.addEventListener('click', () => {
      const frame = card.querySelector('.polaroid-frame');
      const img = card.querySelector('.polaroid-img');
      if (!img || (frame && frame.classList.contains('is-missing'))) return;

      modalImg.src = img.src;
      modalImg.alt = img.alt;
      modalCaption.textContent = card.dataset.caption || '';
      modal.classList.add('open');
      modal.setAttribute('aria-hidden', 'false');
    });
  });

  function closeModal() {
    modal.classList.remove('open');
    modal.setAttribute('aria-hidden', 'true');
  }

  if (closeBtn) closeBtn.addEventListener('click', closeModal);
  modal.addEventListener('click', (e) => {
    if (e.target === modal) closeModal();
  });
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && modal.classList.contains('open')) closeModal();
  });
}

/* 6. Page 5: Open When... Interactive Envelopes */
function initOpenWhenLetters() {
  const envelopes = document.querySelectorAll('.envelope-card');
  const modal = document.getElementById('letter-modal');
  const modalTitle = document.getElementById('letter-modal-title');
  const modalBody = document.getElementById('letter-modal-body');
  const closeBtn = document.getElementById('letter-modal-close');

  if (!envelopes.length || !modal) return;

  envelopes.forEach((env) => {
    env.addEventListener('click', () => {
      env.classList.add('is-open');
      launchPastelBurst(14);

      const templateId = env.dataset.letterTarget;
      const template = templateId ? document.getElementById(templateId) : null;

      modalTitle.textContent = env.dataset.letterTitle || 'A Little Letter ♡';
      modalBody.innerHTML = template ? template.innerHTML : '';

      setTimeout(() => {
        modal.classList.add('open');
        modal.setAttribute('aria-hidden', 'false');
      }, 260);
    });
  });

  function closeLetterModal() {
    modal.classList.remove('open');
    modal.setAttribute('aria-hidden', 'true');
  }

  if (closeBtn) closeBtn.addEventListener('click', closeLetterModal);
  modal.addEventListener('click', (e) => {
    if (e.target === modal) closeLetterModal();
  });
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && modal.classList.contains('open')) closeLetterModal();
  });
}

/* 7. Page 6: Wax Seal Heart Sparkle */
function initLetterWaxSeal() {
  const sealBtn = document.getElementById('wax-seal-btn');
  const sealStatus = document.getElementById('wax-seal-status');
  if (!sealBtn) return;

  sealBtn.addEventListener('click', () => {
    launchPastelBurst(20);
    if (sealStatus) {
      sealStatus.textContent = 'Sealed with all my heart ♡';
    }
  });
}

/* 8. Page 7: Exam Wishes Interactive Envelope */
function initExamEnvelope() {
  const trigger = document.getElementById('exam-envelope-trigger');
  const letter = document.getElementById('exam-letter-reveal');
  if (!trigger || !letter) return;

  trigger.addEventListener('click', () => {
    const isNowOpen = !letter.classList.contains('visible');
    letter.classList.toggle('visible', isNowOpen);
    trigger.setAttribute('aria-expanded', String(isNowOpen));

    const label = trigger.querySelector('.exam-trigger-label');
    if (label) {
      label.textContent = isNowOpen
        ? 'Letter Opened — Cheering for You Always! ♡'
        : 'Click to Open Your Exam Encouragement Letter ✉️';
    }

    if (isNowOpen) {
      launchPastelBurst(28);
      letter.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
    }
  });
}

/* 9. Page 8: Final Gift Box Unwrap */
function initSurpriseGift() {
  const giftBtn = document.getElementById('gift-box-btn');
  const giftHint = document.getElementById('gift-tap-hint');
  const messageCard = document.getElementById('surprise-message-card');
  const replayBtn = document.getElementById('replay-surprise-btn');

  if (!giftBtn || !messageCard) return;

  function openGift() {
    if (giftBtn.classList.contains('opened')) return;
    giftBtn.classList.add('opened');
    giftBtn.setAttribute('aria-expanded', 'true');
    if (giftHint) giftHint.textContent = 'Surprise Unwrapped! ♡';
    launchPastelBurst(60);

    setTimeout(() => {
      messageCard.classList.add('visible');
    }, 380);
  }

  giftBtn.addEventListener('click', openGift);

  if (replayBtn) {
    replayBtn.addEventListener('click', () => {
      giftBtn.classList.remove('opened');
      giftBtn.setAttribute('aria-expanded', 'false');
      messageCard.classList.remove('visible');
      if (giftHint) giftHint.textContent = 'Tap the gift box to open your surprise ♡';
    });
  }
}
