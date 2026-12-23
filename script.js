(() => {
  'use strict';
  const WHATSAPP_NUMBER = '263776055634';
  const menuButton = document.getElementById('menu-toggle');
  const nav = document.getElementById('primary-nav');

  // Mobile navigation: keyboard-friendly and closes after a selection.
  const setMenu = (open) => {
    nav.classList.toggle('open', open);
    menuButton.setAttribute('aria-expanded', String(open));
    menuButton.querySelector('.menu-label').textContent = open ? 'Close' : 'Menu';
    menuButton.querySelector('.menu-icon').textContent = open ? '×' : '☰';
  };
  menuButton.addEventListener('click', () => setMenu(menuButton.getAttribute('aria-expanded') !== 'true'));
  nav.querySelectorAll('a').forEach(link => link.addEventListener('click', () => setMenu(false)));
  document.addEventListener('keydown', event => { if (event.key === 'Escape') setMenu(false); });
  window.addEventListener('resize', () => { if (window.innerWidth > 760) setMenu(false); });

  // Colour studio updates the illustration and prepares a WhatsApp message.
  const colourChoice = { wall: { name: 'Warm cream', colour: '#efe3c2' }, roof: { name: 'Brick red', colour: '#a63d32' } };
  const chosenColours = document.getElementById('chosen-colours');
  const sendColours = document.getElementById('send-colours');
  function updateColours() {
    document.getElementById('wall').setAttribute('fill', colourChoice.wall.colour);
    document.getElementById('roof').setAttribute('fill', colourChoice.roof.colour);
    chosenColours.textContent = `Walls: ${colourChoice.wall.name} · Roof: ${colourChoice.roof.name}`;
    const message = `Hi AstraX Paints, I would like to discuss a painting quote. My colour ideas are: walls - ${colourChoice.wall.name}; roof - ${colourChoice.roof.name}.`;
    sendColours.href = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`;
    document.querySelectorAll('.swatch').forEach(button => {
      const selected = colourChoice[button.dataset.part].name === button.dataset.name;
      button.setAttribute('aria-pressed', String(selected));
    });
  }
  document.querySelectorAll('.swatch').forEach(button => button.addEventListener('click', () => {
    colourChoice[button.dataset.part] = { name: button.dataset.name, colour: button.dataset.colour };
    updateColours();
  }));
  updateColours();

  // Quote form: no data is stored; the visitor reviews the message in WhatsApp.
  const quoteForm = document.getElementById('quote-form');
  quoteForm.addEventListener('submit', event => {
    event.preventDefault();
    if (!quoteForm.reportValidity()) return;
    const data = new FormData(quoteForm);
    const lines = [
      'Hi AstraX Paints, I would like a painting quote.',
      `Name: ${data.get('name')}`,
      `Phone: ${data.get('phone') || 'Not provided'}`,
      `Service: ${data.get('job')}`,
      `Area: ${data.get('town')}`,
      `Preferred timing: ${data.get('timing')}`,
      `Project details: ${data.get('details') || 'Not provided'}`
    ];
    const url = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(lines.join('\n'))}`;
    document.getElementById('form-status').textContent = 'Opening WhatsApp with your message. Please review it and press Send in WhatsApp.';
    const opened = window.open(url, '_blank');
    if (opened) opened.opener = null;
    else window.location.href = url;
  });

  // Accessible image lightbox for both project galleries.
  const lightbox = document.getElementById('lightbox');
  const lightboxImage = lightbox.querySelector('img');
  const closeLightbox = () => lightbox.close();
  document.querySelectorAll('[data-lightbox]').forEach(button => button.addEventListener('click', () => {
    lightboxImage.src = button.dataset.lightbox;
    lightboxImage.alt = button.dataset.alt || '';
    if (typeof lightbox.showModal === 'function') lightbox.showModal();
    else window.open(button.dataset.lightbox, '_blank', 'noopener');
  }));
  lightbox.querySelector('.lightbox-close').addEventListener('click', closeLightbox);
  lightbox.addEventListener('click', event => { if (event.target === lightbox) closeLightbox(); });
  lightbox.addEventListener('close', () => { lightboxImage.removeAttribute('src'); });

  // Current year in the footer.
  document.getElementById('year').textContent = new Date().getFullYear();
})();
