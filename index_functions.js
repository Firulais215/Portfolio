window.onLoad =() => {
    let burgerButton = document.getElementById("burgerBtn");
    let navMenu = document.querySelector(".nav");

    burgerButton.addEventListener("click",() => {
        navMenu.classList.toggle('active');
    });

    let year = document.getElementById("year");

    year.textContent = new Date().getFullYear();
}
