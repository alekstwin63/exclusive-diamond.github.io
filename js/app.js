document.addEventListener('DOMContentLoaded', () => {
  
  // --- Sticky Header Scroll Effect ---
  const header = document.getElementById('main-header');
  window.addEventListener('scroll', () => {
    if (window.scrollY > 50) {
      header.classList.add('scrolled');
    } else {
      header.classList.remove('scrolled');
    }
  });

  // --- Mobile Burger Menu Toggling ---
  const menuBtn = document.getElementById('menu-toggle-btn');
  const mobileNav = document.getElementById('mobile-nav');
  
  menuBtn.addEventListener('click', () => {
    const isExpanded = menuBtn.getAttribute('aria-expanded') === 'true';
    menuBtn.setAttribute('aria-expanded', !isExpanded);
    menuBtn.classList.toggle('active');
    mobileNav.classList.toggle('active');
    
    // Prevent body scrolling when mobile menu is active
    document.body.style.overflow = !isExpanded ? 'hidden' : 'auto';
  });

  // Close mobile menu when clicking a link
  const mobileLinks = mobileNav.querySelectorAll('.mobile-nav-link');
  mobileLinks.forEach(link => {
    link.addEventListener('click', () => {
      menuBtn.setAttribute('aria-expanded', 'false');
      menuBtn.classList.remove('active');
      mobileNav.classList.remove('active');
      document.body.style.overflow = 'auto';
    });
  });

  // --- Smooth Scrolling for CTA Button ---
  const heroCta = document.getElementById('hero-cta-btn');
  heroCta.addEventListener('click', (e) => {
    e.preventDefault();
    const targetId = heroCta.getAttribute('href');
    const targetSection = document.querySelector(targetId);
    if (targetSection) {
      window.scrollTo({
        top: targetSection.offsetTop - header.offsetHeight,
        behavior: 'smooth'
      });
    }
  });

  // --- Native Dialog Modal Handling ---
  const successModal = document.getElementById('success-modal');
  const modalTitle = document.getElementById('modal-title');
  const modalMessage = document.getElementById('modal-message');
  const modalClose = document.getElementById('modal-close-btn');

  const showModal = (title, message) => {
    modalTitle.textContent = title;
    modalMessage.textContent = message;
    successModal.showModal();
  };

  modalClose.addEventListener('click', () => {
    successModal.close();
  });

  // Close modal by clicking on backdrop
  successModal.addEventListener('click', (e) => {
    const dialogDimensions = successModal.getBoundingClientRect();
    if (
      e.clientX < dialogDimensions.left ||
      e.clientX > dialogDimensions.right ||
      e.clientY < dialogDimensions.top ||
      e.clientY > dialogDimensions.bottom
    ) {
      successModal.close();
    }
  });

  // --- Form Submission Handler ---
  const subscribeForm = document.getElementById('subscribe-form');
  const emailField = document.getElementById('email-field');

  subscribeForm.addEventListener('submit', (e) => {
    e.preventDefault();
    
    // Validation check
    if (!emailField.value || !emailField.checkValidity()) {
      emailField.reportValidity();
      return;
    }

    // Simulate success and show native modal dialog
    showModal(
      'Успешная подписка!', 
      `Электронный адрес ${emailField.value} успешно подписан на рассылку эксклюзивных новостей ExDiamond.`
    );
    subscribeForm.reset();
  });

  // --- Demo Buttons Event Handlers ---
  const installBtn = document.getElementById('install-btn');
  const profileBtn = document.getElementById('profile-btn');
  const messagesBtn = document.getElementById('messages-btn');

  installBtn.addEventListener('click', () => {
    showModal(
      'Установка приложения',
      'Мобильное приложение ExDiamond готовится к выпуску. Совсем скоро оно будет доступно для скачивания на iOS и Android!'
    );
  });

  profileBtn.addEventListener('click', () => {
    showModal(
      'Личный кабинет',
      'Форма входа и регистрации личного кабинета находится в разработке. Спасибо за интерес к бренду ExDiamond!'
    );
  });

  messagesBtn.addEventListener('click', () => {
    showModal(
      'Служба поддержки',
      'Чат с консультантом временно недоступен. Пожалуйста, воспользуйтесь контактами внизу страницы для связи.'
    );
  });

});
