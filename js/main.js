(function () {
  const root = document.getElementById('langSelector');
  const btn  = document.getElementById('langBtn');
  const menu = document.getElementById('langMenu');

  function openMenu() {
    menu.classList.add('lang-selector__menu--open');
    btn.setAttribute('aria-expanded','true');
    const first = menu.querySelector('[role="menuitem"]');
    if (first) first.focus();
  }
  function closeMenu() {
    menu.classList.remove('lang-selector__menu--open');
    btn.setAttribute('aria-expanded','false');
    btn.focus();
  }

  // toggle on button click
  btn.addEventListener('click', (e) => {
    e.stopPropagation();
    const opened = menu.classList.contains('lang-selector__menu--open');
    if (opened) closeMenu(); else openMenu();
  });

  // select item
  menu.addEventListener('click', (e) => {
    const item = e.target.closest('[role="menuitem"]');
    if (!item) return;
    const lang = item.dataset.lang;

    // lấy ảnh và text từ item
    const flagImg = item.querySelector('.lang-selector__item-flag img');
    const label   = item.querySelector('.lang-selector__item-label')?.textContent || '';

    // cập nhật button: clear trước, rồi append ảnh + text
    const btnFlag = btn.querySelector('.lang-selector__flag');
    btnFlag.innerHTML = ''; 
    if (flagImg) {
      const newImg = flagImg.cloneNode(true);
      newImg.width = 20; newImg.height = 20;
      btnFlag.appendChild(newImg);
    }
    btn.querySelector('.lang-selector__label').textContent = label;

    // TODO: lưu lang vào localStorage/cookie
    closeMenu();
  });

  // close on click outside
  document.addEventListener('click', (e) => {
    if (!root.contains(e.target)) closeMenu();
  });

  // keyboard support
  document.addEventListener('keydown', (e) => {
    if (menu.classList.contains('lang-selector__menu--open')) {
      if (e.key === 'Escape') closeMenu();
      if (e.key === 'ArrowDown') { e.preventDefault(); focusNext(1); }
      if (e.key === 'ArrowUp') { e.preventDefault(); focusNext(-1); }
    }
  });

  function focusNext(dir) {
    const items = Array.from(menu.querySelectorAll('[role="menuitem"]'));
    const idx = items.indexOf(document.activeElement);
    let next = 0;
    if (idx === -1) next = dir === 1 ? 0 : items.length - 1;
    else next = (idx + dir + items.length) % items.length;
    items[next].focus();
  }

  window.addEventListener('resize', closeMenu);
})();
//banner
let currentIndex = 0;
        const slides = document.querySelectorAll('.banner-slide');
        const dots = document.querySelectorAll('.dot');
        let autoSlideInterval;

        function showSlide(index) {
            // Reset all slides and dots
            slides.forEach(slide => slide.classList.remove('active'));
            dots.forEach(dot => dot.classList.remove('active'));

            // Handle index wrapping
            if (index >= slides.length) {
                currentIndex = 0;
            } else if (index < 0) {
                currentIndex = slides.length - 1;
            } else {
                currentIndex = index;
            }

            // Show current slide and dot
            slides[currentIndex].classList.add('active');
            dots[currentIndex].classList.add('active');
        }

        function changeSlide(direction) {
            showSlide(currentIndex + direction);
            resetAutoSlide();
        }

        function currentSlide(index) {
            showSlide(index);
            resetAutoSlide();
        }

        function autoSlide() {
            currentIndex++;
            showSlide(currentIndex);
        }

        function startAutoSlide() {
            autoSlideInterval = setInterval(autoSlide, 5000); // Change slide every 5 seconds
        }

        function resetAutoSlide() {
            clearInterval(autoSlideInterval);
            startAutoSlide();
        }

        // Start auto sliding when page loads
        startAutoSlide();

        // Pause auto slide when hovering
        document.querySelector('.banner-container').addEventListener('mouseenter', () => {
            clearInterval(autoSlideInterval);
        });

        document.querySelector('.banner-container').addEventListener('mouseleave', () => {
            startAutoSlide();
        });

        ///slider // Elements
document.addEventListener('DOMContentLoaded', () => {
  const sliderWrapper = document.querySelector('.product-slider-wrapper');
  const sliderItems = document.querySelectorAll('.product-slider-item');
  const prevBtn = document.querySelector('.product-slider-prev');
  const nextBtn = document.querySelector('.product-slider-next');
  const dotts = document.querySelectorAll('.product-slider-dot');

  if (!sliderWrapper || sliderItems.length === 0) {
    console.warn('Slider: không tìm thấy phần tử cần thiết.');
    return;
  }

  let currentSlide = 0;
  const totalSlides = sliderItems.length;

  function showSlide(index) {
    // đảm bảo index hợp lệ
    if (index < 0) index = totalSlides - 1;
    if (index >= totalSlides) index = 0;
    currentSlide = index;

    // dịch wrapper: -index * 100%
    sliderWrapper.style.transform = `translateX(-${index * 100}%)`;

    // cập nhật dot active
    dotts.forEach((d, i) => {
      d.classList.toggle('active', i === index);
    });
  }

  // next
  nextBtn.addEventListener('click', () => {
    showSlide(currentSlide + 1);
  });

  // prev
  prevBtn.addEventListener('click', () => {
    showSlide(currentSlide - 1);
  });

  // click dot
  dotts.forEach((d, i) => {
    d.addEventListener('click', () => {
      showSlide(i);
    });
  });

  // Optional: autoplay
  let autoplayId = null;
  const AUTOPLAY_MS = 4000;
  function startAutoplay() {
    stopAutoplay();
    autoplayId = setInterval(() => {
      showSlide(currentSlide + 1);
    }, AUTOPLAY_MS);
  }
  function stopAutoplay() {
    if (autoplayId) { clearInterval(autoplayId); autoplayId = null; }
  }
  // pause on hover
  const container = document.querySelector('.product-slider-container');
  container.addEventListener('mouseenter', stopAutoplay);
  container.addEventListener('mouseleave', startAutoplay);

  // khởi tạo
  showSlide(0);
  startAutoplay();
});
