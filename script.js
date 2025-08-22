const navLinks = document.querySelectorAll(".nav-menu .nav-link");
const MenuOpenButton = document.queryselector("menu-open-button");
const MenuCloseButton = document.querySelector("menu-close-button");

MenuOpenButton.addEventlistener("click", () => {
    // toggle mobile visibilty
    document.body.classlist.toggle("show-mobile-menu");
});


MenuCloseButton.addEventListener("click", () => MenuOpenButton.click
());
navLinks.forEach(link => {
    link.addEventListener("click", () => MenuOpenButton.click())
})
    

// initialize swipper //
const swiper = new Swiper('.Swiper', {
    direction:'vertical'
    loop:true,
    spaceBetween:25,
    // if we need pagination
    pagination: {
        el:'.swiper-pagination',
        clickable:true,
        dynamicBullets:true
    },
    // navagation arrows
    navigation: {
        nextEl: '.swiper-button-next',
        prevEl:'.swiper-button-prev',

    }
    // Reponsive breakpoint //
    breakpoints: {
        0: {
            slidesPerView: 1
        }
        768: {
            slidesPerView: 2
        }
        1024: {
            slidesPerView: 3
        }
    }
}

