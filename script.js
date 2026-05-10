// Category filtering functionality
document.addEventListener('DOMContentLoaded', function() {
    const categoryButtons = document.querySelectorAll('.category-btn');
    const menuCards = document.querySelectorAll('.menu-card');
    const menuCount = document.querySelector('.menu-count');
    
    // Category data mapping
    const categoryMap = {
        'semua': ['all'],
        'dimsum': ['siomai', 'hakau', 'xiao long bao', 'dumpling'],
        'goreng': ['cakwe'],
        'minuman': ['es teh', 'es jeruk'],
        'dessert': ['puding']
    };
    
    categoryButtons.forEach(button => {
        button.addEventListener('click', function() {
            // Remove active class from all buttons
            categoryButtons.forEach(btn => btn.classList.remove('active'));
            
            // Add active class to clicked button
            this.classList.add('active');
            
            // Get selected category
            const selectedCategory = this.dataset.category;
            
            // Filter menu cards
            let visibleCount = 0;
            menuCards.forEach(card => {
                const menuName = card.querySelector('.menu-name').textContent.toLowerCase();
                const keywords = categoryMap[selectedCategory];
                
                if (selectedCategory === 'semua' || keywords.some(keyword => menuName.includes(keyword))) {
                    card.style.display = 'block';
                    visibleCount++;
                } else {
                    card.style.display = 'none';
                }
            });
            
            // Update menu count
            menuCount.textContent = `${visibleCount} menu tersedia`;
        });
    });
    
    // Order button functionality
    const orderButtons = document.querySelectorAll('.order-btn');
    
    orderButtons.forEach(button => {
        button.addEventListener('click', function() {
            const menuCard = this.closest('.menu-card');
            const menuName = menuCard.querySelector('.menu-name').textContent;
            const menuPrice = menuCard.querySelector('.menu-price').textContent;
            
            // Add to cart animation
            this.style.backgroundColor = '#28a745';
            this.innerHTML = '<span class="material-icons">check</span> Ditambahkan';
            
            // Reset button after 1.5 seconds
            setTimeout(() => {
                this.style.backgroundColor = '#D04040';
                this.innerHTML = '<span class="material-icons">add</span> Pesan';
            }, 1500);
            
            // Log the order (in a real app, this would add to a cart)
            console.log(`Added to cart: ${menuName} - ${menuPrice}`);
            
            // Show notification (optional)
            showNotification(`${menuName} ditambahkan ke keranjang`);
        });
    });
    
    // Search functionality
    const searchInput = document.querySelector('.search-bar input');
    
    searchInput.addEventListener('input', function() {
        const searchTerm = this.value.toLowerCase();
        let visibleCount = 0;
        
        menuCards.forEach(card => {
            const menuName = card.querySelector('.menu-name').textContent.toLowerCase();
            
            if (menuName.includes(searchTerm)) {
                card.style.display = 'block';
                visibleCount++;
            } else {
                card.style.display = 'none';
            }
        });
        
        // Update menu count
        menuCount.textContent = `${visibleCount} menu tersedia`;
        
        // Reset category buttons
        categoryButtons.forEach(btn => btn.classList.remove('active'));
        categoryButtons[0].classList.add('active');
    });
    
    // Cart icon click
    const cartIcon = document.querySelector('.cart-icon');
    
    cartIcon.addEventListener('click', function() {
        showNotification('Keranjang belanja Anda kosong');
    });
    
    // Notification function
    function showNotification(message) {
        // Create notification element
        const notification = document.createElement('div');
        notification.className = 'notification';
        notification.textContent = message;
        
        // Style the notification
        notification.style.cssText = `
            position: fixed;
            top: 20px;
            right: 20px;
            background-color: #D04040;
            color: white;
            padding: 1rem 1.5rem;
            border-radius: 8px;
            box-shadow: 0 4px 12px rgba(0, 0, 0, 0.15);
            z-index: 1000;
            font-weight: 500;
            animation: slideIn 0.3s ease;
        `;
        
        // Add animation
        const style = document.createElement('style');
        style.textContent = `
            @keyframes slideIn {
                from {
                    transform: translateX(100%);
                    opacity: 0;
                }
                to {
                    transform: translateX(0);
                    opacity: 1;
                }
            }
        `;
        document.head.appendChild(style);
        
        // Add to document
        document.body.appendChild(notification);
        
        // Remove after 3 seconds
        setTimeout(() => {
            notification.style.animation = 'slideIn 0.3s ease reverse';
            setTimeout(() => {
                document.body.removeChild(notification);
            }, 300);
        }, 3000);
    }
    
    // Add hover effect to menu cards
    menuCards.forEach(card => {
        card.addEventListener('mouseenter', function() {
            this.style.transform = 'translateY(-5px)';
        });
        
        card.addEventListener('mouseleave', function() {
            this.style.transform = 'translateY(0)';
        });
    });
});
