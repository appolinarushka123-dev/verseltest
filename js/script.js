 // Показываем меню после прокрутки первого блока
        window.addEventListener('scroll', function() {
            const firstBlock = document.querySelector('.hero-section');
            const fixedMenu = document.getElementById('fixedMenu');
            const firstBlockHeight = firstBlock.offsetHeight;
            
            if (window.pageYOffset > firstBlockHeight) {
                fixedMenu.classList.add('visible');
            } else {
                fixedMenu.classList.remove('visible');
            }
        });
        
