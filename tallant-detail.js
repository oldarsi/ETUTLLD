// tallant-detail.js - Detail data and rendering (All English)

// ❗ ALL DETAILED STUDENT DATA IS STORED HERE ❗
const tallantData = { 
    // 1. Begendikova Mahriban
    'begendikova_m': {
        name: 'Begendikova Mahriban',
        faculty: 'CyberPhysical Systems, 125, LLD',
        photo: 'images/talant_begendikova_m_profile.jpg',
        ability:'Mathematics and Physics',
        achievements: [
            'She can solve complex problems in physics and mathematics'
        ],
        successes: [
            { icon: 'fas fa-trophy', text: '2025: 1st Place from Physics at the ETUT Olimpiad' },
            { icon: 'fas fa-star', text: '2025: 2nd place from Physics at the TAU Olimpiad' }
        ],
        images: [
            { src: 'images/aygul_ach1.jpg', alt: 'ETUT Olimpiad' },
            { src: 'images/aygul_ach2.jpg', alt: 'TAU Olimpiad' }
        ],
        imageNote: 'Moments from Begendikova Mahriban’s various competitions and events.'
    },

    // 2. Musaev Arslan
    'musaev_a': {
        name: 'Musaev Arslan',
        faculty: 'CyberPhysics Systems, 125, LLD',
        photo: 'images/talant_begendikova_m_profile.jpg',
        ability: 'Physics, Mathematics, Programming(IT)',
        achievements: [
            'Financial Analysis: Managed comprehensive financial reporting and investment projects.',
            'Public Speaking: Delivered presentations at high-level conferences and forums.'
        ],
        successes: [
            { icon: 'fas fa-chart-line', text: '2024: Best Project nomination at the National Economic Forum.' },
            { icon: 'fas fa-award', text: '2023: **2nd Place** in the Inter-University Stock Market Challenge.' },
            { icon: 'fas fa-users', text: '2022: **3rd Place** in the Regional Debate Tournament.' }
        ],
        images: [
            { src: 'images/mergen_conf1.jpg', alt: 'Conference presentation' },
            { src: 'images/mergen_awd2.jpg', alt: 'Award ceremony' },
            { src: 'images/mergen_team3.jpg', alt: 'Mergen and his team' }
        ],
        imageNote: 'Highlights from Mergen Aganyyazow’s presentations and awards.'
    },
    
    // 2. Muhammetberdiyeva Mahym
    'muhammetberdieva_m': {
        name: 'Muhammetberdiyeva Mahym',
        faculty: 'CyberPhysical Systems, 125, LLD',
        photo: 'images/talant_muhammetberdiyeva_m_profile.jpg',
        ability:'Design and Physics',
        achievements: [
            'She can solve complex problems in physics and make designs'
        ],
        successes: [
            { icon: 'fas fa-trophy', text: '2025: 3rd Place from Physics at the Golden geniuses of the golden age, six subjects competition district stage Olimpiad ' },
            { icon: 'fas fa-star', text: '2025: 3rd place from Physics at the Golden geniuses of the golden age, six subjects competition city stage Olimpiad' }
        ],
        images: [
            { src: 'images/', alt: '' },
            { src: 'images/', alt: '' }
        ],
        imageNote: 'Moments from Muhammetberdiyeva Mahym’s various competitions and events.'
    },
    
    // 4. Jemal Annakulyyeva
    'jemal': { 
        name: 'Jemal Annakulyyeva',
        faculty: 'Architecture and Design Faculty, 5th Year',
        photo: 'images/tallant_jemal_profile.jpg',
        focus: 'Interior Design and 3D Modeling',
        achievements: [
            'Creative Design: Developed sustainable and modern architectural solutions.',
            'Software Proficiency: Advanced knowledge of AutoCAD, Revit, and SketchUp.'
        ],
        successes: [
            { icon: 'fas fa-drafting-compass', text: '2024: Gold Medal in the National Architecture Student Competition.' },
            { icon: 'fas fa-lightbulb', text: '2023: "Most Innovative Project" Award from the Ministry of Construction.' },
            { icon: 'fas fa-star', text: '2025: Scholarship for an internship in Milan, Italy.' }
        ],
        images: [
            { src: 'images/jemal_award_2025.jpg', alt: 'Receiving the Gold Medal award' },
            { src: 'images/jemal_sapak.jpg', alt: 'Presenting her design concept' },
            { src: 'images/jemal_model.jpg', alt: '3D model rendering of her project' } 
        ],
        imageNote: 'Jemal Annakulyyeva’s work and achievements in the field of design.'
    }
    
};

function loadTallantDetail() { 
    // Get the 'id' parameter from the URL
    const urlParams = new URLSearchParams(window.location.search);
    const tallantId = urlParams.get('id');

    const tallant = tallantData[tallantId]; 
    const detailContent = document.getElementById('detailContent');
    const detailTitle = document.getElementById('tallantDetailTitle'); 
    const pageTitle = document.getElementById('detailTitle');

    if (!tallant) {
        detailTitle.textContent = 'Tallant Not Found';
        pageTitle.textContent = 'Tallant Not Found';
        detailContent.innerHTML = `<p style="color:red; text-align:center;">The requested student ID (${tallantId}) was not found.</p>`;
        return;
    }

    // Populate the headers
    detailTitle.textContent = `Tallant Profile: ${tallant.name}`;
    pageTitle.textContent = `Detail: ${tallant.name}`;

    // Generate HTML for Successes
    let successListHTML = tallant.successes.map(s => 
        `<li><i class="${s.icon}"></i> ${s.text}</li>`
    ).join('');

    // Generate HTML for Achievements
    let achievementListHTML = tallant.achievements.map(a => 
        `<li>${a}</li>`
    ).join('');

    // Generate HTML for the Image Gallery
    let imageGalleryHTML = tallant.images.map(img =>
        `<img src="${img.src}" alt="${img.alt}" loading="lazy">`
    ).join('');

    // Construct the final HTML structure
    detailContent.innerHTML = `
        <div class="tallant-card-detail">
            <div class="profile-header-detail">
                <img src="${tallant.photo}" alt="${tallant.name}" class="profile-photo-large">
                <div class="info-detail">
                    <h3 class="tallant-name">${tallant.name}</h3>
                    <p class="faculty">${tallant.faculty}</p>
                    <p class="focus-ugur">Main Focus: **${tallant.focus}**</p>
                </div>
            </div>
            
            <div class="achievements-detail">
                <h4>Skills and Abilities:</h4>
                <ul>${achievementListHTML}</ul>
                
                <h4>Major Achievements:</h4>
                <ul class="success-list-detail">${successListHTML}</ul>
            </div>

            <div class="tallant-images-detail">
                <h5>Event Photos:</h5>
                <div class="image-gallery-detail">${imageGalleryHTML}</div>
                <p class="image-note">${tallant.imageNote}</p>
            </div>
        </div>
    `;
}

// Call the function when the page loads
document.addEventListener('DOMContentLoaded', loadTallantDetail);