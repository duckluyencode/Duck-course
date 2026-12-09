// Thanh menu: cuộn xuống thì dòng thông báo thu lên, cuộn lên thì hiện lại.
// Tắt JavaScript thì cả hai luôn hiện. Không render nội dung: mọi chữ nằm sẵn trong index.html.
const header = document.querySelector('.site-header');
if (header) {
  let lastY = window.scrollY;
  window.addEventListener('scroll', () => {
    const y = window.scrollY;
    header.classList.toggle('is-retracted', y > lastY && y > 120);
    lastY = y;
  }, { passive: true });
}
