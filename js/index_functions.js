window.onload= () =>{
    // Log de prueba
    console.log("prueba");

    // Creación de funciones del Menú hamburguesa
    let burgerButton = document.getElementById("burgerBtn");
    let navMenu = document.querySelector(".nav");

    burgerButton.addEventListener("click",() => {
        navMenu.classList.toggle('active');
    });

    // Actualización anual en Footer
    let year = document.getElementById("year");
    year.textContent = new Date().getFullYear();


    // Efecto de ratón
    const card = document.getElementById('image-card');

    // Comprovación de resolución móvil
    function isDesktopHover() {
      // Desactivamos el efecto 3D si son dispositivos móviles
      return window.innerWidth > 768 && window.matchMedia('(hover: hover) and (pointer: fine)').matches;
    }

    // Regresamos al estado original
    card.addEventListener('mousemove', (e) => {
      if (!isDesktopHover()) {
        card.style.transform = 'rotateX(0deg) rotateY(0deg)';
        return;
      }

      const rect = card.getBoundingClientRect();
      
      // Calculamos la posición del mouse relativa al centro de la carta
      const x = e.clientX - rect.left;
      const y = e.clientY - rect.top;
      
      const centerX = rect.width / 2;
      const centerY = rect.height / 2;

      // El factor de rotación (cuánto queremos que se incline)
      const rotateX = (centerY - y) / 10; 
      const rotateY = (x - centerX) / 10;

      // Aplicamos la rotación
      card.style.transform = `rotateX(${rotateX}deg) rotateY(${rotateY}deg)`;

      // Actualizamos las variables de CSS para el brillo (Glow)
      card.style.setProperty('--mouse-x', `${x}px`);
      card.style.setProperty('--mouse-y', `${y}px`);
    });

    // Resetear la posición cuando el mouse sale
    card.addEventListener('mouseleave', () => {
      card.style.transform = 'rotateX(0deg) rotateY(0deg)';
    });

    // Funciones de swiper
    const viewport = document.getElementById('slider-viewport');
    const track = document.getElementById('sliderTrack');
    const cards = track.querySelectorAll('.slide-card');
    const prevBtn = document.getElementById('prevBtn');
    const nextBtn = document.getElementById('nextBtn');
    const indicatorsContainer = document.getElementById('sliderIndicators');

    let currentIndex = 0;
    let startX = 0;
    let startY = 0;
    let currentDeltaX = 0;
    let isDragging = false;
    let directionLocked = null;
    let dots = [];

    const SWIPE_THRESHOLD = 55;

    // Función para calcular la distancia entre las tarjetas (evita problemas en res. móviles)
    function getTrackGap() {
      const gap = parseFloat(getComputedStyle(track).gap);
      return Number.isNaN(gap) ? 0 : gap;
    }

    function createIndicators() {
      if (!indicatorsContainer) return;
      indicatorsContainer.textContent = '';
      dots = [];

      cards.forEach((_, index) => {
        const dot = document.createElement('button');
        dot.type = 'button';
        dot.className = 'slider-dot';
        dot.setAttribute('aria-label', `Ir a la tarjeta ${index + 1}`);
        dot.addEventListener('click', () => {
          currentIndex = index;
          updateSlider(true);
        });
        indicatorsContainer.appendChild(dot);
        dots.push(dot);
      });
    }

    function updateIndicators() {
      dots.forEach((dot, index) => {
        const isActive = index === currentIndex;
        dot.classList.toggle('active', isActive);
        dot.setAttribute('aria-current', isActive ? 'true' : 'false');
      });
    }


    // Actualizamos la animación 
    function updateSlider(animate = true) {
      const gap = getTrackGap();
      const step = viewport.clientWidth + gap;

      track.style.transition = animate ? 'transform 0.4s ease' : 'none';
      track.style.transform = `translateX(-${currentIndex * step}px)`;

      if (prevBtn) prevBtn.disabled = currentIndex === 0;
      if (nextBtn) nextBtn.disabled = currentIndex === cards.length - 1;

      updateIndicators();
    }

    // Eventos de botón
    prevBtn?.addEventListener('click', () => {
      if (currentIndex > 0) {
        currentIndex--;
        updateSlider(true);
      }
    });

    nextBtn?.addEventListener('click', () => {
      if (currentIndex < cards.length - 1) {
        currentIndex++;
        updateSlider(true);
      }
    });

    // Eventos de flechas
    document.addEventListener("keydown", (event) => {
      switch (event.key) {
        case "ArrowLeft":
          if (currentIndex > 0) {
            currentIndex--;
            updateSlider(true);
          }
          break;

        case "ArrowRight":
          if (currentIndex < cards.length - 1) {
            currentIndex++;
            updateSlider(true);
          }
          break;
      }
    });

    viewport.addEventListener('pointerdown', (e) => {
      // Solo activar arrastre táctil o botón principal del ratón
      if (e.pointerType === 'mouse' && e.button !== 0) return;

      startX = e.clientX;
      startY = e.clientY;
      currentDeltaX = 0;
      isDragging = true;
      directionLocked = null;
      track.style.transition = 'none';
    });

    viewport.addEventListener('pointermove', (e) => {
      if (!isDragging) return;

      const deltaX = e.clientX - startX;
      const deltaY = e.clientY - startY;

      // Determinar la intención del gesto en los primeros píxeles
      if (!directionLocked && (Math.abs(deltaX) > 8 || Math.abs(deltaY) > 8)) {
        directionLocked = Math.abs(deltaX) > Math.abs(deltaY) ? 'horizontal' : 'vertical';
      }

      if (directionLocked === 'vertical') return;

      if (directionLocked === 'horizontal') {
        currentDeltaX = deltaX;

        // Resistencia suave en los extremos (primera o última tarjeta)
        const atStart = currentIndex === 0 && deltaX > 0;
        const atEnd = currentIndex === cards.length - 1 && deltaX < 0;
        const adjustedDelta = (atStart || atEnd) ? deltaX * 0.3 : deltaX;

        const step = viewport.clientWidth + getTrackGap();
        const baseOffset = -currentIndex * step;
        track.style.transform = `translateX(${baseOffset + adjustedDelta}px)`;
      }
    });

    function finishSwipe() {
      if (!isDragging) return;
      isDragging = false;

      if (directionLocked === 'horizontal') {
        if (currentDeltaX < -SWIPE_THRESHOLD && currentIndex < cards.length - 1) {
          currentIndex++;
        } else if (currentDeltaX > SWIPE_THRESHOLD && currentIndex > 0) {
          currentIndex--;
        }
      }

      directionLocked = null;
      currentDeltaX = 0;
      updateSlider(true);
    }

    viewport.addEventListener('pointerup', finishSwipe);
    viewport.addEventListener('pointercancel', finishSwipe);

    // Recalcular posición si cambia el tamaño de la pantalla
    window.addEventListener('resize', () => updateSlider(false));

    // Estado inicial
    createIndicators();
    updateSlider(false);
}

// Control del Header dinámico
window.addEventListener('scroll',() =>{
  const navbar = document.querySelector('.nav-container');
  if(window.scrollY > 60){
    
    //navbar.style.backgroundColor = '#341E42';
   
  } else {
    //navbar.style.backgroundColor = 'transparent';
    
  }
})
