// Car Data - Initial State
const defaultFleet = [
    {
        id: 1,
        name: "Porsche 911 GT3",
        type: "sport",
        price: 1200,
        image: "https://images.unsplash.com/photo-1503376763036-066120622c74?ixlib=rb-4.0.3&auto=format&fit=crop&w=1350&q=80",
        specs: { speed: "318 km/h", acceleration: "3.4s", seats: 2 }
    },
    {
        id: 2,
        name: "Mercedes-AMG G63",
        type: "suv",
        price: 950,
        image: "https://images.unsplash.com/photo-1520031441872-ddb153969f3b?ixlib=rb-4.0.3&auto=format&fit=crop&w=1350&q=80",
        specs: { speed: "220 km/h", acceleration: "4.5s", seats: 5 }
    },
    {
        id: 3,
        name: "Rolls-Royce Ghost",
        type: "luxury",
        price: 1800,
        image: "https://images.unsplash.com/photo-1631295868223-6326585131f4?ixlib=rb-4.0.3&auto=format&fit=crop&w=1350&q=80",
        specs: { speed: "250 km/h", acceleration: "4.8s", seats: 4 }
    },
    {
        id: 4,
        name: "Lamborghini Huracán",
        type: "sport",
        price: 1500,
        image: "https://images.unsplash.com/photo-1511919884226-fd3cad34687c?ixlib=rb-4.0.3&auto=format&fit=crop&w=1350&q=80",
        specs: { speed: "325 km/h", acceleration: "2.9s", seats: 2 }
    },
    {
        id: 5,
        name: "Range Rover Autobiography",
        type: "suv",
        price: 800,
        image: "https://images.unsplash.com/photo-1606016159991-dfe4f2746ad2?ixlib=rb-4.0.3&auto=format&fit=crop&w=1350&q=80",
        specs: { speed: "225 km/h", acceleration: "5.4s", seats: 5 }
    },
    {
        id: 6,
        name: "Bentley Continental GT",
        type: "luxury",
        price: 1100,
        image: "https://images.unsplash.com/photo-1580273916550-e323be2ebdd9?ixlib=rb-4.0.3&auto=format&fit=crop&w=1350&q=80",
        specs: { speed: "333 km/h", acceleration: "3.6s", seats: 4 }
    }
];

// Load Fleet from LocalStorage
let fleet = JSON.parse(localStorage.getItem('luxeDriveFleet')) || defaultFleet;

// Save if initialization
if (!localStorage.getItem('luxeDriveFleet')) {
    localStorage.setItem('luxeDriveFleet', JSON.stringify(fleet));
}

// DOM Elements
const fleetGrid = document.getElementById('fleet-grid');
const filterBtns = document.querySelectorAll('.filter-btn');
const modalBackdrop = document.getElementById('booking-modal');
const closeModalBtn = document.querySelector('.close-modal');
const bookingForm = document.getElementById('booking-form');

// Initialize
document.addEventListener('DOMContentLoaded', () => {
    renderFleet(fleet);
    setupEventListeners();
});

// Render Fleet
function renderFleet(cars) {
    fleetGrid.innerHTML = cars.map(car => `
        <div class="car-card">
            <div class="car-image-container">
                <img src="${car.image}" alt="${car.name}">
            </div>
            <div class="car-info">
                <div class="car-header">
                    <div>
                        <h3>${car.name}</h3>
                        <span class="car-type">${car.type}</span>
                    </div>
                    <div class="car-price">
                        $${car.price}
                        <span>/day</span>
                    </div>
                </div>
                
                <div class="car-specs">
                    <div class="spec-item">
                        <i class="fas fa-tachometer-alt"></i>
                        <span>${car.specs.speed}</span>
                    </div>
                    <div class="spec-item">
                        <i class="fas fa-stopwatch"></i>
                        <span>${car.specs.acceleration}</span>
                    </div>
                    <div class="spec-item">
                        <i class="fas fa-user"></i>
                        <span>${car.specs.seats} Seats</span>
                    </div>
                </div>
                
                <button class="btn btn-primary full-width" onclick="openBookingModal(${car.id})">
                    Book Now
                </button>
            </div>
        </div>
    `).join('');
}

// Event Listeners
function setupEventListeners() {
    // Filters
    filterBtns.forEach(btn => {
        btn.addEventListener('click', () => {
            // Update active button
            filterBtns.forEach(b => b.classList.remove('active'));
            btn.classList.add('active');

            // Filter cars
            const type = btn.dataset.type;
            const filtered = type === 'all'
                ? fleet
                : fleet.filter(car => car.type === type);

            renderFleet(filtered);
        });
    });

    // Modal Close
    closeModalBtn.addEventListener('click', closeModal);
    modalBackdrop.addEventListener('click', (e) => {
        if (e.target === modalBackdrop) closeModal();
    });

    // Form Submit
    bookingForm.addEventListener('submit', (e) => {
        e.preventDefault();
        // Mock submission
        const btn = bookingForm.querySelector('button');
        const originalText = btn.innerText;

        btn.innerText = 'Processing...';
        btn.disabled = true;

        setTimeout(() => {
            btn.innerText = 'Booking Confirmed!';
            btn.style.background = '#10b981'; // Green

            setTimeout(() => {
                closeModal();
                btn.innerText = originalText;
                btn.disabled = false;
                btn.style.background = ''; // Reset
                bookingForm.reset();
            }, 1000);
        }, 1500);
    });

    // Smooth Scroll for Nav Links
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function (e) {
            e.preventDefault();
            document.querySelector(this.getAttribute('href')).scrollIntoView({
                behavior: 'smooth'
            });
        });
    });
}

// Modal Functions
function openBookingModal(carId) {
    const car = fleet.find(c => c.id === carId);
    if (!car) return;

    // Populate Modal
    document.getElementById('modal-car-img').src = car.image;
    document.getElementById('modal-car-name').innerText = car.name;
    document.getElementById('modal-car-price').innerText = `$${car.price}`;

    // Show Modal
    modalBackdrop.classList.add('active');
    document.body.style.overflow = 'hidden'; // Prevent scrolling
}

function closeModal() {
    modalBackdrop.classList.remove('active');
    document.body.style.overflow = '';
}

// Make accessible globally
window.openBookingModal = openBookingModal;
