// ============================
// ハンバーガーメニュー
// ============================
const hamburger = document.querySelector('.hamburger');
const nav = document.querySelector('.nav');

hamburger.addEventListener('click', () => {
    nav.classList.toggle('active'); // ナビ表示/非表示
    // ハンバーガー自体は消さない
});

// ============================
// NEWSカルーセル（右方向無限ループ）
// ============================
const carousel = document.querySelector('.ncc'); // ←ここ修正済み！
const dots = document.querySelectorAll('.news_pagination .dot');

// 元のカルーセル要素をコピーして両端に追加
const slides = Array.from(carousel.children);
slides.forEach(slide => {
    const clone = slide.cloneNode(true);
    carousel.appendChild(clone);
});
slides.reverse().forEach(slide => {
    const clone = slide.cloneNode(true);
    carousel.insertBefore(clone, carousel.firstChild);
});

// 現在のスライドインデックス
let index = slides.length; // 真ん中からスタート

// 初期位置をセット
const slideWidth = carousel.children[0].offsetWidth + 16; // gap込み
carousel.style.transform = `translateX(-${slideWidth * index}px)`;

// スライドを動かす関数
function moveToSlide(i, animate = true) {
    carousel.style.transition = animate ? 'transform 0.5s ease' : 'none';
    carousel.style.transform = `translateX(-${slideWidth * i}px)`;
}

// 丸ボタンクリック
dots.forEach((dot, dotIndex) => {
    dot.addEventListener('click', () => {
        index = slides.length + dotIndex; // 真ん中の本物スライドに対応
        moveToSlide(index);
        updateDots(dotIndex);
    });
});

// ドットのアクティブ切り替え
function updateDots(activeIndex) {
    dots.forEach(dot => dot.classList.remove('active'));
    dots[activeIndex].classList.add('active');
}

// 自動スライド
setInterval(() => {
    index++;
    moveToSlide(index);
}, 3000);

// トランジションが終わったら無限ループ用に位置をリセット
carousel.addEventListener('transitionend', () => {
    if (index >= slides.length * 2) { // 右端を超えたら
        index = slides.length;
        moveToSlide(index, false);
    }
    if (index < slides.length) { // 左端を超えたら
        index = slides.length * 2 - 1;
        moveToSlide(index, false);
    }
    updateDots((index - slides.length) % dots.length);
}); 