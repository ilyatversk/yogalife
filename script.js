document.addEventListener('DOMContentLoaded', () => {

  let cartCount = 0;
  const cartCountEl = document.querySelector('.cart-count');
  const bookButtons = document.querySelectorAll('.btn-book, .card__btn--book');
  
  bookButtons.forEach(btn => {
    btn.addEventListener('click', (e) => {
      e.preventDefault();
      const card = btn.closest('.card') || btn.closest('.product__info');
      const title = card?.querySelector('.card__title, h1')?.textContent || 'Занятие';
      
      console.log(`✅ ${title} добавлено в расписание`);
      alert(`✨ "${title}" добавлено в ваше расписание!`);
      
      cartCount++;
      if (cartCountEl) {
        cartCountEl.textContent = cartCount;
        cartCountEl.style.transform = 'scale(1.3)';
        setTimeout(() => cartCountEl.style.transform = 'scale(1)', 200);
      }
    });
  });

  const yearEl = document.querySelector('.current-year');
  if (yearEl) {
    yearEl.textContent = new Date().getFullYear();
  }

  const burger = document.querySelector('.burger');
  const nav = document.querySelector('.nav');
  
  if (burger && nav) {
    burger.addEventListener('click', () => {
      burger.classList.toggle('active');
      nav.classList.toggle('active');
    });

    document.querySelectorAll('.nav-link').forEach(link => {
      link.addEventListener('click', () => {
        if (nav.classList.contains('active')) {
          burger.classList.remove('active');
          nav.classList.remove('active');
        }
      });
    });
  }

  const tabBtns = document.querySelectorAll('.tab-btn');
  const tabContents = document.querySelectorAll('.tab-content');
  
  tabBtns.forEach(btn => {
    btn.addEventListener('click', () => {
      const target = btn.dataset.tab;

      tabBtns.forEach(b => b.classList.remove('active'));
      btn.classList.add('active');

      tabContents.forEach(content => {
        content.classList.remove('active');
        if (content.dataset.tab === target) {
          content.classList.add('active');
        }
      });
    });
  });

  initMeditationTimer();

  initCatalogFilter();

  setActiveNavLink();
});

function initMeditationTimer() {
  const timerDisplay = document.querySelector('.timer-display');
  const timerBtns = document.querySelectorAll('.timer-btn');
  const startBtn = document.querySelector('.timer-start');
  const pauseBtn = document.querySelector('.timer-pause');
  const resetBtn = document.querySelector('.timer-reset');
  
  if (!timerDisplay) return;
  
  let timer = null;
  let timeLeft = 0;
  let isRunning = false;

  timerBtns.forEach(btn => {
    btn.addEventListener('click', () => {
      if (isRunning) return;
      
      const minutes = parseInt(btn.dataset.minutes);
      timeLeft = minutes * 60;
      updateDisplay();

      timerBtns.forEach(b => b.classList.remove('active'));
      btn.classList.add('active');
    });
  });

  startBtn?.addEventListener('click', () => {
    if (isRunning || timeLeft === 0) return;
    
    isRunning = true;
    document.querySelector('.meditation-timer')?.classList.add('timer-running');
    startBtn.disabled = true;
    
    timer = setInterval(() => {
      timeLeft--;
      updateDisplay();
      
      if (timeLeft <= 0) {
        clearInterval(timer);
        isRunning = false;
        startBtn.disabled = false;
        document.querySelector('.meditation-timer')?.classList.remove('timer-running');
        alert('🧘 Время медитации завершено. Намасте!');
        resetTimer();
      }
    }, 1000);
  });

  pauseBtn?.addEventListener('click', () => {
    if (!isRunning) return;
    
    clearInterval(timer);
    isRunning = false;
    startBtn.disabled = false;
    document.querySelector('.meditation-timer')?.classList.remove('timer-running');
  });

  resetBtn?.addEventListener('click', resetTimer);
  
  function updateDisplay() {
    const mins = Math.floor(timeLeft / 60);
    const secs = timeLeft % 60;
    timerDisplay.textContent = `${mins.toString().padStart(2, '0')}:${secs.toString().padStart(2, '0')}`;
  }
  
  function resetTimer() {
    clearInterval(timer);
    isRunning = false;
    timeLeft = 0;
    startBtn.disabled = false;
    timerBtns.forEach(b => b.classList.remove('active'));
    updateDisplay();
    document.querySelector('.meditation-timer')?.classList.remove('timer-running');
  }
}

function initCatalogFilter() {
  const filterLinks = document.querySelectorAll('.filter-link');
  const cards = document.querySelectorAll('.cards-grid .card');
  
  filterLinks.forEach(link => {
    link.addEventListener('click', (e) => {
      e.preventDefault();

      filterLinks.forEach(l => l.classList.remove('active'));
      link.classList.add('active');
      
      const category = link.dataset.category;
      
      if (category === 'all') {
        cards.forEach(card => card.classList.remove('hidden'));
      } else {
        cards.forEach(card => {
          const cardCat = card.dataset.category;
          if (cardCat === category || cardCat === 'all') {
            card.classList.remove('hidden');
          } else {
            card.classList.add('hidden');
          }
        });
      }
      
      console.log(`🔍 Фильтр: ${category}`);
    });
  });
}

function setActiveNavLink() {
  const currentPage = window.location.pathname.split('/').pop() || 'index.html';
  const navLinks = document.querySelectorAll('.nav-link');
  
  navLinks.forEach(link => {
    const linkPage = link.getAttribute('href');
    if (linkPage === currentPage) {
      link.classList.add('active');
    }
  });
}