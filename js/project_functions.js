window.onload= () =>{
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

      const titulo = document.createElement('h3');
      titulo.textContent = proyecto.titulo || '';
      card.appendChild(titulo);

      const desc = document.createElement('p');
      desc.textContent = proyecto.descripcion || '';
      card.appendChild(desc);

      if (Array.isArray(proyecto.tecnologias) && proyecto.tecnologias.length > 0) {
        const techs = document.createElement('p');
        techs.textContent = `Tecnologías: ${proyecto.tecnologias.join(', ')}`;
        card.appendChild(techs);
      }

      if (Array.isArray(proyecto.enlaces) && proyecto.enlaces.length > 0) {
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

            const button = document.createElement('div');
            button.className = 'btn';
            button.textContent = enlace.texto || enlace.url || 'Enlace';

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
