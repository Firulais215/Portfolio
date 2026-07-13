window.onload= () =>{
    console.log("prueba");
    let burgerButton = document.getElementById("burgerBtn");
    let navMenu = document.querySelector(".nav");

    burgerButton.addEventListener("click",() => {
        navMenu.classList.toggle('active');
    });

    let year = document.getElementById("year");

    year.textContent = new Date().getFullYear();


    // Efecto de ratón
    const card = document.getElementById('image-card');

    card.addEventListener('mousemove', (e) => {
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
}

window.addEventListener('scroll',() =>{
  const navbar = document.querySelector('.nav-container');
  if(window.scrollY > 60){
    
    //navbar.style.backgroundColor = '#341E42';
   
  } else {
    //navbar.style.backgroundColor = 'transparent';
    
  }
})
