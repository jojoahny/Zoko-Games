const games = [
    {
        id: 1,
        title: "Cyber Rush 2077",
        category: "racing",
        rating: 4.8,
        players: "12.5k",
        image: "assets/game_thumbnail_1_1773340462716.png",
        featured: true
    },
    {
        id: 2,
        title: "Eternal Blade",
        category: "rpg",
        rating: 4.9,
        players: "8.2k",
        image: "assets/game_thumbnail_2_1773340782078.png",
        featured: false
    },
    {
        id: 3,
        title: "Shadow Protocol",
        category: "action",
        rating: 4.7,
        players: "15k",
        image: "https://images.unsplash.com/photo-1542751371-adc38448a05e?auto=format&fit=crop&q=80&w=800",
        featured: false
    },
    {
        id: 4,
        title: "Neon Nexus",
        category: "strategy",
        rating: 4.6,
        players: "5.1k",
        image: "https://images.unsplash.com/photo-1511512578047-dfb367046420?auto=format&fit=crop&q=80&w=800",
        featured: false
    },
    {
        id: 5,
        title: "Mind Maze",
        category: "puzzle",
        rating: 4.5,
        players: "3.2k",
        image: "https://images.unsplash.com/photo-1614027164847-1b280143e342?auto=format&fit=crop&q=80&w=800",
        featured: false
    },
    {
        id: 6,
        title: "Star Void",
        category: "action",
        rating: 4.8,
        players: "20k",
        image: "https://images.unsplash.com/photo-1614732414444-096e5f1122d5?auto=format&fit=crop&q=80&w=800",
        featured: false
    }
];

const gameContainer = document.getElementById('game-container');
const categoryList = document.getElementById('category-list');
const searchInput = document.getElementById('game-search');
const heroImg = document.getElementById('hero-img');

// Set Hero Image
heroImg.style.backgroundImage = "url('assets/games_portal_hero_1773340438844.png')";

function renderGames(filteredGames) {
    gameContainer.innerHTML = '';
    
    filteredGames.forEach(game => {
        const card = document.createElement('div');
        card.className = 'game-card';
        card.innerHTML = `
            <div class="game-card-img" style="background-image: url('${game.image}')"></div>
            <div class="game-card-content">
                <span class="game-category">${game.category.toUpperCase()}</span>
                <h3 class="game-title">${game.title}</h3>
                <div class="game-info">
                    <span class="rating">★ ${game.rating}</span>
                    <span>${game.players} playing</span>
                </div>
            </div>
        `;
        gameContainer.appendChild(card);
    });
}

// Initial render
renderGames(games);

// Filter by category
categoryList.addEventListener('click', (e) => {
    if (e.target.classList.contains('category-tag')) {
        // Update active class
        document.querySelectorAll('.category-tag').forEach(tag => tag.classList.remove('active'));
        e.target.classList.add('active');
        
        const category = e.target.dataset.category;
        const filtered = category === 'all' 
            ? games 
            : games.filter(g => g.category === category);
        
        renderGames(filtered);
    }
});

// Search functionality
searchInput.addEventListener('input', (e) => {
    const term = e.target.value.toLowerCase();
    const filtered = games.filter(g => 
        g.title.toLowerCase().includes(term) || 
        g.category.toLowerCase().includes(term)
    );
    renderGames(filtered);
});

// Add smooth reveal animation on scroll
const observerOptions = {
    threshold: 0.1
};

const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.style.opacity = '1';
            entry.target.style.transform = 'translateY(0)';
        }
    });
}, observerOptions);

document.querySelectorAll('.game-card').forEach(card => {
    card.style.opacity = '0';
    card.style.transform = 'translateY(30px)';
    card.style.transition = 'all 0.6s ease-out';
    observer.observe(card);
});
