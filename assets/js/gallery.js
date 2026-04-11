/* // 1. SANITY CLIENT (Commented Out)
import { createClient } from 'https://esm.sh/@sanity/client'
const client = createClient({
  projectId: 'wj8tking',
  dataset: 'production',
  useCdn: true,
  apiVersion: '2023-05-03',
})
*/

// 2. PRODUCT DATA
const mockData = [
    {
        title: "Elegant Wash Basin",
        category: "Basin",
        imageUrl: "assets/images/products/Wash basin 1.png"
    },
    {
        title: "Modern Wash Basin",
        category: "Basin",
        imageUrl: "assets/images/products/Wash basin 2.png"
    },
    {
        title: "Relaxing Bath Tub",
        category: "Bath Tub",
        imageUrl: "assets/images/products/Bath tub 1.png"
    },
    {
        title: "Luxury Bath Tub",
        category: "Bath Tub",
        imageUrl: "assets/images/products/Bath tub 2.png"
    },
    {
        title: "Premium Closet",
        category: "Closet",
        imageUrl: "assets/images/products/Closet 1.png"
    },
    {
        title: "Modern Closet",
        category: "Closet",
        imageUrl: "assets/images/products/Closet 2.png"
    },
    {
        title: "Luxury Jacuzzi",
        category: "Jacuzzi",
        imageUrl: "assets/images/products/Jacuzzi 1.png"
    },
    {
        title: "Premium Jacuzzi",
        category: "Jacuzzi",
        imageUrl: "assets/images/products/Jacuzzi 2.png"
    },
    {
        title: "Designer Kitchen",
        category: "Kitchen",
        imageUrl: "assets/images/products/Kitchen.png"
    },
    {
        title: "Lamar Setup 1",
        category: "Complete Setup",
        imageUrl: "assets/images/products/Lamar img 1.png"
    },
    {
        title: "Lamar Setup 2",
        category: "Complete Setup",
        imageUrl: "assets/images/products/Lamar img 2.png"
    },
    {
        title: "Classic Wash Basin",
        category: "Basin",
        imageUrl: "assets/images/products/Wash basin 3.png"
    },
    {
        title: "Sleek Wash Basin",
        category: "Basin",
        imageUrl: "assets/images/products/Wash basin 4.png"
    },
    {
        title: "Premium Wash Basin",
        category: "Basin",
        imageUrl: "assets/images/products/Wash basin 5.png"
    },
    {
        title: "Luxury Shower",
        category: "Shower",
        imageUrl: "assets/images/products/Shower 1.png"
    },
    {
        title: "Premium Tiles",
        category: "Tiles",
        imageUrl: "assets/images/products/Tiles 1.png"
    }
];

// 3. RENDER FUNCTION
window.loadGallery = function() {
    const container = document.getElementById('gallery-container');
    
    if(container) {
        container.innerHTML = '';

        const urlParams = new URLSearchParams(window.location.search);
        const filterCategory = urlParams.get('category');
        
        let filteredData = mockData;
        if (filterCategory) {
            filteredData = mockData.filter(item => item.category === filterCategory);
        }

        if (filteredData.length === 0) {
            container.innerHTML = '<p style="text-align:center; color:#888; width:100%;">No products found in this category.</p>';
            return;
        }

        filteredData.forEach(item => {
            const card = document.createElement('div');
            card.className = 'gallery-item';

            card.innerHTML = `
                <img src="${item.imageUrl}" alt="${item.title}" loading="lazy" onerror="this.style.display='none'">
                <div class="overlay">
                    <h3>${item.title}</h3>
                    <p>${item.category}</p>
                </div>
            `;

            container.appendChild(card);
        });

        // GSAP Animation
        if (typeof gsap !== 'undefined') {
            gsap.from(".gallery-item", {
                y: 50,
                opacity: 0,
                duration: 0.8,
                stagger: 0.1,
                ease: "power2.out"
            });
        }
    }
};

// Initial load for direct hits
window.loadGallery();