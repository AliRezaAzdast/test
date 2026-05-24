// menu
const navbarMenu = document.querySelector(".navbar-menu-windows");
const navbarOpenButton = document.querySelector(".navbar-bottom-button");
const navbarCloseButton = document.querySelector(".navbar-menu-li-fist-svg");
const navbarOverlay = document.querySelector(".overlay");
const navbarOpenMobile = document.querySelector(".navbar-mobile-open-bottom")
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




// product-detail


// this codes are for the left small image that and big left one hover effect of them and on click change of the big image
document.addEventListener('DOMContentLoaded', () => {
    const galleryImages = document.querySelectorAll('.product-detail-little-image');
    const mainImage = document.getElementById('main-displayed-image');
    let initiallyHovered = false; // Flag to track initial hover state

    // Function to set the main image and manage opacity
    const setMainImage = (clickedImageElement) => {
        // Remove 'active' class from all images
        galleryImages.forEach(img => img.classList.remove('active'));

        // Add 'active' class to the clicked image
        clickedImageElement.classList.add('active');

        // Set the main image source
        mainImage.src = clickedImageElement.getAttribute('data-full-src');

        // Reset opacity of all images (except the active one)
        galleryImages.forEach(img => {
            if (img !== clickedImageElement) {
                img.style.opacity = '0.4';
            } else {
                img.style.opacity = '1'; // Ensure the active one is fully opaque
            }
        });
    };

    // Add click event listeners to each gallery image
    galleryImages.forEach(image => {
        image.addEventListener('click', () => {
            setMainImage(image);
            initiallyHovered = false; // Reset flag on click
        });

        // Add hover effect
        image.addEventListener('mouseover', () => {
            if (!image.classList.contains('active')) {
                image.style.opacity = '1';
            }
        });

        image.addEventListener('mouseout', () => {
            if (!image.classList.contains('active')) {
                image.style.opacity = '0.4';
            }
        });
    });

    // Set the initial state: the first image is always shown until an interaction
    if (galleryImages.length > 0) {
        // If there's an initial image set, make sure it's active and visible
        const firstImage = galleryImages[0];
        mainImage.src = firstImage.getAttribute('data-full-src');
        firstImage.classList.add('active');
        firstImage.style.opacity = '1';

        // Set initial opacity for other images
        galleryImages.forEach(img => {
            if (img !== firstImage) {
                img.style.opacity = '0.4';
            }
        });
    }
});

// for image directional zoom effect

const imageContainer = document.querySelector('.product-detail-big-image-contianer');
const image = imageContainer.querySelector('img');

imageContainer.addEventListener('mousemove', (e) => {
  // Get the bounding rectangle of the container
  const rect = imageContainer.getBoundingClientRect();

  // Calculate mouse position relative to the container
  const mouseX = e.clientX - rect.left;
  const mouseY = e.clientY - rect.top;

  // Calculate the transform origin percentage
  // Divide mouse position by container dimensions and multiply by 100
  const originX = (mouseX / rect.width) * 100;
  const originY = (mouseY / rect.height) * 100;

  // Apply the transform origin
  image.style.transformOrigin = `${originX}% ${originY}%`;
});

// Optional: Reset transform-origin when mouse leaves
imageContainer.addEventListener('mouseleave', () => {
  image.style.transformOrigin = '50% 50%'; // Reset to center or your desired default
  // If you want it to reset scale too, you'd also reset the transform here
  // image.style.transform = 'scale(1)';
});


// this section is for increse and decrese button

let count = 1;
const MIN = 0;
const MAX = 999;

const countDisplay = document.getElementById('count-display');
const incrementBtn = document.getElementById('increment-btn');
const decrementBtn = document.getElementById('decrement-btn');

function updateCounterDisplay() {
    countDisplay.textContent = count;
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

updateCounterDisplay();




// review and explanation change section

const productNavButtons = document.querySelectorAll(".product-nav-buttons");

productNavButtons.forEach(tab => {
  tab.addEventListener("click", () => {
    document.querySelector(".tab.active").classList.remove("active");
    tab.classList.add("active");
  });
});

document.addEventListener('DOMContentLoaded', () => {
    const buttons = document.querySelectorAll('.product-nav-buttons');
    const sections = document.querySelectorAll('.product-sections');
  
    buttons.forEach(button => {
      button.addEventListener('click', () => {
        // Remove 'active' class from all buttons
        buttons.forEach(btn => btn.classList.remove('active'));
        // Add 'active' class to the clicked button
        button.classList.add('active');
  
        // Get the target section ID from the data-target attribute
        const targetSectionId = button.getAttribute('data-target');
  
        // Hide all sections
        sections.forEach(section => {
          section.classList.add('hidden');
          section.classList.remove('visible');
        });
  
        // Show the target section
        const targetSection = document.getElementById(targetSectionId);
        if (targetSection) {
          targetSection.classList.remove('hidden');
          targetSection.classList.add('visible');
        }
      });
    });
  
    // Optional: Initially show the first section if it's not already set in HTML
    // If your first section has the 'visible' class, you can skip this.
    const firstButton = document.querySelector('.nav-button.active');
    if (firstButton) {
      firstButton.click(); // Trigger the click event to set initial state
    } else {
      // Fallback: if no button is active, activate the first one and show its section
      if (buttons.length > 0) {
        buttons[0].classList.add('active');
        const firstTargetId = buttons[0].getAttribute('data-target');
        const firstTargetSection = document.getElementById(firstTargetId);
        if (firstTargetSection) {
          firstTargetSection.classList.remove('hidden');
          firstTargetSection.classList.add('visible');
        }
      }
    }
  });


  // star rating system
  const ratingInputs = document.querySelectorAll('.product-review-star-rating input[type="radio"]');
  const ratingContainer = document.querySelector('.product-review-star-rating');
  
  ratingContainer.addEventListener('change', (event) => {
    if (event.target.name === 'rating') {
      const selectedRating = event.target.value;
      console.log(`Selected rating: ${selectedRating}`);
      // You can do more here, like update a hidden input, send to server, etc.
    }
  });