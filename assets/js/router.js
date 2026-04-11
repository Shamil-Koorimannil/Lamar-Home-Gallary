// assets/js/router.js

document.addEventListener('DOMContentLoaded', () => {
    
    // 1. Intercept all clicks on the page
    document.body.addEventListener('click', e => {
        const link = e.target.closest('a');
        
        if (link && 
            link.href.startsWith(window.location.origin) && 
            link.target !== '_blank' && 
            !link.getAttribute('href').startsWith('#')) {
            
            if (link.pathname.endsWith('.html') || link.pathname.endsWith('/')) {
                e.preventDefault(); 
                navigateTo(link.href);
            }
        }
    });

    // 2. Handle Browser Back/Forward Buttons
    window.addEventListener('popstate', () => {
        loadPage(window.location.href, false);
    });

    updateSidebarActiveState(window.location.href);
});

async function navigateTo(url) {
    history.pushState(null, null, url); 
    await loadPage(url);
}

// Ensure body strictly hides overflow during transition
document.body.style.overflowX = 'hidden';

async function loadPage(url) {
    const oldContent = document.querySelector('.main-content');
    
    // Before we start, let's scroll to the top so everything aligns neatly
    window.scrollTo({ top: 0, behavior: 'instant' });

    try {
        const response = await fetch(url);
        const html = await response.text();
        
        const parser = new DOMParser();
        const doc = parser.parseFromString(html, 'text/html');
        
        // --- 1. DYNAMICALLY SWAP CSS STYLESHEETS ---
        const oldLinks = Array.from(document.head.querySelectorAll('link[rel="stylesheet"]'));
        const newLinks = Array.from(doc.head.querySelectorAll('link[rel="stylesheet"]'));
        
        const oldHrefs = oldLinks.map(l => l.getAttribute('href'));
        const newHrefs = newLinks.map(l => l.getAttribute('href'));
        
        // Add new stylesheets
        newLinks.forEach(link => {
            if (!oldHrefs.includes(link.getAttribute('href'))) {
                const newLink = document.createElement('link');
                newLink.rel = 'stylesheet';
                newLink.href = link.getAttribute('href');
                document.head.appendChild(newLink);
            }
        });

        // Store old stylesheets to remove AFTER animation
        const linksToRemove = oldLinks.filter(link => !newHrefs.includes(link.getAttribute('href')));

        // --- 2. PREPARE THE NEW CONTENT FOR ANIMATION ---
        const newContent = doc.querySelector('.main-content');
        
        // Lock its position so it floats exactly over the old layout without pushing it down
        newContent.style.position = 'absolute';
        newContent.style.top = oldContent.offsetTop + 'px';
        newContent.style.left = '0'; // Relies on standard margin-left
        newContent.style.width = getComputedStyle(oldContent).width;
        newContent.style.zIndex = '10';

        // Inject alongside old content
        oldContent.parentNode.insertBefore(newContent, oldContent.nextSibling);

        // --- 3. ANIMATE FLOW TRANSITION ---
        const slideDuration = 450; // smooth 0.45s 
        const slideEasing = 'cubic-bezier(0.25, 1, 0.5, 1)'; // very smooth mechanical slide
        const slideDistance = window.innerWidth + 200; // ensure it clears the screen completely

        // Old content slides out to the LEFT
        oldContent.animate([
            { transform: 'translateX(0)' },
            { transform: `translateX(-${slideDistance}px)` }
        ], { 
            duration: slideDuration, 
            easing: slideEasing,
            fill: 'forwards'
        });

        // New content slides in from the RIGHT
        const slideInAnimation = newContent.animate([
            { transform: `translateX(${slideDistance}px)` },
            { transform: 'translateX(0)' }
        ], { 
            duration: slideDuration, 
            easing: slideEasing,
            fill: 'forwards'
        });

        // --- 4. UPDATE BROWSER AND SIDEBAR ONCE LOADED ---
        document.title = doc.title;
        if (typeof highlightActiveLink === 'function') {
            highlightActiveLink();
        } else {
            updateSidebarActiveState(url);
        }

        // --- 5. CLEANUP POST-ANIMATION ---
        slideInAnimation.onfinish = () => {
            // Un-position the new content so it resumes strictly controlling the layout
            newContent.style.position = '';
            newContent.style.top = '';
            newContent.style.left = '';
            newContent.style.width = '';
            newContent.style.zIndex = '';
            newContent.style.transform = ''; // clear fill: 'forwards' transform

            // Safely delete old content
            oldContent.remove();
            
            // Remove old stylesheets now that animation is done
            linksToRemove.forEach(link => link.remove());
            
            reinitializeScripts();
        };

    } catch (error) {
        console.error('Error loading page:', error);
        window.location.href = url; // Fallback to normal reload if heavily broken
    }
}

function updateSidebarActiveState(currentUrl) {
    document.querySelectorAll('.nav-links a, .mobile-item').forEach(link => {
        link.classList.remove('active');
        if (link.href === currentUrl || (currentUrl.endsWith('/') && link.href.includes('index.html'))) {
            link.classList.add('active');
        }
    });
}

function reinitializeScripts() {
    window.scrollTo(0, 0);

    // If gallery is loaded but script isn't, or we need to re-run it
    if (document.getElementById('gallery-container')) {
        if (typeof window.loadGallery === 'function') {
            window.loadGallery();
        } else {
            // Dynamically load gallery.js if it hasn't been loaded yet
            const script = document.createElement('script');
            script.type = 'module';
            script.src = 'assets/js/gallery.js';
            document.body.appendChild(script);
            
            script.onload = () => {
                if (typeof window.loadGallery === 'function') {
                    window.loadGallery();
                }
            };
        }
    }
}