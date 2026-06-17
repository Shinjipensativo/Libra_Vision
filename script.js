// ============================================
//  LIBRASCONECTA — JavaScript
// ============================================

// ---- NAV scroll effect ----
const nav = document.getElementById('nav');
window.addEventListener('scroll', () => {
  nav.classList.toggle('scrolled', window.scrollY > 40);
});

// ---- Mobile hamburger ----
const hamburger = document.getElementById('hamburger');
const mobileMenu = document.getElementById('mobileMenu');
hamburger.addEventListener('click', () => {
  mobileMenu.classList.toggle('open');
});

// ---- Hero phone animation ----
const words = ['EU TE AMO', 'OLÁ!', 'OBRIGADO', 'BOM DIA', 'AMIGOS'];
let wordIdx = 0;
setInterval(() => {
  wordIdx = (wordIdx + 1) % words.length;
  const el = document.getElementById('trWord');
  if (el) {
    el.style.opacity = '0';
    setTimeout(() => {
      el.textContent = words[wordIdx];
      el.style.opacity = '1';
    }, 300);
  }
}, 2500);

// ---- Hand sign cycling ----
const signs = ['sign0', 'sign1', 'sign2', 'sign3', 'sign4'];
let signIdx = 0;
setInterval(() => {
  document.getElementById(signs[signIdx])?.classList.remove('active');
  signIdx = (signIdx + 1) % signs.length;
  document.getElementById(signs[signIdx])?.classList.add('active');
}, 1500);

// ---- Camera demo output cycling ----
const outputPhrases = [
  'Olá, tudo bem?',
  'Bom dia!',
  'Obrigado',
  'Eu te amo',
  'Como você está?',
  'Por favor',
];
let phraseIdx = 0;
setInterval(() => {
  phraseIdx = (phraseIdx + 1) % outputPhrases.length;
  const el = document.getElementById('outputText');
  if (el) {
    el.style.opacity = '0';
    setTimeout(() => {
      el.textContent = outputPhrases[phraseIdx];
      el.style.opacity = '1';
    }, 250);
  }
}, 3000);

// ---- Avatar switcher ----
function changeAvatar(emoji, name, speech) {
  const face = document.getElementById('avatarFace');
  const speechEl = document.getElementById('avatarSpeech');
  const card = document.getElementById('avatarCard');

  card.style.opacity = '0';
  card.style.transform = 'scale(0.95)';

  setTimeout(() => {
    if (face) face.textContent = emoji;
    const nameEl = face?.nextElementSibling;
    if (nameEl) nameEl.textContent = name;
    if (speechEl) speechEl.textContent = speech;
    card.style.opacity = '1';
    card.style.transform = 'scale(1)';
  }, 250);

  document.querySelectorAll('.avatar-btn').forEach(btn => {
    btn.classList.toggle('active', btn.textContent.trim() === emoji);
  });
}

// Smooth avatar transition
document.getElementById('avatarCard').style.transition = 'opacity 0.25s ease, transform 0.25s ease';

// ---- Game logic ----
let gameAnswered = false;
function selectAnswer(btn, isCorrect) {
  if (gameAnswered) return;
  gameAnswered = true;

  const feedback = document.getElementById('gameFeedback');

  if (isCorrect) {
    btn.classList.add('correct-answer');
    feedback.textContent = '🎉 Muito bem! Você acertou!';
    feedback.style.color = '#059669';
  } else {
    btn.classList.add('wrong-answer');
    feedback.textContent = '❌ Quase! A resposta é "EU TE AMO"';
    feedback.style.color = '#EF4444';
    document.querySelectorAll('.game-opt').forEach(b => {
      if (b.textContent === 'EU TE AMO') b.classList.add('correct-answer');
    });
  }

  setTimeout(() => {
    document.querySelectorAll('.game-opt').forEach(b => {
      b.classList.remove('correct-answer', 'wrong-answer');
    });
    if (feedback) feedback.textContent = '';
    gameAnswered = false;
  }, 2800);
}

// ---- Demo translator ----
const librasDictionary = {
  'olá': { signs: '👋', translation: 'OLÁR' },
  'ola': { signs: '👋', translation: 'OLÁ' },
  'bom dia': { signs: '🌞✋', translation: 'BOM DIA' },
  'boa tarde': { signs: '🌇✋', translation: 'BOA TARDE' },
  'boa noite': { signs: '🌙✋', translation: 'BOA NOITE' },
  'obrigado': { signs: '🙏', translation: 'OBRIGADO' },
  'obrigada': { signs: '🙏', translation: 'OBRIGADA' },
  'eu te amo': { signs: '🤟', translation: 'EU TE AMO' },
  'eu': { signs: '👤', translation: 'EU' },
  'você': { signs: '👉', translation: 'VOCÊ' },
  'sim': { signs: '👍', translation: 'SIM' },
  'não': { signs: '👎', translation: 'NÃO' },
  'ajuda': { signs: '🆘', translation: 'AJUDA / SOCORRO' },
  'por favor': { signs: '🙏', translation: 'POR FAVOR' },
  'onde': { signs: '🤷', translation: 'ONDE' },
  'como': { signs: '🤷‍♂️', translation: 'COMO' },
  'quando': { signs: '⏰', translation: 'QUANDO' },
  'casa': { signs: '🏠', translation: 'CASA' },
  'escola': { signs: '🏫', translation: 'ESCOLA' },
  'comida': { signs: '🍽️', translation: 'COMIDA' },
  'água': { signs: '💧', translation: 'ÁGUA' },
  'amigo': { signs: '🤝', translation: 'AMIGO' },
  'família': { signs: '👨‍👩‍👧', translation: 'FAMÍLIA' },
  'trabalho': { signs: '💼', translation: 'TRABALHO' },
};

function translateDemo() {
  const input = document.getElementById('demoInput').value.trim().toLowerCase();
  const output = document.getElementById('demoOutput');

  if (!input) {
    output.innerHTML = `<div class="demo-placeholder">
      <span class="demo-placeholder-icon">⚠️</span>
      <span>Digite algo para traduzir</span>
    </div>`;
    return;
  }

  // Find best match
  let matched = null;
  let matchedKey = '';
  for (const key of Object.keys(librasDictionary).sort((a,b) => b.length - a.length)) {
    if (input.includes(key)) {
      matched = librasDictionary[key];
      matchedKey = key;
      break;
    }
  }

  // Build output
  let signsDisplay = '';
  let resultLabel = '';

  if (matched) {
    signsDisplay = matched.signs;
    resultLabel = matched.translation;
  } else {
    // Spell it out
    const letters = input.toUpperCase().slice(0, 10).split('');
    signsDisplay = '🤟';
    resultLabel = input.toUpperCase();
  }

  output.innerHTML = `
    <div class="demo-result">
      <div class="demo-result-signs">${signsDisplay}</div>
      <div class="demo-result-text">${resultLabel}</div>
      <div class="demo-result-sub">Sinal em Libras detectado</div>
    </div>
  `;
}

function setDemo(text) {
  const input = document.getElementById('demoInput');
  if (input) {
    input.value = text;
    translateDemo();
  }
}

// Allow Enter key to translate
document.getElementById('demoInput')?.addEventListener('keydown', e => {
  if (e.key === 'Enter' && !e.shiftKey) {
    e.preventDefault();
    translateDemo();
  }
});

// ---- Scroll reveal ----
const revealEls = document.querySelectorAll(
  '.feature-card, .impact-card, .course-item, .module-section .split-text, .module-section .split-visual'
);
revealEls.forEach(el => el.classList.add('reveal'));

const revealObserver = new IntersectionObserver(entries => {
  entries.forEach((entry, i) => {
    if (entry.isIntersecting) {
      setTimeout(() => entry.target.classList.add('visible'), i * 80);
      revealObserver.unobserve(entry.target);
    }
  });
}, { threshold: 0.1 });

revealEls.forEach(el => revealObserver.observe(el));

// ---- Smooth scroll for anchor links ----
document.querySelectorAll('a[href^="#"]').forEach(a => {
  a.addEventListener('click', e => {
    const target = document.querySelector(a.getAttribute('href'));
    if (target) {
      e.preventDefault();
      mobileMenu.classList.remove('open');
      target.scrollIntoView({ behavior: 'smooth' });
    }
  });
});

console.log('🤟 LibrasConecta — Projeto Liga Jovem carregado com sucesso!');
