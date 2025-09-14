// World Lighters Church App - JavaScript Functionality

// Sample Data
const booksData = [
    {
        id: 1,
        title: "Walking in God's Light",
        author: "Pastor Johnson",
        price: 15.99,
        description: "A powerful journey of faith and spiritual growth",
        icon: "book-fill"
    },
    {
        id: 2,
        title: "Seeds of Faith",
        author: "Dr. Sarah Williams",
        price: 12.99,
        description: "Planting faith for a fruitful Christian life",
        icon: "flower1"
    },
    {
        id: 3,
        title: "Light in Darkness",
        author: "Rev. Michael Brown",
        price: 18.50,
        description: "Finding hope during life's difficult moments",
        icon: "lightbulb-fill"
    },
    {
        id: 4,
        title: "The Prayer Warrior",
        author: "Sister Mary Grace",
        price: 14.99,
        description: "Strengthening your prayer life and connection with God",
        icon: "hand-thumbs-up-fill"
    },
    {
        id: 5,
        title: "Biblical Foundations",
        author: "Pastor David Lee",
        price: 22.99,
        description: "Essential teachings for new believers",
        icon: "building-fill"
    },
    {
        id: 6,
        title: "Worship & Praise",
        author: "Music Minister Lisa",
        price: 16.99,
        description: "Exploring the heart of Christian worship",
        icon: "music-note-beamed"
    }
];

const programsData = [
    {
        id: 1,
        title: "Annual Faith Conference",
        date: "Dec 15",
        year: "2024",
        time: "9:00 AM - 6:00 PM",
        description: "Join us for a day of powerful teachings, worship, and fellowship",
        speaker: "Guest Speaker: Bishop Thomas",
        location: "Main Sanctuary"
    },
    {
        id: 2,
        title: "Christmas Cantata",
        date: "Dec 22",
        year: "2024",
        time: "7:00 PM",
        description: "Celebrate the birth of Jesus with our choir's special performance",
        speaker: "World Lighters Choir",
        location: "Main Sanctuary"
    },
    {
        id: 3,
        title: "New Year Prayer Vigil",
        date: "Dec 31",
        year: "2024",
        time: "10:00 PM - 1:00 AM",
        description: "End the year in prayer and start the new year with God's blessings",
        speaker: "Pastor Johnson & Team",
        location: "Prayer Chapel"
    },
    {
        id: 4,
        title: "Youth Winter Retreat",
        date: "Jan 12",
        year: "2025",
        time: "Friday - Sunday",
        description: "A weekend of fun, fellowship, and spiritual growth for our youth",
        speaker: "Youth Pastor Mark",
        location: "Camp Galilee"
    },
    {
        id: 5,
        title: "Women's Ministry Brunch",
        date: "Jan 20",
        year: "2025",
        time: "10:00 AM - 12:00 PM",
        description: "Fellowship, food, and inspirational teaching for women of all ages",
        speaker: "Sister Mary Grace",
        location: "Fellowship Hall"
    },
    {
        id: 6,
        title: "Men's Brotherhood Meeting",
        date: "Jan 27",
        year: "2025",
        time: "8:00 AM - 10:00 AM",
        description: "Building stronger men of faith through fellowship and study",
        speaker: "Deacon Robert Smith",
        location: "Conference Room"
    }
];

const videosData = [
    {
        id: 1,
        title: "The Power of Faith",
        speaker: "Pastor Johnson",
        duration: "45:30",
        date: "Dec 10, 2024",
        description: "Discover the transformative power of unwavering faith in God",
        views: 1250
    },
    {
        id: 2,
        title: "Walking in Love",
        speaker: "Dr. Sarah Williams",
        duration: "38:15",
        date: "Dec 3, 2024",
        description: "How to live a life that reflects God's love to others",
        views: 987
    },
    {
        id: 3,
        title: "Preparing for Purpose",
        speaker: "Youth Pastor Mark",
        duration: "42:22",
        date: "Nov 26, 2024",
        description: "Finding and fulfilling your God-given purpose",
        views: 1456
    },
    {
        id: 4,
        title: "Thanksgiving Praise",
        speaker: "Music Ministry",
        duration: "35:45",
        date: "Nov 24, 2024",
        description: "Special Thanksgiving worship service highlights",
        views: 2103
    },
    {
        id: 5,
        title: "The Gift of Grace",
        speaker: "Pastor Johnson",
        duration: "41:18",
        date: "Nov 19, 2024",
        description: "Understanding and receiving God's amazing grace",
        views: 1789
    },
    {
        id: 6,
        title: "Building Strong Families",
        speaker: "Rev. Michael Brown",
        duration: "48:30",
        date: "Nov 12, 2024",
        description: "Biblical principles for healthy family relationships",
        views: 1342
    }
];

// Initialize App
document.addEventListener('DOMContentLoaded', function() {
    loadBooks();
    loadPrograms();
    loadVideos();
    initializeNavigation();
    initializeAnimations();
});

// Load Books
function loadBooks(count = 3) {
    const bookGrid = document.getElementById('book-grid');
    const booksToShow = booksData.slice(0, count);
    
    bookGrid.innerHTML = booksToShow.map(book => `
        <div class="col-lg-4 col-md-6 mb-4 fade-in">
            <div class="book-card">
                <div class="book-cover">
                    <i class="bi bi-${book.icon}"></i>
                </div>
                <div class="p-4">
                    <h5 class="card-title">${book.title}</h5>
                    <p class="text-muted small mb-2">by ${book.author}</p>
                    <p class="card-text text-muted small">${book.description}</p>
                    <div class="d-flex justify-content-between align-items-center">
                        <span class="book-price">$${book.price}</span>
                        <button class="btn btn-primary btn-sm" onclick="purchaseBook(${book.id})">
                            <i class="bi bi-cart-plus me-1"></i>Buy Now
                        </button>
                    </div>
                </div>
            </div>
        </div>
    `).join('');
}

// Load More Books
function loadMoreBooks() {
    loadBooks(booksData.length);
    const button = document.querySelector('button[onclick="loadMoreBooks()"]');
    button.style.display = 'none';
}

// Load Programs
function loadPrograms() {
    const programsList = document.getElementById('programs-list');
    const programsToShow = programsData.slice(0, 6);
    
    programsList.innerHTML = programsToShow.map(program => `
        <div class="col-lg-4 col-md-6 mb-4 fade-in">
            <div class="program-card h-100">
                <div class="program-date">
                    <div class="h4 mb-0">${program.date}</div>
                    <small>${program.year}</small>
                </div>
                <div class="p-4">
                    <h5 class="card-title">${program.title}</h5>
                    <p class="text-muted small mb-2">
                        <i class="bi bi-clock me-1"></i>${program.time}
                    </p>
                    <p class="text-muted small mb-2">
                        <i class="bi bi-geo-alt me-1"></i>${program.location}
                    </p>
                    <p class="card-text small mb-3">${program.description}</p>
                    <div class="d-flex justify-content-between align-items-center">
                        <small class="text-primary fw-bold">${program.speaker}</small>
                        <button class="btn btn-outline-primary btn-sm" onclick="registerProgram(${program.id})">
                            <i class="bi bi-calendar-plus me-1"></i>Register
                        </button>
                    </div>
                </div>
            </div>
        </div>
    `).join('');
}

// Load Videos
function loadVideos(count = 3) {
    const videoGrid = document.getElementById('video-grid');
    const videosToShow = videosData.slice(0, count);
    
    videoGrid.innerHTML = videosToShow.map(video => `
        <div class="col-lg-4 col-md-6 mb-4 fade-in">
            <div class="video-card" onclick="playVideo(${video.id})">
                <div class="video-thumbnail">
                    <i class="bi bi-play-circle-fill"></i>
                </div>
                <div class="p-4">
                    <h5 class="card-title">${video.title}</h5>
                    <p class="text-muted small mb-2">${video.speaker} • ${video.date}</p>
                    <p class="card-text small mb-3">${video.description}</p>
                    <div class="d-flex justify-content-between align-items-center">
                        <small class="text-muted">
                            <i class="bi bi-clock me-1"></i>${video.duration}
                        </small>
                        <small class="text-muted">
                            <i class="bi bi-eye me-1"></i>${video.views.toLocaleString()} views
                        </small>
                    </div>
                </div>
            </div>
        </div>
    `).join('');
}

// Load More Videos
function loadMoreVideos() {
    loadVideos(videosData.length);
    const button = document.querySelector('a[onclick="loadMoreVideos()"]');
    button.style.display = 'none';
}

// Giving Modal Functions
function showGivingModal(type) {
    const modal = new bootstrap.Modal(document.getElementById('givingModal'));
    const modalTitle = document.getElementById('givingModalTitle');
    
    const titles = {
        'tithe': 'Give Your Tithe',
        'offering': 'Make an Offering',
        'seed': 'Sow a Seed of Faith',
        'missions': 'Support Missions'
    };
    
    modalTitle.textContent = titles[type] || 'Make a Donation';
    modal.show();
}

function processDonation() {
    const amount = document.getElementById('donationAmount').value;
    const name = document.getElementById('donorName').value;
    const email = document.getElementById('donorEmail').value;
    const prayerRequest = document.getElementById('prayerRequest').value;
    
    if (!amount || !name || !email) {
        alert('Please fill in all required fields.');
        return;
    }
    
    // Simulate donation processing
    const button = document.querySelector('button[onclick="processDonation()"]');
    const originalText = button.innerHTML;
    button.innerHTML = '<span class="loading"></span> Processing...';
    button.disabled = true;
    
    setTimeout(() => {
        alert(`Thank you ${name} for your generous gift of $${amount}! Your donation has been processed successfully.`);
        bootstrap.Modal.getInstance(document.getElementById('givingModal')).hide();
        document.getElementById('givingForm').reset();
        button.innerHTML = originalText;
        button.disabled = false;
    }, 2000);
}

// Interactive Functions
function purchaseBook(bookId) {
    const book = booksData.find(b => b.id === bookId);
    if (book) {
        alert(`Thank you for your interest in "${book.title}"! This will redirect you to our secure checkout page.`);
        // In a real app, this would redirect to a payment processor
    }
}

function registerProgram(programId) {
    const program = programsData.find(p => p.id === programId);
    if (program) {
        const confirmed = confirm(`Register for "${program.title}" on ${program.date}, ${program.year}?`);
        if (confirmed) {
            alert(`You've been registered for ${program.title}! We'll send you a confirmation email soon.`);
        }
    }
}

function playVideo(videoId) {
    const video = videosData.find(v => v.id === videoId);
    if (video) {
        alert(`Now playing: "${video.title}" by ${video.speaker}. In a full implementation, this would open our video player.`);
        // In a real app, this would open a video modal or redirect to video page
    }
}

// Navigation Functions
function initializeNavigation() {
    // Smooth scrolling for navigation links
    const navLinks = document.querySelectorAll('a[href^="#"]');
    navLinks.forEach(link => {
        link.addEventListener('click', function(e) {
            e.preventDefault();
            const target = document.querySelector(this.getAttribute('href'));
            if (target) {
                target.scrollIntoView({
                    behavior: 'smooth',
                    block: 'start'
                });
            }
        });
    });
    
    // Navbar background on scroll
    window.addEventListener('scroll', function() {
        const navbar = document.querySelector('.navbar');
        if (window.scrollY > 100) {
            navbar.style.backgroundColor = 'rgba(13, 110, 253, 0.95)';
        } else {
            navbar.style.backgroundColor = '';
        }
    });
}

// Animation Functions
function initializeAnimations() {
    // Intersection Observer for fade-in animations
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.style.opacity = '1';
                entry.target.style.transform = 'translateY(0)';
            }
        });
    }, {
        threshold: 0.1
    });
    
    // Observe elements with fade-in class
    document.querySelectorAll('.fade-in').forEach(el => {
        el.style.opacity = '0';
        el.style.transform = 'translateY(30px)';
        el.style.transition = 'opacity 0.8s ease, transform 0.8s ease';
        observer.observe(el);
    });
}

// Utility Functions
function formatDate(dateString) {
    const options = { year: 'numeric', month: 'long', day: 'numeric' };
    return new Date(dateString).toLocaleDateString('en-US', options);
}

function formatCurrency(amount) {
    return new Intl.NumberFormat('en-US', {
        style: 'currency',
        currency: 'USD'
    }).format(amount);
}

// Form Validation
function validateEmail(email) {
    const re = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return re.test(email);
}

// Local Storage Functions
function saveToLocalStorage(key, data) {
    try {
        localStorage.setItem(key, JSON.stringify(data));
        return true;
    } catch (error) {
        console.error('Error saving to localStorage:', error);
        return false;
    }
}

function loadFromLocalStorage(key) {
    try {
        const data = localStorage.getItem(key);
        return data ? JSON.parse(data) : null;
    } catch (error) {
        console.error('Error loading from localStorage:', error);
        return null;
    }
}

// Search Functionality
function searchContent(query) {
    const results = [];
    const searchQuery = query.toLowerCase();
    
    // Search books
    booksData.forEach(book => {
        if (book.title.toLowerCase().includes(searchQuery) || 
            book.author.toLowerCase().includes(searchQuery) ||
            book.description.toLowerCase().includes(searchQuery)) {
            results.push({type: 'book', item: book});
        }
    });
    
    // Search programs
    programsData.forEach(program => {
        if (program.title.toLowerCase().includes(searchQuery) ||
            program.description.toLowerCase().includes(searchQuery) ||
            program.speaker.toLowerCase().includes(searchQuery)) {
            results.push({type: 'program', item: program});
        }
    });
    
    // Search videos
    videosData.forEach(video => {
        if (video.title.toLowerCase().includes(searchQuery) ||
            video.speaker.toLowerCase().includes(searchQuery) ||
            video.description.toLowerCase().includes(searchQuery)) {
            results.push({type: 'video', item: video});
        }
    });
    
    return results;
}

// Error Handling
window.addEventListener('error', function(e) {
    console.error('JavaScript Error:', e.error);
    // In a production app, you might want to report this to an error tracking service
});

// Console welcome message
console.log('%c🌟 Welcome to World Lighters Church App! 🌟', 
    'color: #667eea; font-size: 16px; font-weight: bold;');
console.log('%cIlluminating the world with God\'s love and light.', 
    'color: #764ba2; font-size: 14px;');