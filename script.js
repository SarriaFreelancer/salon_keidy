/* Key Nails Studio - Interactive Script */

// Toggle Mobile Navigation Menu
function toggleMenu() {
  const menu = document.getElementById('mobileMenu');
  if (menu) {
    menu.classList.toggle('open');
  }
}

// Modal Control
function openModal() {
  const modal = document.getElementById('modal');
  if (modal) {
    modal.classList.remove('hidden');
    document.body.style.overflow = 'hidden';
    goStep(1);
  }
}

function closeModal() {
  const modal = document.getElementById('modal');
  if (modal) {
    modal.classList.add('hidden');
    document.body.style.overflow = '';
  }
}

// Close Modal on Background Click & Handle Date Change
document.addEventListener('DOMContentLoaded', () => {
  const modal = document.getElementById('modal');
  if (modal) {
    modal.addEventListener('click', function (e) {
      if (e.target === this) closeModal();
    });
  }

  // Set default date picker to tomorrow & attach change event listener
  const bookingDate = document.getElementById('bookingDate');
  if (bookingDate) {
    const tomorrow = new Date();
    tomorrow.setDate(tomorrow.getDate() + 1);
    const yyyy = tomorrow.getFullYear();
    const mm = String(tomorrow.getMonth() + 1).padStart(2, '0');
    const dd = String(tomorrow.getDate()).padStart(2, '0');
    bookingDate.min = `${yyyy}-${mm}-${dd}`;
    bookingDate.value = `${yyyy}-${mm}-${dd}`;
    
    // Update available time slots based on default date
    updateTimeSlots(bookingDate.value);

    // Listen for date changes
    bookingDate.addEventListener('change', (e) => {
      updateTimeSlots(e.target.value);
    });
  }
});

// Update Available Time Slots (Mon-Fri: >= 1:00 PM | Sat-Sun: From 8:00 AM)
function updateTimeSlots(dateString) {
  const timeGrid = document.getElementById('timeGrid');
  if (!timeGrid) return;

  selectedTime = ''; // Reset selection

  const parts = dateString.split('-');
  // Year, Month (0-indexed), Day
  const d = new Date(parts[0], parts[1] - 1, parts[2]);
  const dayOfWeek = d.getDay(); // 0: Sunday, 6: Saturday, 1-5: Mon-Fri

  const isWeekend = (dayOfWeek === 0 || dayOfWeek === 6);

  let availableTimes = [];

  if (isWeekend) {
    // Weekend: All day starting 8:00 AM
    availableTimes = [
      '08:00 AM', '09:30 AM', '11:00 AM', 
      '01:00 PM', '02:30 PM', '04:00 PM', '05:30 PM'
    ];
  } else {
    // Monday to Friday: Only from 1:00 PM onwards
    availableTimes = [
      '01:00 PM', '02:30 PM', '04:00 PM', '05:30 PM', '06:30 PM'
    ];
  }

  timeGrid.innerHTML = '';
  availableTimes.forEach(timeStr => {
    const btn = document.createElement('button');
    btn.type = 'button';
    btn.className = 'time-btn';
    btn.textContent = timeStr;
    btn.onclick = function() { selectTime(this, timeStr); };
    timeGrid.appendChild(btn);
  });
}

// Step Navigation & Booking Logic
let selectedSvc = '';
let selectedTime = '';

function goStep(stepNumber) {
  ['step1', 'step2', 'step3'].forEach((id, index) => {
    const el = document.getElementById(id);
    if (el) {
      el.classList.toggle('hidden', index + 1 !== stepNumber);
    }
  });

  for (let i = 1; i <= 3; i++) {
    const badge = document.getElementById('sb' + i);
    const label = document.getElementById('sl' + i);
    if (badge && label) {
      if (i < stepNumber) {
        badge.className = 'step-badge done';
        label.className = 'step-label active';
      } else if (i === stepNumber) {
        badge.className = 'step-badge active';
        label.className = 'step-label active';
      } else {
        badge.className = 'step-badge pending';
        label.className = 'step-label pending';
      }
    }
  }
}

function selectSvc(element, serviceName) {
  document.querySelectorAll('.svc-option').forEach(opt => opt.classList.remove('selected'));
  element.classList.add('selected');
  selectedSvc = serviceName;
  setTimeout(() => goStep(2), 250);
}

function selectTime(element, timeString) {
  document.querySelectorAll('.time-btn').forEach(btn => btn.classList.remove('selected'));
  element.classList.add('selected');
  selectedTime = timeString;
}

function gotoStep3() {
  const dateValue = document.getElementById('bookingDate').value;
  if (!dateValue) {
    alert('Por favor selecciona una fecha para tu cita.');
    return;
  }
  if (!selectedTime) {
    alert('Por favor selecciona un horario disponible.');
    return;
  }

  const parts = dateValue.split('-');
  const d = new Date(parts[0], parts[1] - 1, parts[2]);
  const dateOptions = { weekday: 'long', year: 'numeric', month: 'long', day: 'numeric' };
  
  document.getElementById('sumSvc').textContent = selectedSvc || 'Servicio Personalizado';
  document.getElementById('sumDate').textContent = d.toLocaleDateString('es-ES', dateOptions);
  document.getElementById('sumTime').textContent = selectedTime;
  
  goStep(3);
}

function sendToWhatsApp() {
  const clientName = document.getElementById('clientName').value.trim();
  const clientPhone = document.getElementById('clientPhone').value.trim();
  const clientNotes = document.getElementById('clientNotes').value.trim();

  if (!clientName) {
    alert('Por favor ingresa tu nombre completo.');
    return;
  }
  if (!clientPhone) {
    alert('Por favor ingresa tu teléfono.');
    return;
  }

  let rawDate = document.getElementById('sumDate').textContent;
  if (rawDate) {
    rawDate = rawDate.charAt(0).toUpperCase() + rawDate.slice(1);
  }

  // Unicode Escape Sequences for Emojis to guarantee 100% UTF-8 compatibility
  let message = "\u2728 \u00A1Hola, Key Nails Studio!\n\n";
  message += "Quisiera agendar una cita. Les comparto mis datos:\n\n";
  message += "\uD83D\uDC64 Nombre: " + clientName + "\n";
  message += "\uD83D\uDCF1 Tel\u00E9fono: " + clientPhone + "\n";
  message += "\uD83D\uDC85 Servicio: " + selectedSvc + "\n";
  message += "\uD83D\uDCC5 Fecha: " + rawDate + "\n";
  message += "\uD83D\uDD50 Hora: " + selectedTime + "\n";
  if (clientNotes) {
    message += "\uD83D\uDCDD Notas: " + clientNotes + "\n";
  }
  message += "\n\u00BFPodr\u00EDan confirmarme la disponibilidad para esta fecha y hora?\n\n";
  message += "\uD83D\uDC97 \u00A1Muchas gracias! Quedo atento a su confirmaci\u00F3n.";

  const targetUrl = "https://wa.me/573232252775?text=" + encodeURIComponent(message);
  window.open(targetUrl, '_blank');
  closeModal();
}
