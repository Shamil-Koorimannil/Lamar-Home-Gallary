document.addEventListener("DOMContentLoaded", function() {
    
    // 1. LOAD SIDEBAR
    fetch('assets/components/sidebar.html')
        .then(response => response.text())
        .then(data => {
            const navPlaceholder = document.getElementById('nav-placeholder');
            if (navPlaceholder) {
                navPlaceholder.innerHTML = data;
                highlightActiveLink();
            }
        })
        .catch(err => console.error("Failed to load sidebar", err));
});

function highlightActiveLink() {
    const currentPage = window.location.pathname.split("/").pop() || "index.html";
    const links = document.querySelectorAll('.nav-links a, .mobile-item');

    links.forEach(link => {
        link.classList.remove('active');
        if (link.getAttribute('href') === currentPage || (currentPage === "index.html" && link.getAttribute('href') === "./")) {
            link.classList.add('active');
        }
    });
}