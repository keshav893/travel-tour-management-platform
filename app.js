 // TravelMate demo frontend. For production, replace localStorage auth with a secure backend.
let PACKAGES = [
    {
        id: 'rajasthan',
        name: 'Royal Rajasthan Tour',
        destination: 'Jaipur',
        from: 'Delhi',
        days: 5,
        nights: 4,
        price: 15000,
        image: 'https://images.unsplash.com/photo-1477587458883-47145ed94245?auto=format&fit=crop&w=900&q=85',
        tag: 'Culture',
        description: 'Explore royal forts, colourful bazaars, palaces and Rajasthani cuisine.',
        includes: ['Hotel stay (4 nights)', 'Breakfast', 'Local sightseeing', 'Tour coordinator'],
        itinerary: [
            'Day 1: Arrive in Jaipur and visit local markets',
            'Day 2: Amber Fort, Hawa Mahal and City Palace',
            'Day 3: Travel to Jodhpur and explore Mehrangarh Fort',
            'Day 4: Heritage sightseeing and cultural evening',
            'Day 5: Breakfast and departure'
        ]
    },
    {
        id: 'goa',
        name: 'Goa Beach Holiday',
        destination: 'Goa',
        from: 'Delhi',
        days: 4,
        nights: 3,
        price: 12000,
        image: 'https://images.unsplash.com/photo-1507525428034-b723cf961d3e?auto=format&fit=crop&w=900&q=85',
        tag: 'Beach',
        description: 'Relax on sunny beaches, enjoy sunsets and discover Goa’s coastal culture.',
        includes: ['Hotel stay (3 nights)', 'Breakfast', 'North Goa sightseeing', 'Airport transfer'],
        itinerary: [
            'Day 1: Arrival and beach sunset',
            'Day 2: North Goa beaches and forts',
            'Day 3: South Goa sightseeing and local market',
            'Day 4: Breakfast and departure'
        ]
    },
    {
        id: 'agra',
        name: 'Agra Heritage Tour',
        destination: 'Agra',
        from: 'Delhi',
        days: 2,
        nights: 1,
        price: 5000,
        image: 'https://images.unsplash.com/photo-1548013146-72479768bada?auto=format&fit=crop&w=900&q=85',
        tag: 'Heritage',
        description: 'Discover the Taj Mahal, Agra Fort and the city’s Mughal heritage.',
        includes: ['Hotel stay (1 night)', 'Breakfast', 'Local sightseeing', 'AC cab for listed visits'],
        itinerary: [
            'Day 1: Taj Mahal, Agra Fort and local food walk',
            'Day 2: Mehtab Bagh (optional) and departure'
        ]
    },
    {
        id: 'manali',
        name: 'Manali Mountain Escape',
        destination: 'Manali',
        from: 'Delhi',
        days: 5,
        nights: 4,
        price: 13500,
        image: 'https://images.unsplash.com/photo-1626621341517-bbf3d9990a23?auto=format&fit=crop&w=900&q=85',
        tag: 'Mountains',
        description: 'Enjoy mountain views, pine forests and a peaceful Himalayan getaway.',
        includes: ['Hotel stay (4 nights)', 'Breakfast and dinner', 'Local sightseeing', 'Trip coordinator'],
        itinerary: [
            'Day 1: Arrival in Manali',
            'Day 2: Hadimba Temple and Old Manali',
            'Day 3: Solang Valley (weather permitting)',
            'Day 4: Local sightseeing and leisure',
            'Day 5: Checkout and departure'
        ]
    },
    {
        id: 'kerala',
        name: 'Kerala Backwater Retreat',
        destination: 'Alleppey',
        from: 'Kochi',
        days: 4,
        nights: 3,
        price: 11000,
        image: 'https://images.unsplash.com/photo-1602216056096-3b40cc0c9944?auto=format&fit=crop&w=900&q=85',
        tag: 'Nature',
        description: 'Experience lush landscapes, backwaters and Kerala’s local cuisine.',
        includes: ['Hotel stay (3 nights)', 'Breakfast', 'Backwater boat experience', 'Local transfers'],
        itinerary: [
            'Day 1: Arrive in Kochi',
            'Day 2: Travel to Munnar and tea gardens',
            'Day 3: Alleppey backwater experience',
            'Day 4: Breakfast and departure'
        ]
    },
    {
        id: 'varanasi',
        name: 'Varanasi Spiritual Journey',
        destination: 'Varanasi',
        from: 'Delhi',
        days: 3,
        nights: 2,
        price: 7500,
        image: 'https://images.unsplash.com/photo-1561361513-2d000a50f0dc?auto=format&fit=crop&w=900&q=85',
        tag: 'Spiritual',
        description: 'Explore ancient ghats, temples and the evening Ganga Aarti.',
        includes: ['Hotel stay (2 nights)', 'Breakfast', 'Guided city tour', 'Airport/station transfers'],
                itinerary: [
            'Day 1: Arrival and evening Ganga Aarti',
            'Day 2: Sunrise boat ride and temple tour',
            'Day 3: Breakfast and departure'
        ]

    },



    {
        id: 'jim-corbett',
        name: 'Jim Corbett Wildlife Adventure',
        destination: 'Jim Corbett',
        from: 'Delhi',
        days: 3,
        nights: 2,
        price: 8500,
        tag: 'Wildlife',
        image: 'https://images.unsplash.com/photo-1511497584788-876760111969?auto=format&fit=crop&w=900&q=85',
        images: [
            'https://images.unsplash.com/photo-1511497584788-876760111969?auto=format&fit=crop&w=900&q=85',
            'https://images.unsplash.com/photo-1516426122078-c23e76319801?auto=format&fit=crop&w=900&q=85',
            'https://images.unsplash.com/photo-1472396961693-142e6e269027?auto=format&fit=crop&w=900&q=85'
        ],
        hotel: {
            name: 'Corbett Riverside Resort',
            location: 'Near Jim Corbett National Park, Uttarakhand',
            room: 'Deluxe AC Room',
            facilities: ['Swimming Pool', 'Restaurant', 'Free Wi-Fi', 'Garden View']
        },
        description: 'Explore the beautiful forests of Jim Corbett, enjoy an exciting jungle safari and experience a peaceful stay close to nature.',
        includes: [
            '2 nights hotel accommodation',
            'Daily breakfast',
            'One shared jeep safari (subject to availability and park rules)',
            'Local sightseeing',
            'Hotel transfers'
        ],
        itinerary: [
            'Day 1: Delhi to Jim Corbett, resort check-in and leisure time',
            'Day 2: Early morning jungle safari, breakfast and nature exploration',
            'Day 3: Breakfast, checkout and return to Delhi'
        ]
    },
    {
        id: 'rishikesh',
        name: 'Rishikesh Adventure Escape',
        destination: 'Rishikesh',
        from: 'Delhi',
        days: 3,
        nights: 2,
        price: 7500,
        tag: 'Adventure',
        image: 'https://images.unsplash.com/photo-1500530855697-b586d89ba3ee?auto=format&fit=crop&w=900&q=85',
        images: [
            'https://images.unsplash.com/photo-1500530855697-b586d89ba3ee?auto=format&fit=crop&w=900&q=85',
            'https://images.unsplash.com/photo-1473448912268-2022ce9509d8?auto=format&fit=crop&w=900&q=85',
            'https://images.unsplash.com/photo-1518837695005-2083093ee35b?auto=format&fit=crop&w=900&q=85'
        ],
        hotel: {
            name: 'Ganga View Adventure Camp',
            location: 'Shivpuri, Rishikesh, Uttarakhand',
            room: 'Deluxe Riverside Cottage',
            facilities: ['River View', 'Campfire', 'Restaurant', 'Parking']
        },
        description: 'Enjoy an adventurous holiday with river rafting, riverside camping, mountain views and the spiritual atmosphere of Rishikesh.',
        includes: [
            '2 nights accommodation',
            'Daily breakfast and dinner',
            'One guided river rafting session (subject to conditions)',
            'Campfire experience',
            'Local sightseeing'
        ],
        itinerary: [
            'Day 1: Delhi to Rishikesh, check-in and evening Ganga Aarti',
            'Day 2: River rafting, adventure activities and campfire',
            'Day 3: Breakfast, visit local attractions and return to Delhi'
        ]
    },
    {
        id: 'andaman',
        name: 'Andaman Island Paradise',
        destination: 'Andaman',
        from: 'Delhi',
        days: 5,
        nights: 4,
        price: 22000,
        tag: 'Island',
        image: 'https://images.unsplash.com/photo-1510414842594-a61c69b5ae57?auto=format&fit=crop&w=900&q=85',
        images: [
            'https://images.unsplash.com/photo-1510414842594-a61c69b5ae57?auto=format&fit=crop&w=900&q=85',
            'https://images.unsplash.com/photo-1507525428034-b723cf961d3e?auto=format&fit=crop&w=900&q=85',
            'https://images.unsplash.com/photo-1544551763-46a013bb70d5?auto=format&fit=crop&w=900&q=85'
        ],
        hotel: {
            name: 'Island Beach Resort',
            location: 'Havelock Island, Andaman and Nicobar Islands',
            room: 'Sea View Cottage',
            facilities: ['Beach Access', 'Restaurant', 'Air Conditioning', 'Wi-Fi']
        },
        description: 'Discover the crystal-clear waters, beautiful beaches and tropical beauty of the Andaman Islands with a relaxing island holiday.',
        includes: [
            '4 nights hotel accommodation',
            'Daily breakfast',
            'Ferry transfer between selected islands',
            'Island sightseeing',
            'Airport pickup and drop'
        ],
        itinerary: [
            'Day 1: Arrival at Port Blair and hotel check-in',
            'Day 2: Ferry to Havelock Island and Radhanagar Beach',
            'Day 3: Water activities and island exploration',
            'Day 4: Visit selected beaches and local sightseeing',
            'Day 5: Checkout and departure'
        ]
    }

];

const $ = (selector, root = document) => root.querySelector(selector);
const $$ = (selector, root = document) => [...root.querySelectorAll(selector)];

const read = (key, fallback = null) => {
    try {
        return JSON.parse(localStorage.getItem(key)) ?? fallback;
    } catch {
        return fallback;
    }
};


// SAVE DATA TO LOCAL STORAGE
function save(key, value) {
    localStorage.setItem(key, JSON.stringify(value));
}

// WISHLIST FUNCTIONS
function getWishlistKey() {
    const user = currentUser();

    if (!user || !user.email) return null;

    return "tm_wishlist_" + user.email.toLowerCase();
}

function getWishlist() {
    const key = getWishlistKey();

    if (!key) return [];

    return read(key, []);
}

function isWishlisted(packageId) {
    return getWishlist().some(
        id => String(id) === String(packageId)
    );
}

function toggleWishlist(packageId) {
    const key = getWishlistKey();

    if (!key) {
        alert("Please login to add packages to your wishlist.");
        location.href = "Login.html";
        return;
    }

    let wishlist = getWishlist();

    if (wishlist.some(id => String(id) === String(packageId))) {
        wishlist = wishlist.filter(
            id => String(id) !== String(packageId)
        );
        alert("Package removed from wishlist.");
    } else {
        wishlist.push(packageId);
        alert("Package added to wishlist successfully!");
    }

    save(key, wishlist);

    renderPackages();
    initDestinations();
}

// PACKAGE MANAGEMENT - ADMIN INTEGRATION
const savedPackages = read('tm_packages', null);

if (Array.isArray(savedPackages) && savedPackages.length > 0) {
    PACKAGES = savedPackages;
}

window.TRAVELMATE_PACKAGES = PACKAGES;

function money(amount) {
    return new Intl.NumberFormat('en-IN', {
        style: 'currency',
        currency: 'INR',
        maximumFractionDigits: 0
    }).format(amount);
}

function esc(value = '') {
    return String(value).replace(/[&<>"']/g, character => ({
        '&': '&amp;',
        '<': '&lt;',
        '>': '&gt;',
        '"': '&quot;',
        "'": '&#39;'
    })[character]);
}

function currentUser() {
    return read('tm_current_user');
}

function nav() {
    const user = currentUser();
    const navigation = $('.nav-links');

    if (!navigation) return;

    navigation.innerHTML = `
        <a href="index.html">Home</a>
<a href="packages.html">Packages</a>
<a href="destinations.html">Destinations</a>

${user ? '<a href="reviews.html">⭐ Reviews</a>' : ''}
${user ? '<a href="wishlist.html">❤️ Wishlist</a>' : ''}
        ${
            user
                ? '<a href="profile.html">My Profile</a><a href="bookings.html">My Bookings</a>'
                : '<a href="Login.html">Login</a>'
        }
        ${
            user
                ? `<span class="nav-user">Hi, ${esc(user.name.split(' ')[0])}</span>
                   <a href="#" id="logoutLink">Logout</a>`
                : ''
        }
    `;

    $('#logoutLink')?.addEventListener('click', event => {
        event.preventDefault();
        localStorage.removeItem('tm_current_user');
        location.href = 'index.html';
    });
}

function card(pkg, withDestination = false) {
    return `
        <article class="card">
            <img src="${pkg.image}" alt="${esc(pkg.destination)}" loading="lazy">
            <div class="card-body">
                <span class="badge">${esc(pkg.tag)}</span>
                <h3>${esc(withDestination ? pkg.destination : pkg.name)}</h3>
                <p>${esc(pkg.description)}</p>
                <div class="meta">
                    <span>📍 ${esc(pkg.from)} → ${esc(pkg.destination)}</span>
                    <span>🗓 ${pkg.days} days / ${pkg.nights} nights</span>
                </div>
                <div class="price">${money(pkg.price)} <small>/ person</small></div>
                <div class="card-actions">
    <a class="btn" href="package-details.html?id=${encodeURIComponent(pkg.id)}">
        View Details
    </a>

    <a class="btn secondary" href="booking.html?id=${encodeURIComponent(pkg.id)}">
        Book Now
    </a>

    <button
        type="button"
        class="wishlist-btn"
        data-wishlist-id="${esc(pkg.id)}"
        style="background:#fff0f0;color:#e63946;border:1px solid #e63946;padding:10px 14px;border-radius:8px;cursor:pointer;">
        ${isWishlisted(pkg.id) ? '❤️ Saved' : '♡ Add to Wishlist'}
    </button>
</div>
            </div>
        </article>
    `;
}

function renderPackages() {
    const grid = $('#packageGrid');
    if (!grid) return;

    const query = ($('#searchPackages')?.value || '').toLowerCase().trim();
    const tag = $('#filterTag')?.value || 'all';
    const sort = $('#sortPrice')?.value || 'recommended';

    // Show only active packages to users
    const list = PACKAGES.filter(pkg =>
        pkg.active !== false &&
        `${pkg.name} ${pkg.destination} ${pkg.from} ${pkg.tag}`
            .toLowerCase().includes(query) &&
        (tag === 'all' || pkg.tag === tag)
    );

    if (sort === 'low') {
        list.sort((a, b) => a.price - b.price);
    }

    if (sort === 'high') {
        list.sort((a, b) => b.price - a.price);
    }

    grid.innerHTML = list.length
        ? list.map(pkg => card(pkg)).join('')
        : '<div class="panel empty" style="grid-column:1/-1">No packages match your search.</div>';
}


function initPackages() {
    const grid = $('#packageGrid');
    if (!grid) return;

    renderPackages();

    ['#searchPackages', '#filterTag', '#sortPrice'].forEach(selector => {
        $(selector)?.addEventListener('input', renderPackages);
    });

    grid.addEventListener('click', event => {
        const button = event.target.closest('.wishlist-btn');

        if (!button) return;

        toggleWishlist(button.dataset.wishlistId);
    });
}

function initDestinations() {
    const grid = $('#destinationGrid');
    if (!grid) return;

    const destinations = [
        ...new Map(
            PACKAGES
                .filter(pkg => pkg.active !== false)
                .map(pkg => [pkg.destination, pkg])
        ).values()
    ];

    grid.innerHTML = destinations.map(pkg => card(pkg, true)).join('');

    grid.addEventListener('click', event => {
        const button = event.target.closest('.wishlist-btn');

        if (!button) return;

        toggleWishlist(button.dataset.wishlistId);
    });
}




function initDetails() {
    const element = $('#detailsContent');
    if (!element) return;

    const id = new URLSearchParams(location.search).get('id');
    const pkg =
    PACKAGES.find(item => item.id === id && item.active !== false) ||
    PACKAGES.find(item => item.active !== false);

if (!pkg) {
    element.innerHTML = `
        <div class="panel empty">
            <h2>No active packages available</h2>
            <a class="btn" href="packages.html">Browse Packages</a>
        </div>
    `;
    return;
}
    element.innerHTML = `
        <div class="layout">
            <article class="panel">
                <img src="${pkg.image}" alt="${esc(pkg.destination)}"
                    style="width:100%;max-height:360px;object-fit:cover;border-radius:10px;margin-bottom:18px">
                <span class="badge">${esc(pkg.tag)} getaway</span>
                <h1 style="margin:10px 0">${esc(pkg.name)}</h1>
                <p class="muted">${esc(pkg.description)}</p>
                <div class="meta">
                    <span>📍 ${esc(pkg.from)} → ${esc(pkg.destination)}</span>
                    <span>🗓 ${pkg.days} days / ${pkg.nights} nights</span>
                </div>
                <h2 style="margin:20px 0 8px">What's included</h2>
                <ul style="padding-left:22px">
                    ${pkg.includes.map(item => `<li>${esc(item)}</li>`).join('')}
                </ul>
                <h2 style="margin:22px 0 8px">Suggested itinerary</h2>
                <ol style="padding-left:22px">
                    ${pkg.itinerary.map(item => `<li style="margin-bottom:8px">${esc(item)}</li>`).join('')}
                </ol>
                <p class="small" style="margin-top:14px">
                    Itinerary is indicative. Actual timings, inclusions and availability must be confirmed before payment.
                </p>
            </article>

            <aside class="panel">
                <h2>Trip summary</h2>
                <div class="price">${money(pkg.price)} <small>/ person</small></div>
                <div class="summary-row"><span>Duration</span><b>${pkg.days} days</b></div>
                <div class="summary-row"><span>Accommodation</span><b>${pkg.nights} nights</b></div>
                <div class="summary-row"><span>Destination</span><b>${esc(pkg.destination)}</b></div>
                <a class="btn" style="width:100%;margin-top:20px"
                    href="booking.html?id=${encodeURIComponent(pkg.id)}">Continue to Booking</a>
                <p class="small" style="margin-top:12px">
                    Prices shown are sample project data, not live supplier quotes.
                </p>
            </aside>
        </div>
    `;
}

function showMsg(element, message, type = 'error') {
    if (!element) return;

    element.className = 'notice ' + type;
    element.textContent = message;
    element.classList.remove('hide');
}

function validName(name) {
    return /^[A-Za-z]+(?:[ '-][A-Za-z]+)*$/.test(name.trim());
}

function validPassword(password) {
    return password.length >= 8 &&
        /[A-Z]/.test(password) &&
        /[a-z]/.test(password) &&
        /\d/.test(password) &&
        /[^A-Za-z0-9]/.test(password);
}

function togglePasswords() {
    $$('.pw-toggle').forEach(button => {
        button.addEventListener('click', () => {
            const input = document.getElementById(button.dataset.target);

            if (input) {
                input.type = input.type === 'password' ? 'text' : 'password';
                button.textContent = input.type === 'password' ? 'Show' : 'Hide';
            }
        });
    });
}

async function hashPassword(password) {
    const bytes = new TextEncoder().encode(password);
    const digest = await crypto.subtle.digest('SHA-256', bytes);

    return [...new Uint8Array(digest)]
        .map(byte => byte.toString(16).padStart(2, '0'))
        .join('');
}

function initRegister() {
    const form = $('#registerForm');
    if (!form) return;

    form.addEventListener('submit', async event => {
        event.preventDefault();

        const message = $('#formMessage');
        message?.classList.add('hide');

        const name = $('#fullname').value.trim();
        const email = $('#email').value.trim().toLowerCase();
        const password = $('#password').value;
        const confirmPassword = $('#confirm-password').value;

        if (!validName(name)) {
            return showMsg(message, 'Enter a valid name using letters, spaces, hyphens or apostrophes only.');
        }

        if (!/^[A-Za-z0-9._%+-]+@gmail\.com$/i.test(email)) {
            return showMsg(message, 'Please enter a valid @gmail.com address.');
        }

        if (!validPassword(password)) {
            return showMsg(message, 'Password must be at least 8 characters and include uppercase, lowercase, a number and a special character.');
        }

        if (password !== confirmPassword) {
            return showMsg(message, 'Password and Confirm Password do not match.');
        }

        const users = read('tm_users', []);

        if (users.some(user => user.email === email)) {
            return showMsg(message, 'An account with this email already exists. Please log in.');
        }

        try {
            const passwordHash = await hashPassword(password);

            users.push({
                name,
                email,
                passwordHash,
                createdAt: new Date().toISOString()
            });

            save('tm_users', users);
            save('tm_current_user', { name, email });
            location.href = 'index.html';        
        } catch {
            showMsg(message, 'Your browser could not run secure password hashing. Please use an updated browser on localhost.');
        }
    });
}

function initLogin() {
    const form = $('#loginForm');
    if (!form) return;

    form.addEventListener('submit', async event => {
        event.preventDefault();

        const message = $('#formMessage');
        message?.classList.add('hide');

        const email = $('#email').value.trim().toLowerCase();
        const password = $('#password').value;

        const user = read('tm_users', [])
            .find(item => item.email === email);

        if (!user) {
            return showMsg(
                message,
                'No account found for this email. Please sign up first.'
            );
        }

        try {
            if (await hashPassword(password) !== user.passwordHash) {
                return showMsg(
                    message,
                    'Incorrect email or password.'
                );
            }


            save('tm_current_user', {
                name: user.name,
                email: user.email
            });

            location.href = 'index.html';

        } catch {
            showMsg(
                message,
                'Login could not be completed in this browser.'
            );
        }
    });
}

function initBooking() {
    const form = $('#bookingForm');
    if (!form) return;

    const id = new URLSearchParams(location.search).get('id');
const pkg =
    PACKAGES.find(item => item.id === id && item.active !== false) ||
    PACKAGES.find(item => item.active !== false);

if (!pkg) {
    const message = $('#formMessage');
    showMsg(message, 'No active packages are currently available.');
    return;
}
    $('#bookingPackage').innerHTML = `
        <img src="${pkg.image}" alt="${esc(pkg.destination)}"
            style="width:100%;height:160px;object-fit:cover;border-radius:8px">
        <h2 style="margin-top:12px">${esc(pkg.name)}</h2>
        <p class="muted">${esc(pkg.from)} → ${esc(pkg.destination)} · ${pkg.days} days / ${pkg.nights} nights</p>
        <div class="summary-row"><span>Price per person</span><b>${money(pkg.price)}</b></div>
        <div class="summary-row"><span>Travellers</span><b id="travellerLabel">1</b></div>
        <div class="summary-row total"><span>Estimated total</span><span id="totalPrice">${money(pkg.price)}</span></div>
        <p class="small">Demo estimate only. Transport, taxes and optional activities may change the final price.</p>
    `;

    const count = $('#travellers');

    const updatePrice = () => {
        const number = Math.max(1, Math.min(10, Number(count.value) || 1));
        $('#travellerLabel').textContent = number;
        $('#totalPrice').textContent = money(number * pkg.price);
    };

    count.addEventListener('input', updatePrice);

    const user = currentUser();

    if (user) {
        $('#bookerName').value = user.name;
        $('#bookerEmail').value = user.email;
    }

    const date = $('#travelDate');
    const now = new Date();

    date.min = new Date(now.getTime() - now.getTimezoneOffset() * 60000)
        .toISOString().slice(0, 10);

    form.addEventListener('submit', event => {
        event.preventDefault();

        const message = $('#formMessage');
        message?.classList.add('hide');

        if (!currentUser()) {
            return showMsg(message, 'Please log in or create an account before booking.');
        }

        if (!date.value || date.value < date.min) {
            return showMsg(message, 'Choose a valid future travel date.');
        }

        const travellerCount = Math.max(1, Math.min(10, Number(count.value) || 1));

        const booking = {
            id: 'TM' + Date.now().toString().slice(-8),
            packageId: pkg.id,
            packageName: pkg.name,
            destination: pkg.destination,
            from: pkg.from,
            date: date.value,
            travellers: travellerCount,
            total: pkg.price * travellerCount,
            status: 'Request received',
            createdAt: new Date().toISOString(),
            email: currentUser().email,
            name: currentUser().name
        };

        const allBookings = read('tm_bookings', []);
        allBookings.unshift(booking);
        save('tm_bookings', allBookings);

        location.href = 'booking-confirmation.html?id=' + encodeURIComponent(booking.id);
    });
}

function initConfirmation() {
    const element = $('#confirmationContent');
    if (!element) return;

    const id = new URLSearchParams(location.search).get('id');
    const booking = read('tm_bookings', []).find(item => item.id === id);

    if (!booking) {
        element.innerHTML = `
            <div class="panel empty">
                <h2>Booking not found</h2>
                <a class="btn" href="packages.html">Browse packages</a>
            </div>
        `;
        return;
    }

    element.innerHTML = `
        <div class="panel" style="max-width:680px;margin:auto;text-align:center;padding:36px">
            <div style="font-size:48px">✓</div>
            <span class="badge">${esc(booking.status)}</span>
            <h1 style="margin:12px 0">Booking request saved!</h1>
            <p class="muted">This is a local demo confirmation, not a supplier-confirmed reservation or payment receipt.</p>

            <div style="text-align:left;margin-top:22px">
                <div class="summary-row"><span>Booking reference</span><b>${esc(booking.id)}</b></div>
                <div class="summary-row"><span>Package</span><b>${esc(booking.packageName)}</b></div>
                <div class="summary-row"><span>Route</span><b>${esc(booking.from)} → ${esc(booking.destination)}</b></div>
                <div class="summary-row"><span>Travel date</span><b>${esc(booking.date)}</b></div>
                <div class="summary-row"><span>Travellers</span><b>${booking.travellers}</b></div>
                <div class="summary-row total"><span>Estimated total</span><b>${money(booking.total)}</b></div>
            </div>

            <div class="hero-cta" style="margin-top:22px">
                <a class="btn" href="bookings.html">View My Bookings</a>
                <a class="btn secondary" href="packages.html">Explore More</a>
            </div>
        </div>
    `;
}

/* UPDATED: My Bookings with cancellation functionality */
function initBookings() {
    const element = $('#bookingsList');   
    if (!element) return;

    const user = currentUser();

    if (!user) {
        element.innerHTML = `
            <div class="panel empty">
                <p>Please log in to view your bookings.</p>
                <a class="btn" href="Login.html">Login</a>
            </div>
        `;
        return;
    }

    function renderBookings() {
        const bookings = read('tm_bookings', [])
            .filter(booking => booking.email === user.email);

        if (!bookings.length) {
            element.innerHTML = `
                <div class="panel empty">
                    <h2>No bookings yet</h2>
                    <p>Once you book a package, it will appear here.</p>
                    <a class="btn" href="packages.html">Explore Packages</a>
                </div>
            `;
            return;
        }

        element.innerHTML = `
            <div class="panel table-wrap">
                <table>
                    <thead>
                        <tr>
                            <th>Reference</th>
                            <th>Package</th>
                            <th>Travel Date</th>
                            <th>Travellers</th>
                            <th>Total</th>
                            <th>Status</th>
                            <th>Action</th>
                        </tr>
                    </thead>
                    <tbody>
                        ${bookings.map(booking => `
                            <tr>
                                <td>${esc(booking.id)}</td>
                                <td>${esc(booking.packageName)}</td>
                                <td>${esc(booking.date)}</td>
                                <td>${booking.travellers}</td>
                                <td>${money(booking.total)}</td>
                                <td>
                                    <span class="badge">${esc(booking.status)}</span>
                                </td>
                                <td>
                                    ${
                                        booking.status !== 'Cancelled'
                                            ? `<button type="button"
                                                class="cancel-booking-btn"
                                                data-booking-id="${esc(booking.id)}">
                                                Cancel Booking
                                               </button>`
                                            : '<span class="cancelled-label">Cancelled</span>'
                                    }
                                </td>
                            </tr>
                        `).join('')}
                    </tbody>
                </table>
            </div>
        `;
    }

    /* One click handler handles all cancellation buttons */
    element.addEventListener('click', event => {
        const button = event.target.closest('.cancel-booking-btn');
        if (!button) return;

        const bookingId = button.dataset.bookingId;

        const confirmed = window.confirm(
            `Are you sure you want to cancel booking ${bookingId}?`
        );

        if (!confirmed) return;

        const allBookings = read('tm_bookings', []);

        const booking = allBookings.find(item =>
            item.id === bookingId && item.email === user.email
        );

        if (!booking) {
            window.alert('Booking not found.');
            return;
        }

        if (booking.status === 'Cancelled') {
            renderBookings();
            return;
        }

        booking.status = 'Cancelled';
        booking.cancelledAt = new Date().toISOString();

        try {
            save('tm_bookings', allBookings);
            renderBookings();
            window.alert('Booking cancelled successfully.');
        } catch (error) {
            window.alert('Could not save the cancellation. Please try again.');
        }
    });

    renderBookings();
}

function initProfile() {
    const form = $('#profileForm');
    if (!form) return;

    const user = currentUser();

    if (!user) {
        $('#profileContent').innerHTML = `
            <div class="panel empty">
                <h2>Please log in</h2>
                <a class="btn" href="Login.html">Login</a>
            </div>
        `;
        return;
    }

    $('#profileName').textContent = user.name;
    $('#profileEmail').textContent = user.email;
    $('#profileInitial').textContent = user.name.charAt(0).toUpperCase();
    $('#fullname').value = user.name;
    $('#email').value = user.email;

    form.addEventListener('submit', event => {
        event.preventDefault();

        const name = $('#fullname').value.trim();
        const email = $('#email').value.trim().toLowerCase();
        const message = $('#profileMessage');

        if (!validName(name)) {
            return showMsg(message, 'Enter a valid name using letters only, with spaces, hyphens or apostrophes.');
        }

        if (!/^[A-Za-z0-9._%+-]+@gmail\.com$/i.test(email)) {
            return showMsg(message, 'Please enter a valid @gmail.com address.');
        }

        const users = read('tm_users', []);

        if (users.some(item => item.email === email && item.email !== user.email)) {
            return showMsg(message, 'This email is already linked to another demo account.');
        }

        const oldEmail = user.email;
        const updatedUser = { ...user, name, email };

        save('tm_current_user', updatedUser);

        save('tm_users', users.map(item =>
            item.email === oldEmail ? { ...item, name, email } : item
        ));

        save('tm_bookings', read('tm_bookings', []).map(booking =>
            booking.email === oldEmail
                ? { ...booking, email, name }
                : booking
        ));

        $('#profileName').textContent = name;
        $('#profileEmail').textContent = email;
        $('#profileInitial').textContent = name.charAt(0).toUpperCase();

        showMsg(message, 'Profile updated successfully.', 'success');
        nav();
    });
}

document.addEventListener('DOMContentLoaded', () => {
    nav();
    togglePasswords();
    initPackages();
    initDestinations();
    initDetails();
    initRegister();
    initLogin();
    initBooking();
    initConfirmation();
    initBookings();
    initProfile();

    const welcome = new URLSearchParams(location.search).get('welcome');

    if (welcome && $('#welcomeMessage')) {
        showMsg($('#welcomeMessage'), 'Welcome to TravelMate! Your demo account is ready.', 'success');
    }
});
