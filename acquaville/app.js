/**
 * Acquaville Park Show - Core Application JavaScript
 * Author: Antigravity AI
 * Year: 2026
 */

document.addEventListener('DOMContentLoaded', () => {
  
  // ==========================================================================
  // Navigation & Header Scroll State
  // ==========================================================================
  const header = document.querySelector('.header');
  const mobileToggle = document.querySelector('.mobile-menu-toggle');
  const mobileNav = document.querySelector('.mobile-nav');
  const mobileLinks = document.querySelectorAll('.mobile-link');
  const navLinks = document.querySelectorAll('.nav-link');

  // Sticky header on scroll
  const handleScroll = () => {
    if (window.scrollY > 50) {
      header.classList.add('scrolled');
    } else {
      header.classList.remove('scrolled');
    }
  };
  window.addEventListener('scroll', handleScroll);
  handleScroll(); // Initial check

  // Toggle mobile navigation menu
  const toggleMobileMenu = () => {
    mobileNav.classList.toggle('open');
    mobileToggle.classList.toggle('active');
    
    // Animate hamburger bars to 'X' shape
    const bars = mobileToggle.querySelectorAll('.bar');
    if (mobileNav.classList.contains('open')) {
      bars[0].style.transform = 'rotate(45deg) translate(5px, 5px)';
      bars[1].style.opacity = '0';
      bars[2].style.transform = 'rotate(-45deg) translate(6px, -6px)';
    } else {
      bars[0].style.transform = 'none';
      bars[1].style.opacity = '1';
      bars[2].style.transform = 'none';
    }
  };
  mobileToggle.addEventListener('click', toggleMobileMenu);

  // Close mobile nav when clicking a link
  mobileLinks.forEach(link => {
    link.addEventListener('click', () => {
      if (mobileNav.classList.contains('open')) {
        toggleMobileMenu();
      }
    });
  });

  // Active navigation link highlighting on scroll (ScrollSpy)
  const sections = document.querySelectorAll('section');
  const scrollSpy = () => {
    let currentActive = '';
    
    sections.forEach(section => {
      const sectionTop = section.offsetTop;
      const sectionHeight = section.clientHeight;
      if (window.scrollY >= (sectionTop - 120)) {
        currentActive = section.getAttribute('id');
      }
    });

    navLinks.forEach(link => {
      link.classList.remove('active');
      if (link.getAttribute('href') === `#${currentActive}`) {
        link.classList.add('active');
      }
    });
  };
  window.addEventListener('scroll', scrollSpy);
  scrollSpy(); // Initial check

  // ==========================================================================
  // Interactive Ticket & Event Calculator
  // ==========================================================================
  const calcType = document.getElementById('calc-type');
  const adultsInput = document.getElementById('adults-count');
  const childrenInput = document.getElementById('children-count');
  const addLunch = document.getElementById('addon-lunch');
  const addVip = document.getElementById('addon-vip');
  const calcTotal = document.getElementById('calc-total');
  const btnSendWhatsapp = document.getElementById('btn-send-whatsapp');
  const counterButtons = document.querySelectorAll('.counter-btn');

  // Counter button controls (+ / -)
  counterButtons.forEach(button => {
    button.addEventListener('click', () => {
      const targetId = button.getAttribute('data-target');
      const input = document.getElementById(targetId);
      const isPlus = button.classList.contains('plus');
      let val = parseInt(input.value, 10) || 0;
      const min = parseInt(input.getAttribute('min'), 10) || 0;

      if (isPlus) {
        val++;
      } else {
        if (val > min) {
          val--;
        }
      }
      
      input.value = val;
      calculateTotal();
    });
  });

  // Pricing constants definition
  const PRICING = {
    entry: { base: 0, adult: 50, child: 25 },
    party: { base: 400, adult: 15, child: 10 },
    buffet: { base: 800, adult: 60, child: 40 },
    musical: { base: 0, adult: 80, child: 40 }
  };

  // Perform calculation
  const calculateTotal = () => {
    const selectedType = calcType.value;
    const adults = parseInt(adultsInput.value, 10) || 0;
    const children = parseInt(childrenInput.value, 10) || 0;
    const totalPeople = adults + children;

    const rates = PRICING[selectedType];
    let subtotal = rates.base + (adults * rates.adult) + (children * rates.child);

    // Process add-ons
    if (addLunch.checked) {
      subtotal += totalPeople * parseFloat(addLunch.value);
    }
    
    if (addVip.checked) {
      subtotal += parseFloat(addVip.value);
    }

    // Format currency
    calcTotal.textContent = `R$ ${subtotal.toFixed(2).replace('.', ',')}`;
    return subtotal;
  };

  // Set listeners on calculator elements
  if (calcType && adultsInput && childrenInput && addLunch && addVip) {
    calcType.addEventListener('change', calculateTotal);
    addLunch.addEventListener('change', calculateTotal);
    addVip.addEventListener('change', calculateTotal);
    
    // Initial run
    calculateTotal();
  }

  // Pre-fill and redirect to WhatsApp API
  const handleWhatsappSend = () => {
    const totalEstimate = calcTotal.textContent;
    const typeLabel = calcType.options[calcType.selectedIndex].text;
    const adults = adultsInput.value;
    const children = childrenInput.value;
    
    // Gather add-ons text
    let addons = [];
    if (addLunch.checked) addons.push("Almoço no Restaurante");
    if (addVip.checked) addons.push("Acesso Área VIP");
    const addonsText = addons.length > 0 ? addons.join(", ") : "Nenhum";

    // Format message details
    const message = `Olá, Acquaville Park Show! Gostaria de fazer uma reserva/orçamento com base na simulação do site:\n\n` + 
                    `📌 *Tipo de Atividade:* ${typeLabel}\n` +
                    `👥 *Adultos:* ${adults}\n` +
                    `👶 *Crianças:* ${children}\n` +
                    `✨ *Serviços Extras:* ${addonsText}\n` +
                    `💰 *Valor Estimado:* ${totalEstimate}\n\n` +
                    `Como posso dar prosseguimento à reserva? Muito obrigado!`;

    const encodedMessage = encodeURIComponent(message);
    const whatsappUrl = `https://wa.me/5522925486571?text=${encodedMessage}`;
    
    window.open(whatsappUrl, '_blank');
  };

  if (btnSendWhatsapp) {
    btnSendWhatsapp.addEventListener('click', handleWhatsappSend);
  }

  // ==========================================================================
  // Privacy Policy Modal
  // ==========================================================================
  const modal = document.getElementById('policy-modal');
  const btnOpenPolicy = document.getElementById('btn-open-policy');
  const btnClosePolicy = document.getElementById('btn-close-policy');
  const btnClosePolicyFooter = document.getElementById('btn-close-policy-footer');

  const openModal = () => {
    modal.classList.add('open');
    modal.setAttribute('aria-hidden', 'false');
    document.body.style.overflow = 'hidden'; // Stop background scrolling
  };

  const closeModal = () => {
    modal.classList.remove('open');
    modal.setAttribute('aria-hidden', 'true');
    document.body.style.overflow = ''; // Restore scrolling
  };

  if (modal && btnOpenPolicy && btnClosePolicy && btnClosePolicyFooter) {
    btnOpenPolicy.addEventListener('click', openModal);
    btnClosePolicy.addEventListener('click', closeModal);
    btnClosePolicyFooter.addEventListener('click', closeModal);

    // Close on overlay click
    modal.addEventListener('click', (event) => {
      if (event.target === modal) {
        closeModal();
      }
    });

    // Close on Escape key press
    window.addEventListener('keydown', (event) => {
      if (event.key === 'Escape' && modal.classList.contains('open')) {
        closeModal();
      }
    });
  }
});
