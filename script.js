// Header background on scroll
const header = document.getElementById('siteHeader');
window.addEventListener('scroll', () => {
	header.classList.toggle('scrolled', window.scrollY > 40);
});

// Mobile nav toggle
const navToggle = document.getElementById('navToggle');
const navList = document.getElementById('navList');
navToggle.addEventListener('click', () => navList.classList.toggle('open'));

navList.querySelectorAll('a').forEach(a => a.addEventListener('click', () => navList.classList.remove('open')));


// Close mobile nav when clicking outside
document.addEventListener('click', (e) => {
    if (
        navList.classList.contains('open') &&
        !navList.contains(e.target) &&
        !navToggle.contains(e.target)
    ) {
        navList.classList.remove('open');
    }
});

// Scroll reveal
const revealEls = document.querySelectorAll('.reveal');
const io = new IntersectionObserver((entries) => {
	entries.forEach(e => { if (e.isIntersecting) { e.target.classList.add('in'); io.unobserve(e.target); } });
}, { threshold: 0.15 });
revealEls.forEach(el => io.observe(el));

// Booking form -> email + WhatsApp
const form = document.getElementById('bookingForm');
const statusEl = document.getElementById('formStatus');
const OWNER_EMAIL = 'book@geleandglow.studio';
const OWNER_WHATSAPP = '2349127343368';

const sessionType = document.getElementById('sessionType');
const locationField = document.getElementById('locationField');
const locationInput = document.getElementById('servicelocation');
const mapLink = document.getElementById('mapLink');
const mapPreview = document.getElementById('mapPreview');

function updateLocationFields() {
	const isHomeService = sessionType.value === 'Home Service / Private Session';
	locationField.classList.toggle('hidden', !isHomeService);
	locationInput.required = isHomeService;
	if (!isHomeService) {
		locationInput.value = '';
		mapLink.removeAttribute('href');
		mapPreview.src = '';
		return;
	}
	updateMapPreview();
}

function updateMapPreview() {
	const query = locationInput.value.trim();
	if (!query) {
		mapLink.removeAttribute('href');
		mapPreview.src = '';
		return;
	}
	const mapsQuery = encodeURIComponent(query);
	const mapsUrl = `https://www.google.com/maps/search/?api=1&query=${mapsQuery}`;
	mapLink.href = mapsUrl;
	mapPreview.src = `https://www.google.com/maps?q=${mapsQuery}&z=14&output=embed`;
}

sessionType.addEventListener('change', updateLocationFields);
locationInput.addEventListener('input', updateMapPreview);

function buildMessage(){
	const name = document.getElementById('name').value.trim();
	const phone = document.getElementById('phone').value.trim();
	const email = document.getElementById('email').value.trim();
	const service = document.getElementById('service').value;
	const sessionMode = sessionType.value;
	const date = document.getElementById('date').value;
	const time = document.getElementById('time').value;
	const message = document.getElementById('message').value.trim();
	const location = locationInput.value.trim();
	const mapUrl = mapLink.getAttribute('href') || '—';
	const body =
`New booking request

Name: ${name}
Phone: ${phone}
Email: ${email}
Service: ${service}
Session type: ${sessionMode}
Preferred date: ${date}
Preferred time: ${time}
${sessionMode === 'Home Service / Private Session' ? `Home service location: ${location}\nGoogle Maps: ${mapUrl}\n` : ''}
Notes:
${message || '—'}`;
	return { name, service, date, time, sessionMode, body };
}

form.addEventListener('submit', (e) => {
	e.preventDefault();
	if (!form.checkValidity()) { form.reportValidity(); return; }
	const { name, service, date, time, sessionMode, body } = buildMessage();
	const subject = encodeURIComponent(`Booking request — ${service || 'Makeup Session'} (${sessionMode || 'Studio'}) (${name})`);
	const mailto = `mailto:${OWNER_EMAIL}?subject=${subject}&body=${encodeURIComponent(body)}`;
	window.location.href = mailto;
	statusEl.textContent = 'Opening your email app with the booking details filled in...';
	statusEl.classList.add('show');
});

document.getElementById('waBtn').addEventListener('click', () => {
	if (!form.checkValidity()) { form.reportValidity(); return; }
	const { body } = buildMessage();
	const waUrl = `https://wa.me/${OWNER_WHATSAPP}?text=${encodeURIComponent(body)}`;
	window.open(waUrl, '_blank');
});

updateLocationFields();
