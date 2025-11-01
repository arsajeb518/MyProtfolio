// Navigation menu toggle for mobile
const hamburger = document.querySelector('.hamburger');
const navMenu = document.querySelector('.nav-menu');

hamburger.addEventListener('click', () => {
    navMenu.classList.toggle('active');
});

// Close mobile menu when clicking on a link
document.querySelectorAll('.nav-link').forEach(link => {
    link.addEventListener('click', () => {
        navMenu.classList.remove('active');
    });
});

// Smooth scroll to section
function scrollToSection(id) {
    const section = document.getElementById(id);
    if (section) {
        section.scrollIntoView({ behavior: 'smooth' });
    }
}

// Close modal
function closeModal() {
    projectModal.style.display = 'none';
}

// Close modal when clicking outside content
window.addEventListener('click', (e) => {
    if (e.target === projectModal) {
        closeModal();
    }
});

// Handle contact form submission
function handleSubmit(event) {
    event.preventDefault();
    const name = event.target.name.value.trim();
    const email = event.target.email.value.trim();
    const message = event.target.message.value.trim();

    if (!name || !email || !message) {
        alert('Please fill in all fields.');
        return;
    }

    // For demo purposes, just show a success message
    alert(`Thank you, ${name}! Your message has been sent.`);

    // Reset form
    event.target.reset();
}

// Add scroll reveal animation
const observerOptions = {
    threshold: 0.1,
    rootMargin: '0px 0px -50px 0px'
};

const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.style.opacity = '1';
            entry.target.style.transform = 'translateY(0)';
        }
    });
}, observerOptions);

// Apply animation to sections
document.addEventListener('DOMContentLoaded', () => {
    const sections = document.querySelectorAll('section');
    sections.forEach(section => {
        section.style.opacity = '0';
        section.style.transform = 'translateY(20px)';
        section.style.transition = 'opacity 0.6s ease, transform 0.6s ease';
        observer.observe(section);
    });
});

// Add typing animation to hero title
function typeWriter(element, text, speed = 100) {
    let i = 0;
    element.innerHTML = '';
    function type() {
        if (i < text.length) {
            element.innerHTML += text.charAt(i);
            i++;
            setTimeout(type, speed);
        }
    }
    type();
}

// Initialize typing animation
document.addEventListener('DOMContentLoaded', () => {
    const heroTitle = document.querySelector('.hero-title');
    if (heroTitle) {
        const originalText = heroTitle.innerHTML;
        setTimeout(() => {
            typeWriter(heroTitle, originalText, 50);
        }, 500);
    }
});

// Add skill hover effects
document.querySelectorAll('.skill-item').forEach(item => {
    item.addEventListener('mouseenter', () => {
        item.style.transform = 'translateY(-5px) scale(1.05)';
    });
    
    item.addEventListener('mouseleave', () => {
        item.style.transform = 'translateY(0) scale(1)';
    });
});

// Store original values and animation states
const statData = new Map();
let isAnimating = false;

// Initialize stat data on page load
document.addEventListener('DOMContentLoaded', () => {
    const stats = document.querySelectorAll('.stat h3');
    stats.forEach(stat => {
        const text = stat.textContent;
        const number = parseInt(text.replace(/\D/g, ''));
        const suffix = text.includes('+') ? '+' : '';
        if (!isNaN(number)) {
            statData.set(stat, {
                target: number,
                suffix: suffix,
                originalText: text,
                isAnimating: false
            });
        }
    });
});

// Counting animation for stats - simple increasing effect only
function animateCounter(element, target, suffix = '', duration = 2000) {
    // Clear any existing animation for this element
    if (statData.get(element) && statData.get(element).animationId) {
        cancelAnimationFrame(statData.get(element).animationId);
    }
    
    const statInfo = statData.get(element);
    if (statInfo) {
        statInfo.isAnimating = true;
    }
    
    let start = 0;
    const startTime = performance.now();
    
    function updateCounter(currentTime) {
        const elapsed = currentTime - startTime;
        const progress = Math.min(elapsed / duration, 1);
        
        // Easing function for smooth animation
        const easeOutQuart = 1 - Math.pow(1 - progress, 4);
        const current = Math.ceil(start + (target - start) * easeOutQuart);
        
        element.textContent = current + suffix;
        
        if (progress < 1) {
            if (statInfo) {
                statInfo.animationId = requestAnimationFrame(updateCounter);
            }
        } else {
            element.textContent = target + suffix;
            if (statInfo) {
                statInfo.isAnimating = false;
                statInfo.animationId = null;
            }
        }
    }
    
    if (statInfo) {
        statInfo.animationId = requestAnimationFrame(updateCounter);
    }
}

// Reset stat values to 0 for animation
function resetStats() {
    const stats = document.querySelectorAll('.stat h3');
    stats.forEach(stat => {
        const statInfo = statData.get(stat);
        if (statInfo) {
            stat.textContent = '0' + statInfo.suffix;
            if (statInfo.animationId) {
                cancelAnimationFrame(statInfo.animationId);
                statInfo.isAnimating = false;
                statInfo.animationId = null;
            }
        }
    });
}

// Track if stats have been animated in current view
let hasAnimatedInView = false;

// Observe stats section for counting animation - triggers every time it comes into view
const statsObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            // Only reset if we haven't animated in this view, or if we're coming back into view
            const stats = entry.target.querySelectorAll('.stat h3');
            let needsReset = false;
            
            stats.forEach(stat => {
                const statInfo = statData.get(stat);
                if (statInfo) {
                    // Check if current value is not the target (means it needs animation)
                    const currentValue = parseInt(stat.textContent.replace(/\D/g, ''));
                    if (currentValue !== statInfo.target || hasAnimatedInView === false) {
                        needsReset = true;
                    }
                }
            });
            
            if (needsReset) {
                // Reset and animate every time it comes into view
                resetStats();
                
                // Small delay for better visual effect
                setTimeout(() => {
                    stats.forEach((stat, index) => {
                        const statInfo = statData.get(stat);
                        if (statInfo && !statInfo.isAnimating) {
                            // Stagger the animations
                            setTimeout(() => {
                                animateCounter(stat, statInfo.target, statInfo.suffix);
                            }, index * 200);
                        }
                    });
                    hasAnimatedInView = true;
                }, 100);
            }
        } else {
            // When leaving view, mark that we can animate again when coming back
            hasAnimatedInView = false;
        }
    });
}, { threshold: 0.3 });

document.addEventListener('DOMContentLoaded', () => {
    const aboutStats = document.querySelector('.about-stats');
    if (aboutStats) {
        statsObserver.observe(aboutStats);
    }
});

// Add scroll progress indicator
window.addEventListener('scroll', () => {
    const scrollProgress = (window.scrollY / (document.body.scrollHeight - window.innerHeight)) * 100;
    document.documentElement.style.setProperty('--scroll-progress', `${scrollProgress}%`);
});

// Add parallax effect to hero section
window.addEventListener('scroll', () => {
    const scrolled = window.pageYOffset;
    const hero = document.querySelector('.hero');
    if (hero) {
        hero.style.transform = `translateY(${scrolled * 0.5}px)`;
    }
});

// Add active navigation link highlighting
window.addEventListener('scroll', () => {
    const sections = document.querySelectorAll('section');
    const navLinks = document.querySelectorAll('.nav-link');
    
    let current = '';
    
    sections.forEach(section => {
        const sectionTop = section.offsetTop;
        const sectionHeight = section.clientHeight;
        if (scrollY >= (sectionTop - 200)) {
            current = section.getAttribute('id');
        }
    });
    
    navLinks.forEach(link => {
        link.classList.remove('active');
        if (link.getAttribute('href').substring(1) === current) {
            link.classList.add('active');
        }
    });
});

// Add staggered animation for skill items
document.addEventListener('DOMContentLoaded', () => {
    const skillObserver = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const skillItems = entry.target.querySelectorAll('.skill-item');
                skillItems.forEach((item, index) => {
                    setTimeout(() => {
                        item.style.opacity = '1';
                        item.style.transform = 'translateY(0)';
                    }, index * 100);
                });
                skillObserver.unobserve(entry.target);
            }
        });
    }, { threshold: 0.2 });

    document.querySelectorAll('.skill-category').forEach(category => {
        const skillItems = category.querySelectorAll('.skill-item');
        skillItems.forEach(item => {
            item.style.opacity = '0';
            item.style.transform = 'translateY(20px)';
            item.style.transition = 'opacity 0.5s ease, transform 0.5s ease';
        });
        skillObserver.observe(category);
    });
});

// Add staggered animation for project cards
document.addEventListener('DOMContentLoaded', () => {
    const projectObserver = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const projectCards = document.querySelectorAll('.project-card');
                projectCards.forEach((card, index) => {
                    setTimeout(() => {
                        card.style.opacity = '1';
                        card.style.transform = 'translateY(0)';
                    }, index * 150);
                });
                projectObserver.unobserve(entry.target);
            }
        });
    }, { threshold: 0.1 });

    const projectsSection = document.querySelector('.projects');
    if (projectsSection) {
        const projectCards = document.querySelectorAll('.project-card');
        projectCards.forEach(card => {
            card.style.opacity = '0';
            card.style.transform = 'translateY(30px)';
            card.style.transition = 'opacity 0.6s ease, transform 0.6s ease';
        });
        projectObserver.observe(projectsSection);
    }
});

// Set current year in footer
document.addEventListener('DOMContentLoaded', () => {
    const currentYearElement = document.getElementById('current-year');
    if (currentYearElement) {
        currentYearElement.textContent = new Date().getFullYear();
    }
});