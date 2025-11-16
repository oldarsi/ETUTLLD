// news.js - Täzelikleriň Maglumat Bazasy we Funksiýalary

const NEWS_DATA = [
    // ✅ 1. TEST TÄZELIK (Nusga we iň täze) ✅
    {
        id: 4, 
        date: '2025-11-16', 
        title: 'TEST NEWS: University Delegation Visits Silicon Valley',
        image: 'news_test_visit.jpg', 
        summary: 'A high-level university delegation completed a successful trip to Silicon Valley to establish partnerships in educational technology and innovation.',
        full_text: `
            <p><strong>San Francisco, CA –</strong> A delegation led by the Rector of ETUTLLD concluded a productive week-long visit to major tech companies and universities in Silicon Valley. The main objective of the visit was to explore cutting-edge technologies and sign Memoranda of Understanding (MOUs) for student internships and faculty exchange programs.</p>
            <p>The partnerships are expected to significantly boost the university's capacity for technological education starting next academic year.</p>
        `,
        gallery: ['news_test_gal_1.jpg', 'news_test_gal_2.jpg'] 
    },
    // 2. Beýleki Täzelik
    {
        id: 1, 
        date: '2025-11-10', 
        title: 'New AI Research Lab Opened on Campus',
        image: 'news_img_1.jpg', 
        summary: 'The President inaugurated the state-of-the-art Artificial Intelligence Research Lab, focusing on machine learning and robotics.',
        full_text: `<p>Today marks a monumental step for our university with the grand opening of the new AI Research Lab... (Gysgaldylan text)</p>`,
        gallery: ['news_gal_1a.jpg', 'news_gal_1b.jpg', 'news_gal_1c.jpg']
    },
    // ✅ TÄZE TÄZELIKLERI ŞU ÝERE GOŞMALY ✅
];

// Täzelikleri senesine görä tertipleýär (iň soňky täzelik ýokarda durar)
const sortedNews = [...NEWS_DATA].sort((a, b) => {
    return new Date(b.date) - new Date(a.date);
});

// Täzelikleriň Sanaw Sahypasyny Doldurmak (news.html)
function renderNewsList() {
    const container = document.getElementById('newsListContainer');
    if (!container) return;

    if (sortedNews.length === 0) {
        container.innerHTML = `<p class="news-summary" style="text-align:center;">No news available at the moment.</p>`;
        return;
    }

    const newsHTML = sortedNews.map(news => `
        <a href="news-detail.html?id=${news.id}" class="news-card">
            <div class="news-image">
                <img src="images/${news.image}" alt="${news.title}">
            </div>
            <div class="news-content">
                <div class="news-meta">
                    <span><i class="fas fa-calendar-alt"></i> ${news.date}</span>
                </div>
                <h3>${news.title}</h3>
                <p class="news-summary">${news.summary}</p>
                <span class="read-more-btn">
                    <i class="fas fa-arrow-right"></i> More
                </span>
            </div>
        </a>
    `).join('');

    container.innerHTML = newsHTML;
}

// Täzelikleriň Detal Sahypasyny Doldurmak (news-detail.html)
function renderNewsDetail() {
    const urlParams = new URLSearchParams(window.location.search);
    const newsId = parseInt(urlParams.get('id'));
    
    // ID boýunça obýekti tapýar
    const newsItem = NEWS_DATA.find(item => item.id === newsId); 
    const container = document.getElementById('newsDetailContent');
    const pageTitle = document.getElementById('detailPageTitle');

    if (!newsItem) {
        if (container) container.innerHTML = `<h2 class="detail-title" style="color:red;">Error 404: News Not Found</h2>`;
        if (pageTitle) pageTitle.textContent = 'Not Found';
        return;
    }

    if (pageTitle) pageTitle.textContent = newsItem.title;

    // Galereýa HTML-i düzmek
    const galleryHTML = newsItem.gallery && newsItem.gallery.length > 0 ? `
        <div class="detail-gallery">
            <h4>Additional Photos</h4>
            <div class="gallery-grid">
                ${newsItem.gallery.map(img => `<img src="images/${img}" alt="${newsItem.title} - Photo">`).join('')}
            </div>
        </div>
    ` : '';


    container.innerHTML = `
        <h2 class="detail-title">${newsItem.title}</h2>
        <p class="detail-meta">Published: <i class="fas fa-calendar-alt"></i> ${newsItem.date}</p>
        
        <img src="images/${newsItem.image}" alt="${newsItem.title}" class="detail-main-image">

        <div class="detail-text">
            ${newsItem.full_text}
        </div>
        
        ${galleryHTML}
    `;
}