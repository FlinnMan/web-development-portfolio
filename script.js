// Mobile menu toggle
var menuToggle = document.getElementById('menu-toggle');
var mobileMenu = document.getElementById('mobile-menu');
var openIcon = document.getElementById('menu-open-icon');
var closeIcon = document.getElementById('menu-close-icon');
var mobileLinks = document.querySelectorAll('.mobile-link');

var menuOpen = false;

function toggleMenu() {
  menuOpen = !menuOpen;
  if (menuOpen) {
    mobileMenu.style.display = 'flex';
    openIcon.classList.add('hidden');
    closeIcon.classList.remove('hidden');
  } else {
    mobileMenu.style.display = 'none';
    openIcon.classList.remove('hidden');
    closeIcon.classList.add('hidden');
  }
}

menuToggle.addEventListener('click', toggleMenu);

mobileLinks.forEach(function (link) {
  link.addEventListener('click', function () {
    if (menuOpen) toggleMenu();
  });
});
