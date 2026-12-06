window.onload= () =>{
    // Creación de funciones del Menú hamburguesa
    let burgerButton = document.getElementById("burgerBtn");
    let navMenu = document.querySelector(".nav");

    burgerButton.addEventListener("click",() => {
        navMenu.classList.toggle('active');
    });

    // Actualización anual en Footer
    let year = document.getElementById("year");
    year.textContent = new Date().getFullYear();

    cargarProyectos('../data/proyectos.json');

}

async function cargarProyectos(rutaJson) {
  const contenedor = document.getElementById('proyectosGrid');
  if (!contenedor) return;

  try {
    const response = await fetch(rutaJson);
    if (!response.ok) throw new Error(`Error HTTP: ${response.status}`);

    const data = await response.json();
    const proyectos = Array.isArray(data.proyectos) ? data.proyectos : [];

    contenedor.textContent = '';

    proyectos.forEach((proyecto) => {
      const card = document.createElement('div');
      card.className = 'container';

      if (Array.isArray(proyecto.imagenes) && proyecto.imagenes.length > 0){
        proyecto.imagenes.forEach((imagen) => {
          const img = document.createElement('img');
          img.src = typeof imagen === 'string' ? imagen : imagen.src;
          img.alt = (typeof imagen === 'object' && imagen.alt) || proyecto.titulo || 'Imagen del proyecto';
          img.className = 'card-header-img';
          img.loading = 'lazy';

          card.appendChild(img);
        });
      }
      

      const titulo = document.createElement('h3');
      titulo.textContent = proyecto.titulo || '';
      card.appendChild(titulo);

      const desc = document.createElement('p');
      desc.textContent = proyecto.descripcion || '';
      card.appendChild(desc);

      if (Array.isArray(proyecto.tecnologias) && proyecto.tecnologias.length > 0) {
        const techsContainer = document.createElement('div');
        techsContainer.className = 'tech-badges';

        proyecto.tecnologias.forEach((tech) => {
          const badge = document.createElement('span');
          badge.className = 'badge';
          badge.textContent = tech;
          techsContainer.appendChild(badge);
        });
        
        card.appendChild(techsContainer);
      }

      if (Array.isArray(proyecto.enlaces) && proyecto.enlaces.length > 0) {
        const hr = document.createElement('hr');
        card.appendChild(hr);

        const linksBox = document.createElement('div');
        linksBox.style.display = 'flex';
        linksBox.style.flexWrap = 'wrap';
        linksBox.style.gap = '12px';
        linksBox.style.marginTop = '12px';

        proyecto.enlaces.forEach((enlace) => {
            const a = document.createElement('a');
            a.href = enlace.url || '#';
            a.target = '_blank';
            a.rel = 'noopener noreferrer';
            a.style.textDecoration = 'none';

            const img = document.createElement('img');
            img.src = enlace.icon;
            img.style.width = '20px';

            const button = document.createElement('div');
            button.className = 'btn';
            button.textContent = enlace.texto || enlace.url || 'Enlace';
            button.style.gap = "5px";
            
            button.appendChild(img);
            a.appendChild(button);
            
            linksBox.appendChild(a);
        });

        card.appendChild(linksBox);
      }

      contenedor.appendChild(card);
    });
  } catch (error) {
    console.error('Error al cargar proyectos:', error);
  }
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
