document.querySelectorAll('menu__item').forEach(link => {
  link.addEventListener('click', function(e) {
    e.preventDefault(); // Отменяем стандартное поведение
    
    const targetId = this.getAttribute('href');
    const targetBlock = document.querySelector(targetId);
    
    if (targetBlock) {
      // Плавная прокрутка с учетом отступа (если нужно)
      targetBlock.scrollIntoView({
        behavior: 'smooth',
        block: 'start' // или 'center', 'end'
      });
      
      // Если нужен отступ сверху (например, для фиксированного меню)
      const offset = 80; // Высота вашего меню
      const targetPosition = targetBlock.getBoundingClientRect().top + window.pageYOffset - offset;
      
      window.scrollTo({
        top: targetPosition,
        behavior: 'smooth'
      });
    }
  });
});