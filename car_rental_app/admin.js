// Initial Data Fallback (matches script.js)
const defaultFleet = [
    {
        id: 1,
        name: "Porsche 911 GT3",
        type: "sport",
        price: 1200,
        image: "https://images.unsplash.com/photo-1503376763036-066120622c74?ixlib=rb-4.0.3&auto=format&fit=crop&w=1350&q=80",
        specs: { speed: "318 km/h", acceleration: "3.4s", seats: 2 }
    }
];

// State
let fleet = JSON.parse(localStorage.getItem('luxeDriveFleet')) || defaultFleet;

// DOM Elements
const loginOverlay = document.getElementById('login-overlay');
const dashboardContainer = document.getElementById('dashboard-container');
const loginForm = document.getElementById('login-form');
const navItems = document.querySelectorAll('.nav-item[data-tab]');
const sections = document.querySelectorAll('.content-section');
const fleetTableBody = document.getElementById('fleet-table-body');
const fleetStats = document.getElementById('total-cars');
const carModal = document.getElementById('car-modal');
const carForm = document.getElementById('car-form');

// Auth Check
document.addEventListener('DOMContentLoaded', () => {
    if (localStorage.getItem('adminLoggedIn') === 'true') {
        showDashboard();
    } else {
        loginOverlay.style.display = 'flex';
    }
    renderFleetTable();
    updateStats();
});

// Login Logic
loginForm.addEventListener('submit', (e) => {
    e.preventDefault();
    const username = document.getElementById('username').value;
    const password = document.getElementById('password').value;

    if (username === 'admin' && password === 'admin') {
        localStorage.setItem('adminLoggedIn', 'true');
        showDashboard();
    } else {
        document.getElementById('login-error').innerText = 'Invalid credentials';
    }
});

function showDashboard() {
    loginOverlay.style.display = 'none';
    dashboardContainer.style.display = 'flex';
}

// Logout
document.getElementById('logout-btn').addEventListener('click', (e) => {
    e.preventDefault();
    localStorage.removeItem('adminLoggedIn');
    location.reload();
});

// Navigation
navItems.forEach(item => {
    item.addEventListener('click', (e) => {
        e.preventDefault();

        // Remove active class
        navItems.forEach(n => n.classList.remove('active'));
        sections.forEach(s => s.classList.remove('active'));

        // Add active class
        item.classList.add('active');
        const tabId = item.dataset.tab;
        document.getElementById(tabId).classList.add('active');
        document.getElementById('page-title').innerText = item.innerText;
    });
});

// Fleet Management
function renderFleetTable() {
    fleetTableBody.innerHTML = fleet.map(car => `
        <tr>
            <td><img src="${car.image}" alt="${car.name}"></td>
            <td>${car.name}</td>
            <td style="text-transform: capitalize">${car.type}</td>
            <td>$${car.price}</td>
            <td>
                <button class="action-btn btn-delete" onclick="deleteCar(${car.id})">
                    <i class="fas fa-trash"></i>
                </button>
            </td>
        </tr>
    `).join('');
}

function updateStats() {
    fleetStats.innerText = fleet.length;
}

function saveFleet() {
    localStorage.setItem('luxeDriveFleet', JSON.stringify(fleet));
    renderFleetTable();
    updateStats();
}

// Add Car
window.openAddCarModal = function () {
    carModal.classList.add('active');
}

window.closeCarModal = function () {
    carModal.classList.remove('active');
    carForm.reset();
}

carForm.addEventListener('submit', (e) => {
    e.preventDefault();

    const formData = new FormData(carForm);
    const newCar = {
        id: Date.now(),
        name: formData.get('name'),
        type: formData.get('type'),
        price: Number(formData.get('price')),
        image: formData.get('image'),
        specs: {
            speed: formData.get('speed'),
            acceleration: formData.get('acceleration'),
            seats: formData.get('seats')
        }
    };

    fleet.push(newCar);
    saveFleet();
    closeCarModal();
});

// Delete Car
window.deleteCar = function (id) {
    if (confirm('Are you sure you want to delete this car?')) {
        fleet = fleet.filter(c => c.id !== id);
        saveFleet();
    }
}
