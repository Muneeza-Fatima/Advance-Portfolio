/**
 * Advanced Front-End Developer Dynamic Script Engine
 */
document.addEventListener("DOMContentLoaded", () => {
    
    // 1. Advance Loader dismiss framework
    const loader = document.getElementById('loadingScreen');
    const dismissLoader = () => {
        if (loader) {
            loader.style.opacity = '0';
            setTimeout(() => loader.style.display = 'none', 500);
        }
    };
    window.addEventListener('load', dismissLoader);
    setTimeout(dismissLoader, 1500); // Fail-safe fallback

    // 2. Lenis Smooth Scroll Initialization
    if (typeof Lenis !== 'undefined') {
        const lenis = new Lenis({
            duration: 1.2,
            easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
            orientation: 'vertical',
            smoothWheel: true,
        });
        function raf(time) {
            lenis.raf(time);
            requestAnimationFrame(raf);
        }
        requestAnimationFrame(raf);
    }

    // 3. AOS Animations Engine
    if (typeof AOS !== 'undefined') {
        AOS.init({ duration: 1000, once: true });
    }

    // 4. Fixed Fine Pointer System (Does NOT hide original cursor)
    const cursor = document.querySelector('.custom-cursor');
    const trail = document.querySelector('.cursor-trail');
    let mouseX = 0, mouseY = 0, ballX = 0, ballY = 0;

    window.addEventListener('mousemove', (e) => {
        mouseX = e.clientX;
        mouseY = e.clientY;
        
        if (cursor) {
            cursor.style.left = mouseX + 'px';
            cursor.style.top = mouseY + 'px';
        }
    });

    function animateTrail() {
        ballX += (mouseX - ballX) * 0.12;
        ballY += (mouseY - ballY) * 0.12;
        
        if (trail) {
            trail.style.left = ballX + 'px';
            trail.style.top = ballY + 'px';
        }
        requestAnimationFrame(animateTrail);
    }
    animateTrail();

    // Custom hover scaling responses for luxury feel
    document.querySelectorAll('a, button, .card').forEach(item => {
        item.addEventListener('mouseenter', () => {
            if (cursor) cursor.style.transform = 'translate(-50%, -50%) scale(2.5)';
        });
        item.addEventListener('mouseleave', () => {
            if (cursor) cursor.style.transform = 'translate(-50%, -50%) scale(1)';
        });
    });

    // 5. Magnetic Component Engine (GSAP Driven)
    if (typeof gsap !== 'undefined') {
        document.querySelectorAll('.magnetic-target, .nav-btn-magnetic').forEach(btn => {
            btn.addEventListener('mousemove', (e) => {
                const rect = btn.getBoundingClientRect();
                const x = e.clientX - rect.left - (rect.width / 2);
                const y = e.clientY - rect.top - (rect.height / 2);
                gsap.to(btn, { x: x * 0.3, y: y * 0.3, duration: 0.3 });
            });
            btn.addEventListener('mouseleave', () => {
                gsap.to(btn, { x: 0, y: 0, duration: 0.5, ease: 'elastic.out(1, 0.3)' });
            });
        });
    }

    // 6. Automatic Typed Text Machine Initialization (Perfect Balanced Speed)
    if (document.querySelector('#typed-text') && typeof Typed !== 'undefined') {
        new Typed('#typed-text', {
            strings: ['Custom Websites', 'Interactive Layouts', 'Clean Semantic Code', 'Mobile-First Design'],
            typeSpeed: 45,  // Phele 60 tha, ab 45 hai - thoda sa fast aur bilkul smooth!
            backSpeed: 25,  // Mitanay ki speed ko bhi halka sa snappy kiya hai
            backDelay: 2000, // Text screen par 2 seconds rukega (na zyada slow, na zyada fast)
            loop: true,
            showCursor: false
        });
    }

    // 7. 3D Premium Card Tilt Mechanism
    const cardElement = document.getElementById('tiltCard');
    if (cardElement && typeof VanillaTilt !== 'undefined') {
        VanillaTilt.init(cardElement, {
            max: 5,
            speed: 1000
        });
    }

    // 8. Mobile Responsive Drawer Toggle Interaction
    const menuToggle = document.getElementById('menuToggle');
    const navLinks = document.getElementById('navLinks');
    const toggleIcon = menuToggle ? menuToggle.querySelector('i') : null;

    if (menuToggle && navLinks) {
        menuToggle.addEventListener('click', () => {
            navLinks.classList.toggle('nav-active');
            
            if (toggleIcon) {
                if (navLinks.classList.contains('nav-active')) {
                    toggleIcon.classList.remove('fa-bars');
                    toggleIcon.classList.add('fa-xmark');
                } else {
                    toggleIcon.classList.remove('fa-xmark');
                    toggleIcon.classList.add('fa-bars');
                }
            }
        });

        // Close state automatically when a link is clicked
        document.querySelectorAll('.nav-links a').forEach(link => {
            link.addEventListener('click', () => {
                navLinks.classList.remove('nav-active');
                if (toggleIcon) {
                    toggleIcon.classList.remove('fa-xmark');
                    toggleIcon.classList.add('fa-bars');
                }
            });
        });
    }
});
// 9. Contact Form API Integration (Web3Forms)
const contactForm = document.querySelector('#contact form');

if (contactForm) {
    contactForm.addEventListener('submit', async (e) => {
        e.preventDefault();

        const submitBtn = contactForm.querySelector('button[type="submit"]');
        const originalBtnText = submitBtn.textContent;

        submitBtn.textContent = 'Sending...';
        submitBtn.disabled = true;

        const formData = new FormData(contactForm);
        formData.append("access_key", "dc677e02-40cf-4012-be9e-6df25705dba1");

        try {
            const response = await fetch('https://api.web3forms.com/submit', {
                method: 'POST',
                body: formData
            });

            const result = await response.json();
            const messageBox = document.getElementById("formMessage");

            if (result.success) {
                messageBox.className = "form-message success";
                messageBox.textContent = "✅ Message sent successfully!";
                contactForm.reset();
            } else {
                throw new Error(result.message || "Submission failed");
            }
        } catch (error) {
            console.error("Submission Error:", error);

            const messageBox = document.getElementById("formMessage");
            messageBox.className = "form-message error";
            messageBox.textContent = "❌ Something went wrong. Please try again.";
        } finally {
            submitBtn.textContent = originalBtnText;
            submitBtn.disabled = false;

            setTimeout(() => {
                const messageBox = document.getElementById("formMessage");
                if (messageBox) {
                    messageBox.className = "form-message";
                    messageBox.textContent = "";
                }
            }, 4000);
        }
    });
}

