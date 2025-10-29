document.addEventListener('DOMContentLoaded', () => {
  const scrollContainer = document.getElementById('scroll');
  const cards = document.querySelectorAll('.scroll_content');
  const body = document.body;
  
  // Оптимальные настройки
  const scrollStep = cards[0].offsetWidth + 16; // 16px - ваш gap
  let isScrolling = false;
  let lastScrollTime = 0;
  let startX, startY;

  // Плавный скролл без лагов
  function smoothScrollTo(target) {
    const start = scrollContainer.scrollLeft;
    const change = target - start;
    const startTime = performance.now();
    const duration = 300; // Оптимальное время для плавности

    function animate(currentTime) {
      const elapsed = currentTime - startTime;
      const progress = Math.min(elapsed / duration, 1);
      scrollContainer.scrollLeft = start + change * progress;
      
      if (progress < 1) {
        requestAnimationFrame(animate);
      } else {
        isScrolling = false;
      }
    }
    
    isScrolling = true;
    requestAnimationFrame(animate);
  }

  // Обработчик колеса
  scrollContainer.addEventListener('wheel', (e) => {
    const now = Date.now();
    
    // Защита от слишком частых событий
    if (now - lastScrollTime < 50 || isScrolling) return;
    lastScrollTime = now;
    
    e.preventDefault();
    
    const direction = Math.sign(e.deltaY);
    const currentScroll = scrollContainer.scrollLeft;
    const maxScroll = scrollContainer.scrollWidth - scrollContainer.clientWidth;
    const target = Math.max(0, Math.min(maxScroll, currentScroll + (direction * scrollStep)));
    
    smoothScrollTo(target);
  }, { passive: false });

  // Тач-события
  scrollContainer.addEventListener('touchstart', (e) => {
    startX = e.touches[0].clientX;
    startY = e.touches[0].clientY;
    isScrolling = true;
  }, { passive: true });

  scrollContainer.addEventListener('touchmove', (e) => {
    if (!isScrolling) return;
    
    const x = e.touches[0].clientX;
    const y = e.touches[0].clientY;
    
    // Определяем направление
    if (Math.abs(x - startX) > Math.abs(y - startY)) {
      e.preventDefault();
      scrollContainer.scrollLeft += (startX - x);
      startX = x;
    }
  }, { passive: false });

  scrollContainer.addEventListener('touchend', () => {
    isScrolling = false;
  });
});