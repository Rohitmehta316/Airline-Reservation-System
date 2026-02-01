// Global State
let currentUser = JSON.parse(localStorage.getItem('currentUser')) || null;
let selectedFlight = null;

// Sample Flight Data
const flights = [
    {
        id: 1,
        airline: "SkyVoyage",
        from: "New York",
        to: "London",
        departTime: "10:30 AM",
        arriveTime: "10:30 PM",
        date: "2024-12-25",
        duration: "7h 00m",
        price: 899,
        seats: 45
    },
    {
        id: 2,
        airline: "SkyVoyage",
        from: "Dubai",
        to: "Mumbai",
        departTime: "02:15 PM",
        arriveTime: "07:45 PM",
        date: "2024-12-26",
        duration: "3h 30m",
        price: 349,
        seats: 32
    },
    {
        id: 3,
        airline: "SkyVoyage",
        from: "Singapore",
        to: "Tokyo",
        departTime: "08:00 AM",
        arriveTime: "03:30 PM",
        date: "2024-12-27",
        duration: "6h 30m",
        price: 675,
        seats: 28
    },
    {
        id: 4,
        airline: "SkyVoyage",
        from: "Paris",
        to: "New York",
        departTime: "06:45 PM",
        arriveTime: "09:15 PM",
        date: "2024-12-28",
        duration: "8h 30m",
        price: 950,
        seats: 52
    },
    {
        id: 5,
        airline: "SkyVoyage",
        from: "Sydney",
        to: "Singapore",
        departTime: "11:20 AM",
        arriveTime: "05:50 PM",
        date: "2024-12-29",
        duration: "8h 30m",
        price: 720,
        seats: 38
    },
    {
        id: 6,
        airline: "SkyVoyage",
        from: "London",
        to: "Dubai",
        departTime: "03:30 PM",
        arriveTime: "01:15 AM",
        date: "2024-12-30",
        duration: "1h 45m",
        price: 580,
        seats: 41
    },
    {
        id: 7,
        airline: "SkyVoyage",
        from: "Bhopal",
        to: "Raipur",
        departTime: "04:30 PM",
        arriveTime: "05:15 AM",
        date: "2024-12-30",
        duration: "1h 45m",
        price: 590,
        seats: 49
    },
    {
        id: 8,
        airline: "SkyVoyage",
        from: "Raipur",
        to: "Bhopal",
        departTime: "05:30 PM",
        arriveTime: "06:15 AM",
        date: "2024-12-30",
        duration: "1h 45m",
        price: 590,
        seats: 49
    },
      {
        id: 9,
        airline: "SkyVoyage",
        from: "Mumbai",
        to: "Delhi",
        departTime: "06:30 PM",
        arriveTime: "06:35 AM",
        date: "2024-12-30",
        duration: "2h 45m",
        price: 500,
        seats: 44
    },
    {
        id: 10,
        airline: "SkyVoyage",
        from: "Delhi",
        to: "Mumbai",
        departTime: "07:30 PM",
        arriveTime: "08:35 AM",
        date: "2024-12-30",
        duration: "2h 45m",
        price: 500,
        seats: 44
    },
     {
        id: 11,
        airline: "SkyVoyage",
        from: "Chennai",
        to: "Kolkat",
        departTime: "08:30 PM",
        arriveTime: "09:35 AM",
        date: "2024-12-30",
        duration: "3h 45m",
        price: 600,
        seats: 55
    },
     {
        id: 12,
        airline: "SkyVoyage",
        from: "Kolkata",
        to: "Chennai",
        departTime: "07:30 PM",
        arriveTime: "08:35 AM",
        date: "2024-12-30",
        duration: "2h 45m",
        price: 600,
        seats: 55
    },
      {
        id: 13,
        airline: "SkyVoyage",
        from: "Mumbai",
        to: "Dubai",
        departTime: "08:30 PM",
        arriveTime: "10:35 AM",
        date: "2024-12-30",
        duration: "3h 45m",
        price: 800,
        seats: 65
    },
];

// Initialize App
document.addEventListener('DOMContentLoaded', function() {
    initNavigation();
    initAuth();
    initForms();
    displayAllFlights();
    updateAuthUI();
    
    // Set minimum date for flight search
    const today = new Date().toISOString().split('T')[0];
    document.getElementById('departDate').setAttribute('min', today);
});

// Navigation
function initNavigation() {
    const navLinks = document.querySelectorAll('.nav-link');
    const hamburger = document.getElementById('hamburger');
    const navMenu = document.getElementById('navMenu');
    
    // Navigate between pages
    navLinks.forEach(link => {
        link.addEventListener('click', function(e) {
            e.preventDefault();
            const page = this.getAttribute('data-page');
            if (page) {
                navigateTo(page);
                navMenu.classList.remove('active');
            }
        });
    });
    
    // Footer links
    const footerLinks = document.querySelectorAll('.footer a[data-page]');
    footerLinks.forEach(link => {
        link.addEventListener('click', function(e) {
            e.preventDefault();
            const page = this.getAttribute('data-page');
            if (page) {
                navigateTo(page);
            }
        });
    });
    
    // Hamburger menu
    hamburger.addEventListener('click', function() {
        navMenu.classList.toggle('active');
    });
    
    // Logo click
    document.querySelector('.logo').addEventListener('click', function() {
        navigateTo('home');
    });
}

function navigateTo(pageName) {
    // Hide all pages
    document.querySelectorAll('.page').forEach(page => {
        page.classList.remove('active');
    });
    
    // Show selected page
    const selectedPage = document.getElementById(pageName);
    if (selectedPage) {
        selectedPage.classList.add('active');
    }

    // Display booked tickets if on bookings page
    if (pageName === "bookings") {
        displayBookedTickets();
    }
    
    // Update active nav link
    document.querySelectorAll('.nav-link').forEach(link => {
        link.classList.remove('active');
        if (link.getAttribute('data-page') === pageName) {
            link.classList.add('active');
        }
    });
    
    // Scroll to top
    window.scrollTo({ top: 0, behavior: 'smooth' });
}


function scrollToSearch() {
    const searchSection = document.getElementById('searchSection');
    searchSection.scrollIntoView({ behavior: 'smooth' });
}

// Authentication
function initAuth() {
    const loginForm = document.getElementById('loginForm');
    const signupForm = document.getElementById('signupForm');
    const toggleAuth = document.getElementById('toggleAuth');
    const googleSignIn = document.getElementById('googleSignIn');
    const logoutBtn = document.getElementById('logoutBtn');
    
    // Login
    loginForm.addEventListener('submit', function(e) {
        e.preventDefault();
        const email = document.getElementById('loginEmail').value;
        const password = document.getElementById('loginPassword').value;
        
        // Check if user exists
        const users = JSON.parse(localStorage.getItem('users')) || [];
        const user = users.find(u => u.email === email && u.password === password);
        
        if (user) {
            currentUser = { name: user.name, email: user.email };
            localStorage.setItem('currentUser', JSON.stringify(currentUser));
            updateAuthUI();
            showAlert('Login successful! Welcome back, ' + user.name, 'success');
            navigateTo('home');
            loginForm.reset();
        } else {
            showAlert('Invalid email or password. Please try again.', 'error');
        }
    });
    
    // Signup
    signupForm.addEventListener('submit', function(e) {
        e.preventDefault();
        const name = document.getElementById('signupName').value;
        const email = document.getElementById('signupEmail').value;
        const password = document.getElementById('signupPassword').value;
        
        // Get existing users
        const users = JSON.parse(localStorage.getItem('users')) || [];
        
        // Check if email already exists
        if (users.some(u => u.email === email)) {
            showAlert('Email already registered. Please login.', 'error');
            return;
        }
        
        // Add new user
        users.push({ name, email, password });
        localStorage.setItem('users', JSON.stringify(users));
        
        // Auto login
        currentUser = { name, email };
        localStorage.setItem('currentUser', JSON.stringify(currentUser));
        updateAuthUI();
        showAlert('Account created successfully! Welcome, ' + name, 'success');
        navigateTo('home');
        signupForm.reset();
    });
    
    // Toggle between login and signup
    toggleAuth.addEventListener('click', function(e) {
        e.preventDefault();
        const isLogin = loginForm.style.display !== 'none';
        
        if (isLogin) {
            loginForm.style.display = 'none';
            signupForm.style.display = 'block';
            document.getElementById('authTitle').textContent = 'Create Account';
            document.getElementById('authSubtitle').textContent = 'Join SkyVoyage today';
            document.getElementById('toggleText').innerHTML = 'Already have an account? <a href="#" id="toggleAuth">Login</a>';
        } else {
            loginForm.style.display = 'block';
            signupForm.style.display = 'none';
            document.getElementById('authTitle').textContent = 'Welcome Back';
            document.getElementById('authSubtitle').textContent = 'Login to access your bookings';
            document.getElementById('toggleText').innerHTML = 'Don\'t have an account? <a href="#" id="toggleAuth">Sign up</a>';
        }
        
        // Re-attach event listener
        document.getElementById('toggleAuth').addEventListener('click', arguments.callee);
    });
    
    // Google Sign-In (Demo)
    googleSignIn.addEventListener('click', function() {
        const googleUser = {
            name: 'Google User',
            email: 'user@gmail.com'
        };
        
        currentUser = googleUser;
        localStorage.setItem('currentUser', JSON.stringify(currentUser));
        updateAuthUI();
        showAlert('Signed in with Google successfully!', 'success');
        navigateTo('home');
    });
    
    // Logout
    logoutBtn.addEventListener('click', function() {
        currentUser = null;
        localStorage.removeItem('currentUser');
        updateAuthUI();
        // Clear bookings display on logout
const container = document.getElementById("bookingsContainer");
if (container) container.innerHTML = "<p style='text-align:center; color:#666;'>Please login to view bookings.</p>";

        showAlert('Logged out successfully', 'success');
        navigateTo('home');
    });
}

function updateAuthUI() {
    const authBtn = document.getElementById('authBtn');
    const userName = document.getElementById('userName');
    const logoutBtn = document.getElementById('logoutBtn');
    
    if (currentUser) {
        authBtn.style.display = 'none';
        userName.style.display = 'inline';
        userName.textContent = 'Hi, ' + currentUser.name;
        logoutBtn.style.display = 'inline-block';
    } else {
        authBtn.style.display = 'inline';
        userName.style.display = 'none';
        logoutBtn.style.display = 'none';
    }
}

// Forms
function initForms() {
    // Search Form
    const searchForm = document.getElementById('searchForm');
    searchForm.addEventListener('submit', function(e) {
        e.preventDefault();
        const from = document.getElementById('fromCity').value;
        const to = document.getElementById('toCity').value;
        const date = document.getElementById('departDate').value;
        const passengers = document.getElementById('passengers').value;
        
        if (from === to) {
            showAlert('Departure and arrival cities cannot be the same', 'error');
            return;
        }
        
        // Filter flights
        const filteredFlights = flights.filter(flight => 
            flight.from === from && flight.to === to
        );
        
        if (filteredFlights.length > 0) {
            displayFlights(filteredFlights);
            navigateTo('flights');
        } else {
            showAlert('No flights found for this route. Showing all available flights.', 'info');
            displayAllFlights();
            navigateTo('flights');
        }
    });
    
    // Booking Form
    const bookingForm = document.getElementById('bookingForm');
    bookingForm.addEventListener('submit', function(e) {
        e.preventDefault();
        
        if (!currentUser) {
            showAlert('Please login to complete your booking', 'error');
            navigateTo('login');
            return;
        }
        
        const booking = {
            id: 'BK' + Date.now().toString().slice(-8),
            flight: selectedFlight,
            passenger: {
                name: document.getElementById('passengerName').value,
                email: document.getElementById('passengerEmail').value,
                phone: document.getElementById('passengerPhone').value
            },
            seatClass: document.getElementById('seatClass').value,
            bookingDate: new Date().toLocaleDateString(),
            status: 'Confirmed'
        };
        
        // Save booking
        const bookings = JSON.parse(localStorage.getItem('bookings')) || [];
        bookings.push(booking);
        localStorage.setItem('bookings', JSON.stringify(bookings));
        
        // Display confirmation
        displayConfirmation(booking);
        navigateTo('confirmation');
        bookingForm.reset();
    });
    
    // Contact Form
    const contactForm = document.getElementById('contactForm');
    contactForm.addEventListener('submit', function(e) {
        e.preventDefault();
        showAlert('Thank you for your message! We will get back to you soon.', 'success');
        contactForm.reset();
    });
}

// Flight Display
function displayAllFlights() {
    displayFlights(flights);
}

function displayFlights(flightList) {
    const container = document.getElementById('flightsContainer');
    
    if (flightList.length === 0) {
        container.innerHTML = '<p style="text-align: center; color: #666; padding: 40px;">No flights available</p>';
        return;
    }
    
    container.innerHTML = flightList.map(flight => `
        <div class="flight-card">
            <div class="flight-info">
                <div class="airline-logo">
                    <i class="fas fa-plane"></i>
                </div>
                <div class="flight-details">
                    <div class="airline-name">${flight.airline} Airlines</div>
                    <div class="route">
                        <div>
                            <div class="city">${flight.from}</div>
                            <div class="time">${flight.departTime}</div>
                        </div>
                        <div class="arrow">
                            <i class="fas fa-arrow-right"></i>
                        </div>
                        <div>
                            <div class="city">${flight.to}</div>
                            <div class="time">${flight.arriveTime}</div>
                        </div>
                    </div>
                    <div class="flight-meta">
                        <span><i class="fas fa-clock"></i> ${flight.duration}</span>
                        <span><i class="fas fa-calendar"></i> ${flight.date}</span>
                        <span><i class="fas fa-chair"></i> ${flight.seats} seats</span>
                    </div>
                </div>
            </div>
            <div class="flight-action">
                <div class="price">$${flight.price}</div>
                <button class="book-btn" onclick="bookFlight(${flight.id})">
                    <i class="fas fa-ticket-alt"></i> Book Now
                </button>
            </div>
        </div>
    `).join('');
}

function bookFlight(flightId) {
    if (!currentUser) {
        showAlert('Please login to book a flight', 'error');
        navigateTo('login');
        return;
    }
    
    selectedFlight = flights.find(f => f.id === flightId);
    
    if (selectedFlight) {
        displayBookingSummary(selectedFlight);
        navigateTo('booking');
    }
}

function displayBookingSummary(flight) {
    const summary = document.getElementById('flightSummary');
    summary.innerHTML = `
        <h3>Flight Summary</h3>
        <div class="summary-row">
            <span>Airline:</span>
            <span>${flight.airline} Airlines</span>
        </div>
        <div class="summary-row">
            <span>Route:</span>
            <span>${flight.from} → ${flight.to}</span>
        </div>
        <div class="summary-row">
            <span>Departure:</span>
            <span>${flight.date} at ${flight.departTime}</span>
        </div>
        <div class="summary-row">
            <span>Duration:</span>
            <span>${flight.duration}</span>
        </div>
        <div class="summary-row">
            <span>Base Fare:</span>
            <span>$${flight.price}</span>
        </div>
    `;
}

function displayConfirmation(booking) {
    const details = document.getElementById('confirmationDetails');
    const totalPrice = booking.seatClass === 'Business' ? 
        booking.flight.price * 1.5 : booking.flight.price;
    
    details.innerHTML = `
        <div class="booking-id">Booking ID: ${booking.id}</div>
        <div style="margin-top: 20px;">
            <div class="detail-row">
                <span class="detail-label">Passenger Name:</span>
                <span class="detail-value">${booking.passenger.name}</span>
            </div>
            <div class="detail-row">
                <span class="detail-label">Email:</span>
                <span class="detail-value">${booking.passenger.email}</span>
            </div>
            <div class="detail-row">
                <span class="detail-label">Phone:</span>
                <span class="detail-value">${booking.passenger.phone}</span>
            </div>
            <div class="detail-row">
                <span class="detail-label">Flight:</span>
                <span class="detail-value">${booking.flight.from} → ${booking.flight.to}</span>
            </div>
            <div class="detail-row">
                <span class="detail-label">Date:</span>
                <span class="detail-value">${booking.flight.date}</span>
            </div>
            <div class="detail-row">
                <span class="detail-label">Departure Time:</span>
                <span class="detail-value">${booking.flight.departTime}</span>
            </div>
            <div class="detail-row">
                <span class="detail-label">Seat Class:</span>
                <span class="detail-value">${booking.seatClass}</span>
            </div>
            <div class="detail-row">
                <span class="detail-label">Total Paid:</span>
                <span class="detail-value" style="color: #0066CC; font-size: 20px;">$${totalPrice}</span>
            </div>
        </div>
    `;
}

// Alert System
function showAlert(message, type) {
    // Remove existing alerts
    const existingAlert = document.querySelector('.custom-alert');
    if (existingAlert) {
        existingAlert.remove();
    }
    
    const colors = {
        success: '#4CAF50',
        error: '#FF4757',
        info: '#0066CC'
    };
    
    const alert = document.createElement('div');
    alert.className = 'custom-alert';
    alert.style.cssText = `
        position: fixed;
        top: 90px;
        right: 20px;
        background: ${colors[type]};
        color: white;
        padding: 15px 25px;
        border-radius: 10px;
        box-shadow: 0 5px 20px rgba(0,0,0,0.2);
        z-index: 10000;
        animation: slideIn 0.3s ease;
        max-width: 400px;
    `;
    alert.textContent = message;
    
    document.body.appendChild(alert);
    
    setTimeout(() => {
        alert.style.animation = 'slideOut 0.3s ease';
        setTimeout(() => alert.remove(), 300);
    }, 4000);
}

// Add animation styles
const style = document.createElement('style');
style.textContent = `
    @keyframes slideIn {
        from {
            transform: translateX(400px);
            opacity: 0;
        }
        to {
            transform: translateX(0);
            opacity: 1;
        }
    }
    
    @keyframes slideOut {
        from {
            transform: translateX(0);
            opacity: 1;
        }
        to {
            transform: translateX(400px);
            opacity: 0;
        }
    }
`;
document.head.appendChild(style);


function displayBookedTickets() {
    const container = document.getElementById("bookingsContainer");
    if (!container) return;

    if (!currentUser) {
    container.innerHTML = "<p style='text-align:center; color:#666;'>Please login to view bookings.</p>";
    return;
}


    const bookings = JSON.parse(localStorage.getItem("bookings")) || [];

    if (bookings.length === 0) {
        container.innerHTML = "<p style='text-align:center; color:#666;'>No bookings found.</p>";
        return;
    }

    container.innerHTML = "";

    bookings.forEach(booking => {
        const card = document.createElement("div");
        card.className = "flight-card booked-card";

        card.innerHTML = `
            <div class="flight-info">
                <h3>${booking.flight.airline}</h3>
                <p><strong>${booking.flight.from}</strong> → <strong>${booking.flight.to}</strong></p>
                <p>Date: ${booking.flight.date}</p>
                <p>Time: ${booking.flight.departTime} - ${booking.flight.arriveTime}</p>
            </div>

            <div class="flight-action">
                <p>Passenger: ${booking.passenger.name}</p>
                <p>Class: ${booking.seatClass}</p>
                <p class="price">$${booking.flight.price}</p>
                <span style="color:green; font-weight:600;">${booking.status}</span>
                <button class="cancel-btn" onclick="cancelBooking('${booking.id}')">Cancel</button>
            </div>
        `;

        container.appendChild(card);
    });
}
function cancelBooking(bookingId) {
    if (!currentUser) return;

    // Get all bookings
    let allBookings = JSON.parse(localStorage.getItem("bookings")) || [];

    // Filter out the booking to cancel
    allBookings = allBookings.filter(b => b.id !== bookingId);

    // Save updated bookings
    localStorage.setItem("bookings", JSON.stringify(allBookings));

    // Refresh bookings display
    displayBookedTickets();

    // Show message
    showAlert("Booking cancelled successfully!", "success");
}

