// Простая анимация при фокусе на поиске
document.querySelector('.search-input').addEventListener('focus', function() {
    this.parentElement.style.boxShadow = '0 0 20px rgba(96, 165, 250, 0.6)';
});

document.querySelector('.search-input').addEventListener('blur', function() {
    this.parentElement.style.boxShadow = '0 10px 30px rgba(0,0,0,0.3)';
});