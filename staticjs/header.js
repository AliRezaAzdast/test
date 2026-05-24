// menu
const navbarMenu = document.querySelector(".navbar-menu-windows");
const navbarOpenButton = document.querySelector(".navbar-bottom-button");
const navbarCloseButton = document.querySelector(
  ".navbar-menu-li-fist-svg",
);
const navbarOverlay = document.querySelector(".overlay");
const navbarOpenMobile = document.querySelector(
  ".navbar-mobile-open-bottom",
);
const navbarShoppingCard = document.querySelector(
  ".navbar-shopping-card",
);
const navbarShoppingCardOpen = document.querySelector(
  ".navbar-shppoing-card-opener",
);
const navbarShoppingCardOpenMobile = document.querySelector(
  ".navbar-shppoing-card-opener-mobile",
);
const navbarShoppingCardCloser = document.querySelector(
  ".navbar-shopping-card-title-svg",
);
// submenu
const subnavbarMan = document.querySelector(
  ".navbar-menu-windows-submenu-man",
);
const subnavbarWoman = document.querySelector(
  ".navbar-menu-windows-submenu-woman",
);
navbarOpenMobile.addEventListener("click", () => {
  navbarMenu.classList.add("navbar-menu-open");
  navbarOverlay.classList.add("overlay-visible");
});
const openCloseSubnavbarMan = document.querySelector(".open-subnav-man");
const openCloseSubnavbarWoman =
  document.querySelector(".open-subnav-woman");
// menu start

navbarOpenButton.addEventListener("click", () => {
  navbarMenu.classList.add("navbar-menu-open");
  navbarOverlay.classList.add("overlay-visible");
});

navbarOverlay.addEventListener("click", () => {
  navbarMenu.classList.remove("navbar-menu-open");
  navbarOverlay.classList.remove("overlay-visible");
  subnavbarMan.classList.remove("navbar-menu-windows-submenu-open");
  navbarShoppingCard.classList.remove("navbar-shopping-card-opened");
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
navbarShoppingCardOpen.addEventListener("click", () => {
  navbarShoppingCard.classList.add("navbar-shopping-card-opened");
  navbarOverlay.classList.add("overlay-visible");
});
navbarShoppingCardOpenMobile.addEventListener("click", () => {
  navbarShoppingCard.classList.add("navbar-shopping-card-opened");
  navbarOverlay.classList.add("overlay-visible");
});
navbarShoppingCardCloser.addEventListener("click", () => {
  navbarShoppingCard.classList.remove("navbar-shopping-card-opened");
  navbarOverlay.classList.remove("overlay-visible");
});