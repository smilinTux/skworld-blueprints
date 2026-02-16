/**
 * SKWorld.io Interactive Features
 * Making sovereign technology cool again! 🐧
 */

// Initialize when DOM is ready
document.addEventListener('DOMContentLoaded', function() {
    initializeInteractiveFeatures();
    initializeAnimations();
    initializeTracking();
});

/**
 * Initialize interactive features
 */
function initializeInteractiveFeatures() {
    // Add loading states to buttons
    const buttons = document.querySelectorAll('button, .btn');
    buttons.forEach(button => {
        button.addEventListener('click', function(e) {
            if (this.classList.contains('btn-loading')) {
                e.preventDefault();
                addLoadingState(this);
                
                // Simulate async operation
                setTimeout(() => {
                    removeLoadingState(this);
                }, 2000);
            }
        });
    });
    
    // Add hover effects to cards
    const cards = document.querySelectorAll('.card, [class*="card"]');
    cards.forEach(card => {
        card.addEventListener('mouseenter', function() {
            this.classList.add('animate-pulse-penguin');
        });
        
        card.addEventListener('mouseleave', function() {
            this.classList.remove('animate-pulse-penguin');
        });
    });
    
    // Add click tracking for external links
    const externalLinks = document.querySelectorAll('a[target="_blank"]');
    externalLinks.forEach(link => {
        link.addEventListener('click', function() {
            const destination = this.href;
            trackEvent('external_link_click', {
                destination: destination,
                text: this.textContent.trim()
            });
        });
    });
}

/**
 * Initialize scroll-based animations
 */
function initializeAnimations() {
    // Intersection Observer for fade-in animations
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('animate-fade-in-up');
            }
        });
    }, {
        threshold: 0.1,
        rootMargin: '0px 0px -50px 0px'
    });
    
    // Observe elements that should animate on scroll
    const animateElements = document.querySelectorAll('.animate-on-scroll, .card, h2, h3');
    animateElements.forEach(el => {
        observer.observe(el);
    });
    
    // Parallax effect for hero section
    const hero = document.querySelector('.hero-gradient');
    if (hero) {
        window.addEventListener('scroll', () => {
            const scrolled = window.pageYOffset;
            const rate = scrolled * -0.5;
            hero.style.transform = `translateY(${rate}px)`;
        });
    }
}

/**
 * Initialize tracking and analytics
 */
function initializeTracking() {
    // Track page view
    trackEvent('page_view', {
        page: window.location.pathname,
        title: document.title,
        referrer: document.referrer
    });
    
    // Track scroll depth
    let scrollDepthTracked = {
        25: false,
        50: false,
        75: false,
        100: false
    };
    
    window.addEventListener('scroll', throttle(() => {
        const scrollDepth = Math.round((window.scrollY / (document.body.scrollHeight - window.innerHeight)) * 100);
        
        Object.keys(scrollDepthTracked).forEach(depth => {
            if (scrollDepth >= parseInt(depth) && !scrollDepthTracked[depth]) {
                scrollDepthTracked[depth] = true;
                trackEvent('scroll_depth', { depth: parseInt(depth) });
            }
        });
    }, 1000));
    
    // Track time on page
    const startTime = Date.now();
    window.addEventListener('beforeunload', () => {
        const timeOnPage = Math.round((Date.now() - startTime) / 1000);
        trackEvent('time_on_page', { seconds: timeOnPage });
    });
}

/**
 * Add loading state to button
 */
function addLoadingState(button) {
    button.dataset.originalText = button.textContent;
    button.classList.add('loading');
    button.disabled = true;
}

/**
 * Remove loading state from button
 */
function removeLoadingState(button) {
    button.textContent = button.dataset.originalText;
    button.classList.remove('loading');
    button.disabled = false;
}

/**
 * Track events (placeholder for analytics)
 */
function trackEvent(eventName, properties = {}) {
    // Send to analytics service
    if (typeof gtag !== 'undefined') {
        gtag('event', eventName, properties);
    }
    
    // Send to custom analytics
    if (window.skworldAnalytics) {
        window.skworldAnalytics.track(eventName, properties);
    }
    
    // Console log for development
    if (window.location.hostname === 'localhost') {
        console.log('📊 Event tracked:', eventName, properties);
    }
}

/**
 * Throttle function calls
 */
function throttle(func, limit) {
    let inThrottle;
    return function() {
        const args = arguments;
        const context = this;
        if (!inThrottle) {
            func.apply(context, args);
            inThrottle = true;
            setTimeout(() => inThrottle = false, limit);
        }
    }
}

/**
 * Show notification (penguin style!)
 */
function showNotification(message, type = 'info') {
    const notification = document.createElement('div');
    notification.className = `fixed top-4 right-4 z-50 p-4 rounded-lg shadow-lg transition-all duration-300 transform translate-x-full`;
    
    const colors = {
        success: 'bg-green-500 text-white',
        error: 'bg-red-500 text-white', 
        warning: 'bg-yellow-500 text-black',
        info: 'bg-arctic-aqua text-penguin-blue'
    };
    
    notification.className += ` ${colors[type] || colors.info}`;
    
    const emoji = {
        success: '🎉',
        error: '😅', 
        warning: '⚠️',
        info: '🐧'
    };
    
    notification.innerHTML = `
        <div class="flex items-center space-x-2">
            <span class="text-lg">${emoji[type] || emoji.info}</span>
            <span>${message}</span>
            <button onclick="this.parentElement.parentElement.remove()" class="ml-2 text-lg hover:opacity-70">×</button>
        </div>
    `;
    
    document.body.appendChild(notification);
    
    // Animate in
    setTimeout(() => {
        notification.classList.remove('translate-x-full');
    }, 100);
    
    // Auto remove after 5 seconds
    setTimeout(() => {
        if (notification.parentElement) {
            notification.classList.add('translate-x-full');
            setTimeout(() => {
                if (notification.parentElement) {
                    notification.remove();
                }
            }, 300);
        }
    }, 5000);
}

/**
 * Handle skill/soul installation clicks
 */
function handleInstallClick(type, name) {
    showNotification(`Installing ${type}: ${name}... 🚀`, 'info');
    
    trackEvent(`${type}_install_click`, { name: name });
    
    // Simulate installation process
    setTimeout(() => {
        showNotification(`${name} installed successfully! 🎉`, 'success');
    }, 2000);
}

/**
 * Handle agent chat requests
 */
function handleAgentChat(agentName) {
    showNotification(`Connecting to ${agentName}... 🤖`, 'info');
    
    trackEvent('agent_chat_request', { agent: agentName });
    
    // Redirect to agents subdomain
    setTimeout(() => {
        window.open(`https://agents.skworld.io?chat=${agentName}`, '_blank');
    }, 1000);
}

/**
 * Initialize easter eggs (because why not? 🐧)
 */
function initializeEasterEggs() {
    // Konami code for penguin party
    const konamiCode = [38, 38, 40, 40, 37, 39, 37, 39, 66, 65];
    let konamiIndex = 0;
    
    document.addEventListener('keydown', (e) => {
        if (e.keyCode === konamiCode[konamiIndex]) {
            konamiIndex++;
            if (konamiIndex === konamiCode.length) {
                startPenguinParty();
                konamiIndex = 0;
            }
        } else {
            konamiIndex = 0;
        }
    });
}

/**
 * Start penguin party easter egg
 */
function startPenguinParty() {
    showNotification('🎉 PENGUIN PARTY ACTIVATED! 🐧', 'success');
    
    // Add floating penguins
    for (let i = 0; i < 10; i++) {
        const penguin = document.createElement('div');
        penguin.innerHTML = '🐧';
        penguin.className = 'fixed text-4xl pointer-events-none z-50 animate-bounce';
        penguin.style.left = Math.random() * window.innerWidth + 'px';
        penguin.style.top = Math.random() * window.innerHeight + 'px';
        penguin.style.animationDelay = Math.random() * 2 + 's';
        
        document.body.appendChild(penguin);
        
        // Remove after 5 seconds
        setTimeout(() => {
            if (penguin.parentElement) {
                penguin.remove();
            }
        }, 5000);
    }
    
    trackEvent('easter_egg_activated', { type: 'penguin_party' });
}

// Initialize easter eggs
initializeEasterEggs();

// Global functions for external use
window.skworld = {
    notify: showNotification,
    install: handleInstallClick,
    chatAgent: handleAgentChat,
    track: trackEvent
};