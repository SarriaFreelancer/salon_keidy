// Key Nails - JavaScript Interactive Controller
// Phone number for WhatsApp bookings
const WHATSAPP_PHONE = '573106173888';

// State management for booking modal
let currentStep = 1;
let selectedService = '';
let selectedServicePrice = '';
let selectedDate = '';
let selectedTime = '';

document.addEventListener('DOMContentLoaded', () => {
  // Mobile Menu Toggle
  const mobileMenuBtn = document.getElementById('mobileMenuBtn');
  const mobileMenu = document.getElementById('mobileMenu');
  
  if (mobileMenuBtn && mobileMenu) {
    mobileMenuBtn.addEventListener('click', () => {
      mobileMenu.classList.toggle('hidden');
    });
  }

  // Set default date as tomorrow
  const dateInput = document.getElementById('bookingDate');
  if (dateInput) {
    const tomorrow = new Date();
    tomorrow.setDate(tomorrow.getDate() + 1);
    const yyyy = tomorrow.getFullYear();
    const mm = String(tomorrow.getMonth() + 1).padStart(2, '0');
    const dd = String(tomorrow.getDate()).padStart(2, '0');
    dateInput.min = `${yyyy}-${mm}-${dd}`;
    dateInput.value = `${yyyy}-${mm}-${dd}`;
  }

  // Smooth scroll links
  document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
      const targetId = this.getAttribute('href');
      if (targetId === '#') return;
      
      const targetEl = document.querySelector(targetId);
      if (targetEl) {
        e.preventDefault();
        targetEl.scrollIntoView({
          behavior: 'smooth'
        });
        if (mobileMenu && !mobileMenu.classList.contains('hidden')) {
          mobileMenu.classList.add('hidden');
        }
      }
    });
  });
});

// Modal Control Functions
function openBookingModal(defaultService = '') {
  const modal = document.getElementById('bookingModal');
  if (modal) {
    modal.classList.remove('hidden');
    modal.classList.add('flex');
    document.body.style.overflow = 'hidden';
    
    // Reset or pre-select step
    if (defaultService) {
      selectService(defaultService);
    } else {
      goToStep(1);
    }
  }
}

function closeBookingModal() {
  const modal = document.getElementById('bookingModal');
  if (modal) {
    modal.classList.add('hidden');
    modal.classList.remove('flex');
    document.body.style.overflow = 'auto';
  }
}

// Step Navigation
function goToStep(step) {
  currentStep = step;
  
  // Update step visual indicators
  document.querySelectorAll('.step-indicator').forEach((el, idx) => {
    const stepNum = idx + 1;
    const badge = el.querySelector('.step-badge');
    const label = el.querySelector('.step-label');
    
    if (stepNum === step) {
      badge.classList.remove('bg-gray-200', 'text-gray-600');
      badge.classList.add('bg-[#d67b8c]', 'text-white');
      label.classList.add('font-semibold', 'text-[#b85466]');
    } else if (stepNum < step) {
      badge.classList.remove('bg-gray-200', 'text-gray-600', 'bg-[#d67b8c]');
      badge.classList.add('bg-[#fae1e6]', 'text-[#b85466]');
      label.classList.remove('font-semibold');
    } else {
      badge.classList.remove('bg-[#d67b8c]', 'text-white', 'bg-[#fae1e6]');
      badge.classList.add('bg-gray-200', 'text-gray-600');
      label.classList.remove('font-semibold', 'text-[#b85466]');
    }
  });

  // Hide all step content panels
  document.getElementById('step1Content').classList.add('hidden');
  document.getElementById('step2Content').classList.add('hidden');
  document.getElementById('step3Content').classList.add('hidden');

  // Show active step
  document.getElementById(`step${step}Content`).classList.remove('hidden');
}

// Service Selection
function selectService(serviceName, price = '') {
  selectedService = serviceName;
  selectedServicePrice = price;

  // Highlight selected card visually
  document.querySelectorAll('.service-option').forEach(card => {
    if (card.dataset.service === serviceName) {
      card.classList.add('border-[#d67b8c]', 'bg-[#fdf2f4]', 'ring-2', 'ring-[#d67b8c]');
    } else {
      card.classList.remove('border-[#d67b8c]', 'bg-[#fdf2f4]', 'ring-2', 'ring-[#d67b8c]');
    }
  });

  // Automatically go to step 2 after brief delay
  setTimeout(() => {
    goToStep(2);
  }, 200);
}

// Time Selection
function selectTimeSlot(btn, time) {
  selectedTime = time;
  document.querySelectorAll('.time-slot-btn').forEach(b => {
    b.classList.remove('bg-[#d67b8c]', 'text-white', 'border-[#d67b8c]');
    b.classList.add('border-gray-200', 'hover:border-[#d67b8c]', 'text-gray-700');
  });

  btn.classList.remove('border-gray-200', 'hover:border-[#d67b8c]', 'text-gray-700');
  btn.classList.add('bg-[#d67b8c]', 'text-white', 'border-[#d67b8c]');
}

// Validate Step 2 and proceed to Step 3
function validateAndGoToStep3() {
  const dateInput = document.getElementById('bookingDate').value;
  if (!dateInput) {
    alert('Por favor selecciona una fecha para tu cita.');
    return;
  }
  if (!selectedTime) {
    alert('Por favor selecciona una hora disponible.');
    return;
  }

  selectedDate = dateInput;
  goToStep(3);

  // Update summary in step 3
  document.getElementById('summaryService').textContent = selectedService || 'Servicio Personalizado';
  document.getElementById('summaryDate').textContent = formatDate(selectedDate);
  document.getElementById('summaryTime').textContent = selectedTime;
}

// Helper to format YYYY-MM-DD to friendly Spanish date
function formatDate(dateStr) {
  if (!dateStr) return '';
  const parts = dateStr.split('-');
  const date = new Date(parts[0], parts[1] - 1, parts[2]);
  const options = { weekday: 'long', year: 'numeric', month: 'long', day: 'numeric' };
  return date.toLocaleDateString('es-ES', options);
}

// Send Final Booking via WhatsApp
function submitBookingToWhatsApp() {
  const clientName = document.getElementById('clientName').value.trim();
  const clientPhone = document.getElementById('clientPhone').value.trim();
  const clientNotes = document.getElementById('clientNotes').value.trim();

  if (!clientName) {
    alert('Por favor ingresa tu nombre completo.');
    document.getElementById('clientName').focus();
    return;
  }

  if (!clientPhone) {
    alert('Por favor ingresa tu número de teléfono.');
    document.getElementById('clientPhone').focus();
    return;
  }

  // Format date display
  const formattedDate = formatDate(selectedDate);

  // Build WhatsApp text
  let message = `¡Hola *Key Nails Studio*! 💕✨\n`;
  message += `Me gustaría agendar una cita con la siguiente información:\n\n`;
  message += `👤 *Cliente:* ${clientName}\n`;
  message += `📞 *Teléfono:* ${clientPhone}\n`;
  message += `💅 *Servicio:* ${selectedService}\n`;
  message += `📅 *Fecha:* ${formattedDate}\n`;
  message += `⏰ *Hora:* ${selectedTime}\n`;
  
  if (clientNotes) {
    message += `📝 *Notas adicionales:* ${clientNotes}\n`;
  }
  
  message += `\nQuedo a la espera de su confirmación. ¡Muchas gracias! 💕`;

  // Encode text for URL
  const encodedMsg = encodeURIComponent(message);
  const whatsappUrl = `https://wa.me/${WHATSAPP_PHONE}?text=${encodedMsg}`;

  // Open WhatsApp in new window
  window.open(whatsappUrl, '_blank');

  // Close modal
  closeBookingModal();
}
