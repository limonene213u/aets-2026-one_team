// ========== LOADING ==========
const loadingScreen = document.getElementById('loadingScreen');
const loadingBar = document.getElementById('loadingBar');
const loadingText = document.getElementById('loadingText');
const mangaContainer = document.getElementById('mangaContainer');

const imagesToLoad = [
    'assets/img/P1.webp', 'assets/img/P2.webp', 'assets/img/P3.webp', 'assets/img/P4.webp', 'assets/img/P5.webp',
    'assets/img/P6.webp', 'assets/img/P7.webp', 'assets/img/P8.webp', 'assets/img/P9.webp'
];

let loadedCount = 0;
const totalImages = imagesToLoad.length;

function updateLoadingProgress() {
    const progress = (loadedCount / totalImages) * 100;
    loadingBar.style.width = progress + '%';
    loadingText.textContent = `LOADING... ${Math.round(progress)}%`;

    if (loadedCount >= totalImages) {
        setTimeout(() => {
            loadingText.textContent = 'READY!';
            setTimeout(() => {
                loadingScreen.classList.add('hidden');
                mangaContainer.style.opacity = '1';
            }, 500);
        }, 300);
    }
}

imagesToLoad.forEach(src => {
    const img = new Image();
    img.onload = () => { loadedCount++; updateLoadingProgress(); };
    img.onerror = () => { loadedCount++; updateLoadingProgress(); };
    img.src = src;
});

// Fallback: auto-complete after 5 seconds
setTimeout(() => {
    if (loadedCount < totalImages) {
        loadedCount = totalImages;
        updateLoadingProgress();
    }
}, 5000);

// ========== GENERATE EFFECTS ==========
function generateSpeedLines(containerId) {
    const container = document.getElementById(containerId);
    if (!container) return;
    for (let i = 0; i < 20; i++) {
        const line = document.createElement('div');
        line.className = 'speed-line';
        line.style.top = Math.random() * 100 + '%';
        line.style.left = Math.random() * 30 + '%';
        line.style.width = Math.random() * 40 + 30 + '%';
        line.style.transform = `rotate(${Math.random() * 6 - 3}deg)`;
        line.style.opacity = Math.random() * 0.3 + 0.1;
        container.appendChild(line);
    }
}

function generateConcentrationLines(containerId) {
    const container = document.getElementById(containerId);
    if (!container) return;
    for (let i = 0; i < 40; i++) {
        const line = document.createElement('div');
        line.className = 'concentration-line';
        line.style.transform = `rotate(${i * 9}deg)`;
        container.appendChild(line);
    }
}

for (let i = 1; i <= 9; i++) {
    generateSpeedLines(`speedLines${i}`);
}
generateConcentrationLines('conc1');
generateConcentrationLines('conc3');
generateConcentrationLines('conc9');

const impactConcentration = document.getElementById('impactConcentration');
for (let i = 0; i < 36; i++) {
    const line = document.createElement('div');
    line.className = 'impact-concentration-line';
    line.style.transform = `rotate(${i * 10}deg)`;
    impactConcentration.appendChild(line);
}

// ========== PAGE MANAGEMENT ==========
const pages = document.querySelectorAll('.manga-page');
const currentPageSpan = document.getElementById('currentPage');
const transitionOverlay = document.getElementById('transitionOverlay');
const flashbackLayer = document.getElementById('flashbackLayer');
const flashbackTitle = document.getElementById('flashbackTitle');
const whiteFlash = document.getElementById('whiteFlash');
const fallingScreen = document.getElementById('fallingScreen');
const scrollHint = document.getElementById('scrollHint');

let currentPage = 1;
let isAnimating = false;
let scrollAccumulator = 0;
const SCROLL_THRESHOLD = 80;

const pageTitles = ['新たな挑戦', '里の術', 'AIは誰の？', '賢さと資本', '別の道', '日本語', '評価', '未完成'];
const pageColors = ['#ff6d00', '#ff6d00', '#00bcd4', '#ff1744', '#00e676', '#9c88ff', '#4fc3f7', '#ff1744'];

let scrollHintTimer = null;
const SCROLL_HINT_DELAY = 3000;

function showScrollHint() { if (currentPage < 9) scrollHint.classList.add('visible'); }
function hideScrollHint() { scrollHint.classList.remove('visible'); }
function resetScrollHintTimer() {
    hideScrollHint();
    clearTimeout(scrollHintTimer);
    scrollHintTimer = setTimeout(showScrollHint, SCROLL_HINT_DELAY);
}
scrollHintTimer = setTimeout(showScrollHint, SCROLL_HINT_DELAY);

function updatePageClasses() {
    pages.forEach((page, index) => {
        const pageNum = index + 1;
        page.classList.remove('active', 'next', 'flipped');
        if (pageNum < currentPage) page.classList.add('flipped');
        else if (pageNum === currentPage) page.classList.add('active');
        else if (pageNum === currentPage + 1) page.classList.add('next');
    });
    currentPageSpan.textContent = currentPage;
    if (currentPage === 9) { hideScrollHint(); clearTimeout(scrollHintTimer); }
    else resetScrollHintTimer();
}

function triggerMiniFlash() {
    const flash = document.createElement('div');
    flash.style.cssText = `position:fixed;top:0;left:0;width:100%;height:100%;background:white;z-index:9000;pointer-events:none;animation:miniFlash 0.2s ease-out forwards;`;
    document.body.appendChild(flash);
    setTimeout(() => flash.remove(), 200);
}

function flipToPage(targetPage) {
    if (isAnimating || targetPage < 1 || targetPage > 9 || targetPage === currentPage) return;
    if (currentPage === 8 && targetPage === 9) { triggerFinalTransition(); return; }
    isAnimating = true;
    triggerMiniFlash();
    currentPage = targetPage;
    updatePageClasses();
    setTimeout(() => { isAnimating = false; }, 700);
}

function triggerFinalTransition() {
    isAnimating = true;
    hideScrollHint();
    transitionOverlay.classList.add('active');
    const parallaxStripes = document.querySelectorAll('.parallax-stripe');
    parallaxStripes.forEach(stripe => stripe.classList.add('animate'));

    let flashIndex = 0;
    const flashInterval = setInterval(() => {
        if (flashIndex < 8) {
            flashbackTitle.textContent = pageTitles[flashIndex];
            flashbackTitle.style.color = pageColors[flashIndex];
            flashbackTitle.style.opacity = '1';
            flashbackTitle.style.transform = 'scale(1.2)';
            whiteFlash.classList.add('flash');
            setTimeout(() => whiteFlash.classList.remove('flash'), 100);
            setTimeout(() => { flashbackTitle.style.opacity = '0'; flashbackTitle.style.transform = 'scale(0.8)'; }, 100);
            flashIndex++;
        } else {
            clearInterval(flashInterval);
            flashbackLayer.style.opacity = '0';
            setTimeout(() => {
                fallingScreen.classList.add('fall');
                setTimeout(() => {
                    document.body.classList.add('shake');
                    impactConcentration.classList.add('burst');
                    setTimeout(() => {
                        transitionOverlay.classList.remove('active');
                        currentPage = 9;
                        updatePageClasses();
                        document.body.classList.remove('shake');
                        fallingScreen.classList.remove('fall');
                        flashbackLayer.style.opacity = '1';
                        parallaxStripes.forEach(stripe => stripe.classList.remove('animate'));
                        impactConcentration.classList.remove('burst');
                        isAnimating = false;
                    }, 500);
                }, 500);
            }, 100);
        }
    }, 120);
}

let scrollCooldown = false;
function handleScroll(delta) {
    if (isAnimating || scrollCooldown) return;
    resetScrollHintTimer();
    scrollAccumulator += delta;
    if (Math.abs(scrollAccumulator) >= SCROLL_THRESHOLD) {
        scrollCooldown = true;
        if (scrollAccumulator > 0) flipToPage(currentPage + 1);
        else flipToPage(currentPage - 1);
        scrollAccumulator = 0;
        setTimeout(() => { scrollCooldown = false; }, 500);
    }
}

document.addEventListener('wheel', (e) => { e.preventDefault(); handleScroll(e.deltaY); }, { passive: false });

let touchStartY = 0;
document.addEventListener('touchstart', (e) => { touchStartY = e.changedTouches[0].screenY; resetScrollHintTimer(); }, { passive: true });
document.addEventListener('touchend', (e) => {
    const diff = touchStartY - e.changedTouches[0].screenY;
    if (Math.abs(diff) > 50) { if (diff > 0) flipToPage(currentPage + 1); else flipToPage(currentPage - 1); }
}, { passive: true });

document.addEventListener('keydown', (e) => {
    if (e.key === 'ArrowDown' || e.key === 'ArrowRight' || e.key === ' ') { e.preventDefault(); resetScrollHintTimer(); flipToPage(currentPage + 1); }
    else if (e.key === 'ArrowUp' || e.key === 'ArrowLeft') { e.preventDefault(); resetScrollHintTimer(); flipToPage(currentPage - 1); }
});

updatePageClasses();
