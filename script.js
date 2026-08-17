document.addEventListener('DOMContentLoaded', () => {
    const menuToggle = document.getElementById('menuToggle');
    const mobileNav = document.getElementById('mobileNav');
    const navLinks = document.querySelectorAll('.nav-item, .side-link');
    const sections = document.querySelectorAll('section, main');
    const mainContent = document.getElementById('main-content') || document.querySelector('main');
    const floatBtns = document.querySelector('.floating-actions');
    const headerNav = document.querySelector('.navbar-glass');

    function toggleMenu() {
        const isActive = mobileNav.classList.toggle('active');
        if (mainContent) mainContent.classList.toggle('content-blur', isActive);
        
        const bars = menuToggle.querySelectorAll('span');
        if (isActive) {
            bars[0].style.transform = 'rotate(45deg) translate(5px, 6px)';
            bars[1].style.opacity = '0';
            bars[2].style.transform = 'rotate(-45deg) translate(5px, -6px)';
        } else {
            bars[0].style.transform = 'none';
            bars[1].style.opacity = '1';
            bars[2].style.transform = 'none';
        }
    }

    if (menuToggle) {
        menuToggle.addEventListener('click', toggleMenu);
    }

    navLinks.forEach(link => {
        link.addEventListener('click', (e) => {
            if (mobileNav.classList.contains('active')) {
                toggleMenu();
            }
        });
    });

    window.addEventListener('scroll', () => {
        const scrollY = window.scrollY;

        if (headerNav) {
            if (scrollY > 50) {
                headerNav.style.padding = '8px 25px';
                headerNav.style.background = 'rgba(255, 255, 255, 0.95)';
            } else {
                headerNav.style.padding = '12px 35px';
                headerNav.style.background = 'rgba(255, 255, 255, 0.25)';
            }
        }

        if (floatBtns) {
            if (scrollY > 300) {
                floatBtns.style.opacity = '1';
                floatBtns.style.transform = 'translateY(0)';
            } else {
                floatBtns.style.opacity = '0';
                floatBtns.style.transform = 'translateY(50px)';
            }
        }

        let current = "";
        sections.forEach((section) => {
            const sectionTop = section.offsetTop;
            const sectionHeight = section.clientHeight;
            if (scrollY >= sectionTop - sectionHeight / 3) {
                current = section.getAttribute("id");
            }
        });

        navLinks.forEach((link) => {
            link.classList.remove("active");
            if (link.getAttribute("href").includes(current)) {
                link.classList.add("active");
            }
        });
    });

    const genericObserver = new IntersectionObserver((entries) => {
        entries.forEach((entry) => {
            if (entry.isIntersecting) {
                entry.target.style.opacity = '1';
                entry.target.style.transform = entry.target.dataset.transform || 'translateY(0) scale(1)';
            }
        });
    }, { threshold: 0.15 });

    const aboutSection = document.querySelector('.about-container');
    if (aboutSection) {
        aboutSection.style.opacity = '0';
        aboutSection.style.transform = 'translateY(50px)';
        aboutSection.style.transition = 'all 1s cubic-bezier(0.4, 0, 0.2, 1)';
        genericObserver.observe(aboutSection);
    }

    document.querySelectorAll('.service-glass-card').forEach((card, index) => {
        card.style.opacity = '0';
        card.style.transform = 'translateY(50px)';
        card.style.transition = `all 0.6s ease-out ${index * 0.1}s`;
        genericObserver.observe(card);
    });

    document.querySelectorAll('.review-card').forEach((card, index) => {
        card.style.opacity = '0';
        card.style.transform = 'translateY(30px)';
        card.style.transition = `all 0.6s ease-out ${index * 0.1}s`;
        genericObserver.observe(card);
    });

    document.querySelectorAll('.why-feature-box').forEach((box, index) => {
        box.style.opacity = '0';
        box.style.transform = 'translateY(60px)';
        box.style.transition = `all 0.8s cubic-bezier(0.175, 0.885, 0.32, 1.275) ${index * 0.1}s`;
        genericObserver.observe(box);
    });

    document.querySelectorAll('.glass-contact-card, .contact-group').forEach((el, index) => {
        el.style.opacity = '0';
        el.style.transform = 'scale(0.9)';
        el.dataset.transform = 'scale(1)';
        el.style.transition = `all 0.6s cubic-bezier(0.175, 0.885, 0.32, 1.275) ${index * 0.1}s`;
        genericObserver.observe(el);
    });

    document.addEventListener('mousemove', (e) => {
        const x = (window.innerWidth - e.pageX * 2) / 100;
        const y = (window.innerHeight - e.pageY * 2) / 100;
        document.querySelectorAll('.floating-bus').forEach(bus => {
            bus.style.transform = `translate(${x}px, ${y}px)`;
        });
    });
});