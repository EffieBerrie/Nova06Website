// ========== NAVBAR SCROLL ==========
const navbar = document.querySelector('.navbar-custom');
window.addEventListener('scroll', () => {
    if (window.scrollY > 50) {
        navbar.classList.add('scrolled');
    } else {
        navbar.classList.remove('scrolled');
    }
});

// ========== SCROLL REVEAL ==========
function revealOnScroll() {
    const reveals = document.querySelectorAll('.reveal');
    reveals.forEach(el => {
        const top = el.getBoundingClientRect().top;
        const windowHeight = window.innerHeight;
        if (top < windowHeight - 80) {
            el.classList.add('active');
        }
    });
}
window.addEventListener('scroll', revealOnScroll);
window.addEventListener('load', revealOnScroll);

// ========== COUNTER ANİMASYONU ==========
function animateCounters() {
    const counters = document.querySelectorAll('.counter');
    counters.forEach(counter => {
        if (counter.dataset.animated) return;
        const rect = counter.getBoundingClientRect();
        if (rect.top > window.innerHeight) return;

        counter.dataset.animated = 'true';
        const target = parseInt(counter.dataset.target);
        const suffix = counter.dataset.suffix || '';
        const duration = 2000;
        const step = target / (duration / 16);
        let current = 0;

        const timer = setInterval(() => {
            current += step;
            if (current >= target) {
                current = target;
                clearInterval(timer);
            }
            counter.textContent = Math.floor(current).toLocaleString('tr-TR') + suffix;
        }, 16);
    });
}
window.addEventListener('scroll', animateCounters);
window.addEventListener('load', animateCounters);

// ========== SSS ACCORDION ==========
document.querySelectorAll('.faq-question').forEach(q => {
    q.addEventListener('click', () => {
        const parent = q.parentElement;
        const wasActive = parent.classList.contains('active');

        document.querySelectorAll('.faq-item').forEach(item => item.classList.remove('active'));

        if (!wasActive) {
            parent.classList.add('active');
        }
    });
});

// ========== SMOOTH SCROLL ==========
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        const target = document.querySelector(this.getAttribute('href'));
        if (target) {
            e.preventDefault();
            const offset = 80;
            const top = target.getBoundingClientRect().top + window.pageYOffset - offset;
            window.scrollTo({ top, behavior: 'smooth' });

            const navCollapse = document.querySelector('.navbar-collapse');
            if (navCollapse && navCollapse.classList.contains('show')) {
                const bsCollapse = bootstrap.Collapse.getInstance(navCollapse);
                if (bsCollapse) bsCollapse.hide();
            }
        }
    });
});

// ========== TEKLİF FORMU ==========
const teklifForm = document.getElementById('teklifForm');
if (teklifForm) {
    teklifForm.addEventListener('submit', function(e) {
        e.preventDefault();

        const ad = document.getElementById('formAd').value;
        const telefon = document.getElementById('formTelefon').value;
        const tur = document.getElementById('formTur').value;
        const mesaj = document.getElementById('formMesaj').value;

        const wpMesaj = `Merhaba, web siteniz üzerinden teklif almak istiyorum.%0A%0AAd Soyad: ${ad}%0ATelefon: ${telefon}%0ASigorta Türü: ${tur}%0ANot: ${mesaj || 'Belirtilmedi'}`;

        window.open(`https://wa.me/905058213714?text=${wpMesaj}`, '_blank');

        const btn = teklifForm.querySelector('button[type="submit"]');
        const origText = btn.innerHTML;
        btn.innerHTML = '<i class="fa-solid fa-check me-2"></i>Talebiniz Alindi!';
        btn.style.background = '#27ae60';
        setTimeout(() => {
            btn.innerHTML = origText;
            btn.style.background = '';
            teklifForm.reset();
        }, 3000);
    });
}

// ========== AKTİF SAYFA İŞARETLE ==========
const currentPage = window.location.pathname.split('/').pop() || 'index.html';
document.querySelectorAll('.nav-link').forEach(link => {
    const href = link.getAttribute('href');
    if (href === currentPage || (currentPage === '' && href === 'index.html')) {
        link.classList.add('active');
    }
});
