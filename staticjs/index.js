
// menu
const navbarMenu = document.querySelector(".navbar-menu-windows");
const navbarOpenButton = document.querySelector(".navbar-bottom-button");
const navbarCloseButton = document.querySelector(".navbar-menu-li-fist-svg");
const navbarOverlay = document.querySelector(".overlay");
const navbarOpenMobile = document.querySelector(".navbar-mobile-open-bottom");
const navbarShoppingCard = document.querySelector(".navbar-shopping-card");
const navbarShoppingCardOpen = document.querySelector(".navbar-shppoing-card-opener")
const navbarShoppingCardOpenMobile = document.querySelector(".navbar-shppoing-card-opener-mobile")
const navbarShoppingCardCloser = document.querySelector(".navbar-shopping-card-title-svg")
// submenu
const subnavbarMan = document.querySelector(".navbar-menu-windows-submenu-man");
const subnavbarWoman = document.querySelector(
  ".navbar-menu-windows-submenu-woman",
);
navbarOpenMobile.addEventListener('click', ()=> {
  navbarMenu.classList.add("navbar-menu-open");
  navbarOverlay.classList.add("overlay-visible");
})
const openCloseSubnavbarMan = document.querySelector(".open-subnav-man");
const openCloseSubnavbarWoman = document.querySelector(".open-subnav-woman");
// menu start

navbarOpenButton.addEventListener("click", () => {
  navbarMenu.classList.add("navbar-menu-open");
  navbarOverlay.classList.add("overlay-visible");
});

navbarOverlay.addEventListener("click", () => {
  navbarMenu.classList.remove("navbar-menu-open");
  navbarOverlay.classList.remove("overlay-visible");
  subnavbarMan.classList.remove("navbar-menu-windows-submenu-open");
  navbarShoppingCard.classList.remove('navbar-shopping-card-opened')
});

navbarCloseButton.addEventListener("click", () => {
  navbarMenu.classList.remove("navbar-menu-open");
  navbarOverlay.classList.remove("overlay-visible");
  subnavbarMan.classList.remove("navbar-menu-windows-submenu-open");
  subnavbarWoman.classList.remove("navbar-menu-windows-submenu-open");
});
openCloseSubnavbarMan.addEventListener("click", () => {
  subnavbarMan.classList.add("navbar-menu-windows-submenu-open");
});

openCloseSubnavbarWoman.addEventListener("click", () => {
  subnavbarWoman.classList.add("navbar-menu-windows-submenu-open");
});
navbarShoppingCardOpen.addEventListener('click',()=>{
  navbarShoppingCard.classList.add('navbar-shopping-card-opened')
  navbarOverlay.classList.add("overlay-visible");
})
navbarShoppingCardOpenMobile.addEventListener('click', ()=> {
  navbarShoppingCard.classList.add('navbar-shopping-card-opened')
  navbarOverlay.classList.add("overlay-visible");
})
navbarShoppingCardCloser.addEventListener('click', ()=> {
  navbarShoppingCard.classList.remove('navbar-shopping-card-opened')
  navbarOverlay.classList.remove("overlay-visible");
})

// navbar shoping card
// this section is for increse and decrese button

const counterContainers = document.querySelectorAll('.navbar-shopping-cards');

counterContainers.forEach(container => {
    // Find the elements within each container
    const quantityDisplay = container.querySelector('[data-counter-type="quantity"]'); // More specific selector
    const totalAmountDisplay = container.querySelector('[data-counter-type="total"]'); // More specific selector
    const incrementBtn = container.querySelector('.increment-btn');
    const decrementBtn = container.querySelector('.decrement-btn');

    // Initialize count based on the quantity display
    let count = parseInt(quantityDisplay.textContent) || 1;
    const MIN = 0;
    const MAX = 999;

    function updateCounterDisplay() {
        quantityDisplay.textContent = count;
        // Also update the total amount display (you might want to calculate this based on price later)
        // For now, we'll just update it with the count if it's meant to represent quantity
        if (totalAmountDisplay) { // Check if totalAmountDisplay exists
            totalAmountDisplay.textContent = count;
        }
    }

    incrementBtn.addEventListener('click', () => {
        if (count < MAX) {
            count++;
            updateCounterDisplay();
        }
    });

    decrementBtn.addEventListener('click', () => {
        if (count > MIN) {
            count--;
            updateCounterDisplay();
        }
    });

    // Initialize the display for this counter
    updateCounterDisplay();
});



// hero section
document.addEventListener("DOMContentLoaded", () => {
  const imageHoverElements = document.querySelectorAll(".hero-card-image-hover-effect");

  imageHoverElements.forEach((element) => {
    const originalImage = element.style.backgroundImage; // Store original background
    const hoverImage = element.getAttribute("data-hover-image");

    if (hoverImage) {
      element.addEventListener("mouseover", () => {
        element.style.backgroundImage = `url('${hoverImage}')`;
      });

      element.addEventListener("mouseout", () => {
        element.style.backgroundImage = originalImage; // Revert to original
      });
    }
  });
});

// summer time section

let summerCard1 = document.querySelector(".this-summer-animated-dot1-card");
let summerDot1 = document.querySelector(".this-summer-animated-dot1");

let summerCard2 = document.querySelector(".this-summer-animated-dot2-card");
let summerDot2 = document.querySelector(".this-summer-animated-dot2");

let summerCard3 = document.querySelector(".this-summer-animated-dot3-card");
let summerDot3 = document.querySelector(".this-summer-animated-dot3");

summerDot1.addEventListener("mouseenter", () => {
  summerCard1.classList.add("this-summer-animated-hover-active");
});
summerCard1.addEventListener("mouseenter", () => {
  summerCard1.classList.add("this-summer-animated-hover-active");
});
summerCard1.addEventListener("mouseleave", () => {
  summerCard1.classList.remove("this-summer-animated-hover-active");
});

summerDot2.addEventListener("mouseenter", () => {
  summerCard2.classList.add("this-summer-animated-hover-active");
});
summerCard2.addEventListener("mouseenter", () => {
  summerCard2.classList.add("this-summer-animated-hover-active");
});
summerCard2.addEventListener("mouseleave", () => {
  summerCard2.classList.remove("this-summer-animated-hover-active");
});

summerDot3.addEventListener("mouseenter", () => {
  summerCard3.classList.add("this-summer-animated-hover-active");
});
summerCard3.addEventListener("mouseenter", () => {
  summerCard3.classList.add("this-summer-animated-hover-active");
});
summerCard3.addEventListener("mouseleave", () => {
  summerCard3.classList.remove("this-summer-animated-hover-active");
});

summerDot1.addEventListener("click", () => {
  summerCard1.classList.toggle("this-summer-animated-hover-active")
});

document.addEventListener('click', (e) => {
  if (!summerDot1.contains(e.target) && !trigger.contains(e.target)) {
    summerDot1.classList.add('this-summer-animated-hover-active');
  }
});