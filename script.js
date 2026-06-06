/**
 * Christianah Daniels Portfolio - Core Interactions
 * Main script handling animations, canvas backgrounds, carousel slider, and forms.
 */

document.addEventListener('DOMContentLoaded', () => {
    
    // ==========================================================================
    // 1. Mobile Menu Handling
    // ==========================================================================
    const menuToggle = document.getElementById('menu-toggle');
    const navMenu = document.getElementById('nav-menu');
    const navLinks = document.querySelectorAll('.nav-link, .nav-btn');

    if (menuToggle && navMenu) {
        menuToggle.addEventListener('click', () => {
            menuToggle.classList.toggle('active');
            navMenu.classList.toggle('active');
        });

        // Close menu when clicking on a link
        navLinks.forEach(link => {
            link.addEventListener('click', () => {
                menuToggle.classList.remove('active');
                navMenu.classList.remove('active');
            });
        });

        window.addEventListener('resize', () => {
            if (window.innerWidth > 768) {
                menuToggle.classList.remove('active');
                navMenu.classList.remove('active');
            }
        });
    }

    // ==========================================================================
    // 2. Canvas Particles Background (Hero Section)
    // ==========================================================================
    const canvas = document.getElementById('hero-canvas');
    if (canvas) {
        const ctx = canvas.getContext('2d');
        let particles = [];
        let animationFrameId;

        // Particle Class
        class Particle {
            constructor() {
                this.x = Math.random() * (canvas.width || 800);
                this.y = Math.random() * (canvas.height || 600);
                this.size = Math.random() * 2 + 1; // small dots
                this.speedX = Math.random() * 0.4 - 0.2; // slow motion
                this.speedY = Math.random() * 0.4 - 0.2;
                this.alpha = Math.random() * 0.5 + 0.1;
            }

            update() {
                this.x += this.speedX;
                this.y += this.speedY;

                // Bounce off edges safely (clamping position to avoid vibration stickiness)
                if (this.x < 0) {
                    this.x = 0;
                    this.speedX *= -1;
                } else if (this.x > canvas.width) {
                    this.x = canvas.width;
                    this.speedX *= -1;
                }

                if (this.y < 0) {
                    this.y = 0;
                    this.speedY *= -1;
                } else if (this.y > canvas.height) {
                    this.y = canvas.height;
                    this.speedY *= -1;
                }
            }

            draw() {
                ctx.fillStyle = `rgba(126, 232, 199, ${this.alpha})`; // Insight Mint
                ctx.beginPath();
                ctx.arc(this.x, this.y, this.size, 0, Math.PI * 2);
                ctx.fill();
            }
        }

        // Resize Canvas safely without layout loops
        function resizeCanvas() {
            const width = canvas.clientWidth;
            const height = canvas.clientHeight;
            
            if (canvas.width !== width || canvas.height !== height) {
                canvas.width = width;
                canvas.height = height;

                // Repopulate particles if count changes or was zero
                const targetCount = Math.min(Math.floor(canvas.width / 25), 45);
                if (particles.length !== targetCount && targetCount > 0) {
                    particles = [];
                    for (let i = 0; i < targetCount; i++) {
                        particles.push(new Particle());
                    }
                }
            }
        }
        
        resizeCanvas();
        
        // Debounce window resize to optimize performance and prevent rapid layout changes
        let resizeTimeout;
        window.addEventListener('resize', () => {
            clearTimeout(resizeTimeout);
            resizeTimeout = setTimeout(resizeCanvas, 150);
        });

        // Animation Loop
        function animateParticles() {
            if (canvas.width === 0 || canvas.height === 0) {
                animationFrameId = requestAnimationFrame(animateParticles);
                return;
            }

            ctx.clearRect(0, 0, canvas.width, canvas.height);

            // Draw a subtle background sine wave / graph-line
            ctx.strokeStyle = 'rgba(231, 183, 95, 0.05)'; // Intelligence Gold (Very Faint)
            ctx.lineWidth = 2;
            ctx.beginPath();
            const amplitude = 30;
            const frequency = 0.003;
            const time = Date.now() * 0.001;
            for (let x = 0; x < canvas.width; x += 10) {
                const y = canvas.height * 0.65 + Math.sin(x * frequency + time) * amplitude;
                if (x === 0) ctx.moveTo(x, y);
                else ctx.lineTo(x, y);
            }
            ctx.stroke();

            // Update & Draw Particles
            particles.forEach((p, idx) => {
                p.update();
                p.draw();

                // Draw lines between close particles (constellation network)
                for (let j = idx + 1; j < particles.length; j++) {
                    const p2 = particles[j];
                    const dist = Math.hypot(p.x - p2.x, p.y - p2.y);
                    if (dist < 120) {
                        const alpha = (1 - dist / 120) * 0.15;
                        ctx.strokeStyle = `rgba(255, 255, 255, ${alpha})`;
                        ctx.lineWidth = 0.5;
                        ctx.beginPath();
                        ctx.moveTo(p.x, p.y);
                        ctx.lineTo(p2.x, p2.y);
                        ctx.stroke();
                    }
                }
            });

            animationFrameId = requestAnimationFrame(animateParticles);
        }
        animateParticles();
    }

    // ==========================================================================
    // 3. Scroll Reveal Animations (Intersection Observer)
    // ==========================================================================
    const revealElements = document.querySelectorAll('.reveal-fade-up, .reveal-scale, .reveal-slide-left, .reveal-slide-right');
    
    const revealObserver = new IntersectionObserver((entries, observer) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('active-reveal');
                observer.unobserve(entry.target); // Trigger once
            }
        });
    }, {
        threshold: 0.12,
        rootMargin: '0px 0px -50px 0px'
    });

    revealElements.forEach(el => revealObserver.observe(el));

    // ==========================================================================
    // 4. Tools Section Progress Bars Fill on Scroll
    // ==========================================================================
    const toolsGrid = document.querySelector('.tools-grid');
    const progressBars = document.querySelectorAll('.progress-bar');

    if (toolsGrid && progressBars.length > 0) {
        const toolsObserver = new IntersectionObserver((entries, observer) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    progressBars.forEach(bar => {
                        const widthVal = bar.getAttribute('data-width');
                        bar.style.width = widthVal;
                    });
                    observer.unobserve(entry.target);
                }
            });
        }, { threshold: 0.15 });

        toolsObserver.observe(toolsGrid);
    }

    // ==========================================================================
    // 5. Trust Metrics Animated Counters
    // ==========================================================================
    const metricsSection = document.getElementById('metrics');
    const numbers = document.querySelectorAll('.metric-number');

    function animateCount(el) {
        if (el.classList.contains('counted')) return;
        el.classList.add('counted');

        const target = parseInt(el.getAttribute('data-target'), 10);
        const suffix = el.getAttribute('data-suffix') || '';
        const duration = 2000; // ms
        const frameDuration = 1000 / 60; // 60 fps
        const totalFrames = Math.round(duration / frameDuration);
        let frame = 0;

        const countTimer = setInterval(() => {
            frame++;
            // Ease-out quadratic function
            const progress = frame / totalFrames;
            const easeOutVal = progress * (2 - progress);
            const currentCount = Math.round(target * easeOutVal);

            el.textContent = currentCount + suffix;

            if (frame === totalFrames) {
                el.textContent = target + suffix;
                clearInterval(countTimer);
            }
        }, frameDuration);
    }

    if (metricsSection && numbers.length > 0) {
        const metricsObserver = new IntersectionObserver((entries, observer) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    numbers.forEach(el => animateCount(el));
                    observer.unobserve(entry.target);
                }
            });
        }, { threshold: 0.2 });

        metricsObserver.observe(metricsSection);
    }

    // ==========================================================================
    // 6. Testimonials Carousel
    // ==========================================================================
    const track = document.getElementById('carousel-track');
    const prevBtn = document.getElementById('carousel-prev');
    const nextBtn = document.getElementById('carousel-next');
    const indicatorsContainer = document.getElementById('carousel-indicators');

    if (track) {
        const slides = Array.from(track.children);
        let currentIndex = 0;
        let slideInterval;

        // Create indicators dynamically
        slides.forEach((_, idx) => {
            const dot = document.createElement('div');
            dot.classList.add('indicator-dot');
            if (idx === 0) dot.classList.add('active');
            dot.addEventListener('click', () => moveToSlide(idx));
            indicatorsContainer.appendChild(dot);
        });

        const dots = Array.from(indicatorsContainer.children);

        function updateIndicators(index) {
            dots.forEach(dot => dot.classList.remove('active'));
            dots[index].classList.add('active');
        }

        function moveToSlide(index) {
            track.style.transform = `translateX(-${index * 100}%)`;
            currentIndex = index;
            updateIndicators(index);
            resetAutoplay();
        }

        function nextSlide() {
            let nextIndex = currentIndex + 1;
            if (nextIndex >= slides.length) nextIndex = 0;
            moveToSlide(nextIndex);
        }

        function prevSlide() {
            let prevIndex = currentIndex - 1;
            if (prevIndex < 0) prevIndex = slides.length - 1;
            moveToSlide(prevIndex);
        }

        if (nextBtn) nextBtn.addEventListener('click', nextSlide);
        if (prevBtn) prevBtn.addEventListener('click', prevSlide);

        // Autoplay Carousel
        function startAutoplay() {
            slideInterval = setInterval(nextSlide, 7000); // Shift every 7 seconds
        }

        function resetAutoplay() {
            clearInterval(slideInterval);
            startAutoplay();
        }

        startAutoplay();
    }

    // ==========================================================================
    // 7. Contact Form Simulation & Success Toast
    // ==========================================================================
    const contactForm = document.getElementById('contact-form');
    const formMessage = document.getElementById('form-message');

    if (contactForm && formMessage) {
        contactForm.addEventListener('submit', (e) => {
            e.preventDefault();
            
            // Basic UI simulation state
            const submitBtn = contactForm.querySelector('.btn-submit');
            const originalBtnText = submitBtn.textContent;
            submitBtn.textContent = 'Processing...';
            submitBtn.disabled = true;

            // Simulate server network ping/latency
            setTimeout(() => {
                submitBtn.textContent = originalBtnText;
                submitBtn.disabled = false;
                
                // Clear inputs
                contactForm.reset();

                // Show validation success status to client
                formMessage.textContent = 'Thank you! Your consultation request has been scheduled successfully. Christianah will contact you soon.';
                formMessage.className = 'form-message success';

                // Fade out notification toast after 6 seconds
                setTimeout(() => {
                    formMessage.style.display = 'none';
                }, 6000);
            }, 1500);
        });
    }
});
