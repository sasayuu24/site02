// ============================
// ハンバーガーメニュー
// ============================
const hamburger = document.querySelector('.hamburger');
const nav = document.querySelector('.nav');

hamburger.addEventListener('click', () => {
    nav.classList.toggle('active'); // ナビ表示/非表示
    // ハンバーガー自体は消さない
});

// abou.html Top

document.addEventListener('DOMContentLoaded', () => {
  const slidesContainer = document.querySelector('.top-slides');
  const slides = document.querySelectorAll('.top-slides img');
  const dots = document.querySelectorAll('.top-dots .dot');
  if (!slidesContainer || slides.length === 0) return;

  let currentIndex = 0;
  const totalSlides = slides.length;

  function showSlide(index, animate = true) {
    slidesContainer.style.transition = animate ? 'transform 0.6s ease' : 'none';
    slidesContainer.style.transform = `translateX(-${index * 100}%)`;
    dots.forEach(dot => dot.classList.remove('active'));
    dots[index % totalSlides].classList.add('active');
  }

  function nextSlide() {
    currentIndex = (currentIndex + 1) % totalSlides;
    showSlide(currentIndex);
  }

  // 自動スライド
  let autoSlide = setInterval(nextSlide, 3000);

  // ドットクリック対応
  dots.forEach((dot, index) => {
    dot.addEventListener('click', () => {
      currentIndex = index;
      showSlide(currentIndex);
      clearInterval(autoSlide);
      autoSlide = setInterval(nextSlide, 3000);
    });
  });

  // 無限ループ（最後→最初へのスムーズな戻り）
  slidesContainer.addEventListener('transitionend', () => {
    if (currentIndex >= totalSlides) {
      currentIndex = 0;
      showSlide(currentIndex, false);
    }
  });
});