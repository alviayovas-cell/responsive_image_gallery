// Gallery Application JavaScript
        // Gallery data - in a real app this would come from a server/API
        const galleryData = [
            {
                id: 1,
                src: "https://images.unsplash.com/photo-1501854140801-50d01698950b?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=900&q=80",
                title: "Mountain Landscape",
                category: "nature",
                description: "Beautiful view of snow-capped mountains with a clear blue sky."
            },
            {
                id: 2,
                src: "https://images.unsplash.com/photo-1513584684374-8bab748fbf90?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=900&q=80",
                title: "Modern Architecture",
                category: "architecture",
                description: "Contemporary building with geometric shapes and glass facade."
            },
            {
                id: 3,
                src: "https://images.unsplash.com/photo-1469474968028-56623f02e42e?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w-900&q=80",
                title: "Northern Lights",
                category: "nature",
                description: "Stunning aurora borealis over a snowy landscape."
            },
            {
                id: 4,
                src: "https://images.unsplash.com/photo-1544551763-46a013bb70d5?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=900&q=80",
                title: "City Skyline",
                category: "architecture",
                description: "Urban cityscape at dusk with illuminated skyscrapers."
            },
            {
                id: 5,
                src: "https://images.unsplash.com/photo-1520250497591-112f2f40a3f4?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=900&q=80",
                title: "Tropical Beach",
                category: "travel",
                description: "White sandy beach with turquoise water and palm trees."
            },
            {
                id: 6,
                src: "https://images.unsplash.com/photo-1550684376-efcbd6e3f031?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=900&q=80",
                title: "Abstract Art",
                category: "abstract",
                description: "Colorful abstract painting with fluid shapes and textures."
            },
            {
                id: 7,
                src: "https://images.unsplash.com/photo-1518837695005-2083093ee35b?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=900&q=80",
                title: "Desert Dunes",
                category: "travel",
                description: "Rolling sand dunes in the desert during golden hour."
            },
            {
                id: 8,
                src: "https://images.unsplash.com/photo-1578662996442-48f60103fc96?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=900&q=80",
                title: "Colorful Patterns",
                category: "abstract",
                description: "Vibrant geometric patterns with contrasting colors."
            },
            {
                id: 9,
                src: "https://images.unsplash.com/photo-1449824913935-59a10b8d2000?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=900&q=80",
                title: "Forest Path",
                category: "nature",
                description: "Sunlit path through a dense green forest."
            },
            {
                id: 10,
                src: "https://images.unsplash.com/photo-1493246507139-91e8fad9978e?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=900&q=80",
                title: "Mountain Lake",
                category: "nature",
                description: "Crystal clear mountain lake reflecting the surrounding peaks."
            },
            {
                id: 11,
                src: "https://images.unsplash.com/photo-1548013146-72479768bada?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=900&q=80",
                title: "Ancient Temple",
                category: "architecture",
                description: "Historic temple with intricate carvings and architecture."
            },
            {
                id: 12,
                src: "https://images.unsplash.com/photo-1513364776144-60967b0f800f?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=900&q=80",
                title: "Abstract Texture",
                category: "abstract",
                description: "Textured abstract composition with earth tones."
            },
             {
                id: 13,
                src: "https://t3.ftcdn.net/jpg/03/01/84/54/360_F_301845445_Aj4iICMuzOfFkKW0U43l4aFAo05HZxIZ.jpg",
                title: "Cliff edge aerial view",
                category: "travel",
                description: "cliff edge alone enjoying aerial view ."
            },
             {
                id: 14,
                src: "https://media.istockphoto.com/id/1265561197/photo/man-photographing-landscape-at-beautiful-sunrise.jpg?s=612x612&w=0&k=20&c=4of0OkRftusTs2sn_-eHah-KtxVxefGMlHI0DIxNUM8=",
                title: "Sun Horizon",
                category: "travel",
               description: "Man photographing a beautiful sunrise landscape."
            },
            {
             id: 15,
                src: "https://www.popsci.com/wp-content/uploads/2024/09/%C2%A9-Ian-Ford-Wildlife-Photographer-of-the-Year.jpg",
                title: "Wildlife Majesty",
                category: "nature",
               description: "Award-winning wildlife photography celebrating nature's majesty."
            },
             {
             id: 16,
                src: "https://as1.ftcdn.net/v2/jpg/01/48/84/46/1000_F_148844656_iezyIBewzccKdmQjc8WwaBMW1VRE5XRe.jpg",
                title: "Bison in front of Grand Teton",
                category: "nature",
               description:  "Bison standing majestically in front of the Grand Teton mountains."
            },
             {
             id: 17,
                src: "https://as2.ftcdn.net/v2/jpg/03/48/33/01/1000_F_348330128_gbGvQ1OtIlz6FW0NwJmn7QofDDxNG3lm.jpg",
                title: "Bear in the wild",
                category: "nature",
               description: "A majestic bear in its natural habitat."
            },
             {
             id: 18,
                src: "https://121clicks.com/wp-content/uploads/2024/06/best-indian-wildlife-photographers-01.jpg",
                title: "Indian Wildlife Photographers",
                category: "nature",
               description: "Celebrating the best wildlife photographers in India."
            },
             {
             id: 19,
                src: "https://121clicks.com/wp-content/uploads/2025/06/hari-kumar-prasannakumar-wildlife-photography-featured.jpg",
                title: "catching the wild",
                category: "nature",
               description: "Celebrating the best wildlife photographers in India."
            }
            
        ];

        // DOM Elements
        const galleryElement = document.getElementById('gallery');
        const lightbox = document.getElementById('lightbox');
        const lightboxImg = document.getElementById('lightboxImg');
        const lightboxTitle = document.getElementById('lightboxTitle');
        const lightboxCategory = document.getElementById('lightboxCategory');
        const lightboxDesc = document.getElementById('lightboxDesc');
        const closeBtn = document.getElementById('closeBtn');
        const prevBtn = document.getElementById('prevBtn');
        const nextBtn = document.getElementById('nextBtn');
        const filterBtns = document.querySelectorAll('.filter-btn');
        const filterOptions = document.querySelectorAll('.filter-option');

        // State variables
        let currentIndex = 0;
        let currentFilter = 'all';
        let currentImageFilter = 'normal';
        let filteredImages = [...galleryData];

        // Initialize gallery
        function initGallery() {
            renderGallery();
            setupEventListeners();
        }

        // Render gallery based on current filter
        function renderGallery() {
            galleryElement.innerHTML = '';
            
            // Filter images based on category
            filteredImages = currentFilter === 'all' 
                ? [...galleryData] 
                : galleryData.filter(img => img.category === currentFilter);
            
            // Create gallery items
            filteredImages.forEach((image, index) => {
                const galleryItem = document.createElement('div');
                galleryItem.className = 'gallery-item';
                galleryItem.dataset.index = index;
                
                // Apply image filter
                let filterStyle = '';
                switch(currentImageFilter) {
                    case 'grayscale': filterStyle = 'filter: grayscale(100%);'; break;
                    case 'sepia': filterStyle = 'filter: sepia(100%);'; break;
                    case 'hue-rotate': filterStyle = 'filter: hue-rotate(90deg);'; break;
                    default: filterStyle = '';
                }
                
                galleryItem.innerHTML = `
                    <img src="${image.src}" alt="${image.title}" style="${filterStyle}">
                    <div class="image-info">
                        <h3 class="image-title">${image.title}</h3>
                        <span class="image-category">${image.category}</span>
                    </div>
                `;
                
                galleryElement.appendChild(galleryItem);
                
                // Add click event to open lightbox
                galleryItem.addEventListener('click', () => openLightbox(index));
            });
        }

        // Open lightbox with selected image
        function openLightbox(index) {
            currentIndex = index;
            updateLightbox();
            lightbox.style.display = 'flex';
            document.body.style.overflow = 'hidden'; // Prevent scrolling
        }

        // Close lightbox
        function closeLightbox() {
            lightbox.style.display = 'none';
            document.body.style.overflow = 'auto'; // Re-enable scrolling
        }

        // Update lightbox content
        function updateLightbox() {
            const image = filteredImages[currentIndex];
            lightboxImg.src = image.src;
            lightboxImg.alt = image.title;
            lightboxTitle.textContent = image.title;
            lightboxCategory.textContent = image.category;
            lightboxDesc.textContent = image.description;
            
            // Apply image filter to lightbox image
            switch(currentImageFilter) {
                case 'grayscale': lightboxImg.style.filter = 'grayscale(100%)'; break;
                case 'sepia': lightboxImg.style.filter = 'sepia(100%)'; break;
                case 'hue-rotate': lightboxImg.style.filter = 'hue-rotate(90deg)'; break;
                default: lightboxImg.style.filter = 'none';
            }
        }

        // Navigate to previous image
        function prevImage() {
            currentIndex = (currentIndex - 1 + filteredImages.length) % filteredImages.length;
            updateLightbox();
        }

        // Navigate to next image
        function nextImage() {
            currentIndex = (currentIndex + 1) % filteredImages.length;
            updateLightbox();
        }

        // Set up event listeners
        function setupEventListeners() {
            // Close lightbox
            closeBtn.addEventListener('click', closeLightbox);
            
            // Lightbox navigation
            prevBtn.addEventListener('click', prevImage);
            nextBtn.addEventListener('click', nextImage);
            
            // Close lightbox when clicking outside the image
            lightbox.addEventListener('click', (e) => {
                if (e.target === lightbox) closeLightbox();
            });
            
            // Keyboard navigation
            document.addEventListener('keydown', (e) => {
                if (lightbox.style.display === 'flex') {
                    if (e.key === 'Escape') closeLightbox();
                    if (e.key === 'ArrowLeft') prevImage();
                    if (e.key === 'ArrowRight') nextImage();
                }
            });
            
            // Category filter buttons
            filterBtns.forEach(btn => {
                btn.addEventListener('click', () => {
                    // Update active button
                    filterBtns.forEach(b => b.classList.remove('active'));
                    btn.classList.add('active');
                    
                    // Update filter and re-render
                    currentFilter = btn.dataset.filter;
                    currentIndex = 0;
                    renderGallery();
                });
            });
            
            // Image filter options
            filterOptions.forEach(option => {
                option.addEventListener('click', () => {
                    // Update active button
                    filterOptions.forEach(o => o.classList.remove('active'));
                    option.classList.add('active');
                    
                    // Update filter and re-render
                    currentImageFilter = option.dataset.filter;
                    renderGallery();
                    updateLightbox();
                });
            });
        }

        // Initialize the gallery when DOM is loaded
        document.addEventListener('DOMContentLoaded', initGallery);
