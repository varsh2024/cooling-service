const menuToggle = document.getElementById('menuToggle');
const mainNav = document.getElementById('mainNav');

menuToggle.addEventListener('click', () => {
  const isOpen = mainNav.classList.toggle('open');
  menuToggle.setAttribute('aria-expanded', String(isOpen));
  menuToggle.innerHTML = isOpen ? '<i class="fa-solid fa-xmark"></i>' : '<i class="fa-solid fa-bars"></i>';
});

mainNav.querySelectorAll('a').forEach(link => {
  link.addEventListener('click', () => {
    mainNav.classList.remove('open');
    menuToggle.setAttribute('aria-expanded', 'false');
    menuToggle.innerHTML = '<i class="fa-solid fa-bars"></i>';
  });
});

document.querySelectorAll('[data-service]').forEach(link => {
  link.addEventListener('click', () => {
    document.getElementById('serviceType').value = link.dataset.service;
  });
});

const bookingForm = document.getElementById('bookingForm');
const toast = document.getElementById('toast');
let toastTimer;
function showToast(message) {
  toast.textContent = message;
  toast.classList.add('show');
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => toast.classList.remove('show'), 2800);
}

bookingForm.addEventListener('submit', event => {
  event.preventDefault();
  if (!bookingForm.reportValidity()) return;

  const formData = new FormData(bookingForm);
  const name = String(formData.get('name')).trim();
  const phone = String(formData.get('phone')).trim();
  const area = String(formData.get('area')).trim();
  const service = String(formData.get('service')).trim();
  const issue = String(formData.get('issue') || '').trim();

  const message = [
    'Hello Moksha Cooling Solutions, I would like to request an AC service.',
    '',
    `Name: ${name}`,
    `Phone: ${phone}`,
    `Area: ${area}`,
    `Service: ${service}`,
    issue ? `Details: ${issue}` : ''
  ].filter(Boolean).join('\n');

  const whatsappUrl = `https://wa.me/917411262831?text=${encodeURIComponent(message)}`;
  const newWindow = window.open(whatsappUrl, '_blank', 'noopener,noreferrer');
  if (!newWindow) window.location.href = whatsappUrl;
  showToast('Opening WhatsApp with your booking details…');
});

document.getElementById('year').textContent = new Date().getFullYear();
