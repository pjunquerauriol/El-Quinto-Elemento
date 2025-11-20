document.addEventListener('DOMContentLoaded', () => {
    // Navbar Scroll Effect
    const navbar = document.querySelector('.navbar');
    window.addEventListener('scroll', () => {
        if (window.scrollY > 50) {
            navbar.classList.add('scrolled');
        } else {
            navbar.classList.remove('scrolled');
        }
    });

    // Accordion Functionality
    const accordions = document.querySelectorAll('.accordion-header');
    accordions.forEach(acc => {
        acc.addEventListener('click', () => {
            const content = acc.nextElementSibling;

            // Toggle current
            if (content.style.maxHeight) {
                content.style.maxHeight = null;
            } else {
                content.style.maxHeight = content.scrollHeight + "px";
            }

            // Optional: Close others
            /*
            accordions.forEach(otherAcc => {
                if (otherAcc !== acc) {
                    otherAcc.nextElementSibling.style.maxHeight = null;
                }
            });
            */
        });
    });

    // Search Functionality (Placeholder)
    const searchInput = document.querySelector('.search-bar');
    const blogCards = document.querySelectorAll('.blog-card');

    if (searchInput) {
        searchInput.addEventListener('input', (e) => {
            const term = e.target.value.toLowerCase();

            blogCards.forEach(card => {
                const title = card.querySelector('.blog-title').textContent.toLowerCase();
                if (title.includes(term)) {
                    card.style.display = 'block';
                } else {
                    card.style.display = 'none';
                }
            });
        });
    }

    // Cookie Banner Logic
    const cookieBanner = document.querySelector('.cookie-banner');
    const acceptCookiesBtn = document.querySelector('#accept-cookies');

    // Show banner after 2 seconds
    setTimeout(() => {
        cookieBanner.classList.add('show');
    }, 2000);

    if (acceptCookiesBtn) {
        acceptCookiesBtn.addEventListener('click', () => {
            cookieBanner.classList.remove('show');
            // Here you would typically save the consent to localStorage
            // localStorage.setItem('cookiesAccepted', 'true');
        });
    }

    // Slideshow Logic
    const slides = document.querySelectorAll('.slide');
    let currentSlide = 0;

    if (slides.length > 0) {
        setInterval(() => {
            slides[currentSlide].classList.remove('active');
            currentSlide = (currentSlide + 1) % slides.length;
            slides[currentSlide].classList.add('active');
        }, 5000); // Change every 5 seconds
    }

    // Modal Logic
    const registerModal = document.getElementById('register-modal');
    const createPostModal = document.getElementById('create-post-modal');
    const openRegisterBtn = document.getElementById('open-register');
    const writeStoryBtn = document.getElementById('write-story-btn');
    const closeRegisterBtn = document.getElementById('close-register');
    const closeCreatePostBtn = document.getElementById('close-create-post');
    const registerForm = document.getElementById('register-form');
    const createPostForm = document.getElementById('create-post-form');

    // Helper to open/close modals
    const openModal = (modal) => modal.classList.add('show');
    const closeModal = (modal) => modal.classList.remove('show');

    // Close buttons
    if (closeRegisterBtn) closeRegisterBtn.addEventListener('click', () => closeModal(registerModal));
    if (closeCreatePostBtn) closeCreatePostBtn.addEventListener('click', () => closeModal(createPostModal));

    // Click outside to close
    window.addEventListener('click', (e) => {
        if (e.target === registerModal) closeModal(registerModal);
        if (e.target === createPostModal) closeModal(createPostModal);
    });

    // Open Register Modal
    if (openRegisterBtn) {
        openRegisterBtn.addEventListener('click', (e) => {
            e.preventDefault();
            openModal(registerModal);
        });
    }

    // Write Story Button Logic
    if (writeStoryBtn) {
        writeStoryBtn.addEventListener('click', (e) => {
            e.preventDefault();
            const isLoggedIn = localStorage.getItem('isLoggedIn') === 'true';
            if (isLoggedIn) {
                openModal(createPostModal);
            } else {
                openModal(registerModal);
            }
        });
    }

    // Mock Register/Login
    if (registerForm) {
        registerForm.addEventListener('submit', (e) => {
            e.preventDefault();
            const name = document.getElementById('name').value;
            if (name) {
                localStorage.setItem('isLoggedIn', 'true');
                localStorage.setItem('userName', name);
                alert(`¡Bienvenido a la familia, ${name}! Ahora puedes escribir tu historia.`);
                closeModal(registerModal);
                // Update UI if needed (e.g., hide register button, show user name)
            }
        });
    }

    // Create Post Logic
    if (createPostForm) {
        createPostForm.addEventListener('submit', (e) => {
            e.preventDefault();
            const title = document.getElementById('post-title').value;
            const content = document.getElementById('post-content').value;
            const imageUrl = document.getElementById('post-image').value || 'assets/images/hero_family.png'; // Default image
            const date = new Date().toLocaleDateString('es-ES', { day: 'numeric', month: 'short', year: 'numeric' });

            if (title && content) {
                const blogGrid = document.getElementById('blog-grid');
                const newPost = document.createElement('article');
                newPost.className = 'blog-card';
                newPost.innerHTML = `
                    <div class="blog-img" style="background-image: url('${imageUrl}')"></div>
                    <div class="blog-content">
                        <span class="blog-date">${date}</span>
                        <h3 class="blog-title">${title}</h3>
                        <p>${content.substring(0, 100)}...</p>
                    </div>
                `;

                // Insert after the ad container (first child is ad-sidebar)
                // If ad-sidebar doesn't exist or is not first, just prepend
                const firstCard = blogGrid.querySelector('.blog-card');
                if (firstCard) {
                    blogGrid.insertBefore(newPost, firstCard);
                } else {
                    blogGrid.appendChild(newPost);
                }

                alert('¡Tu historia ha sido publicada con éxito!');
                createPostForm.reset();
                closeModal(createPostModal);
            }
        });
    }
});
