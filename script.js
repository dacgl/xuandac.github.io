const $ = (selector) => document.querySelector(selector);

function updateDate() {
  const now = new Date();
  $('#todayText').textContent = now.toLocaleDateString('vi-VN', {
    weekday: 'long', year: 'numeric', month: 'long', day: 'numeric'
  });
  $('#year').textContent = now.getFullYear();
}
updateDate();

$('#menuToggle').addEventListener('click', () => {
  const nav = $('#mainNav');
  nav.classList.toggle('menu-open');
});
document.querySelectorAll('#mainNav a').forEach(link => {
  link.addEventListener('click', () => $('#mainNav').classList.remove('menu-open'));
});

// Tìm kiếm nhanh trong các bài tin đang hiển thị.
$('#searchInput').addEventListener('input', (event) => {
  const term = event.target.value.trim().toLocaleLowerCase('vi');
  let visible = 0;
  document.querySelectorAll('.news-card').forEach(card => {
    const haystack = (card.innerText + ' ' + card.dataset.search).toLocaleLowerCase('vi');
    const match = haystack.includes(term);
    card.hidden = !match;
    if (match) visible++;
  });
  $('#emptyState').hidden = visible !== 0;
});

// Mở ảnh ở chế độ xem lớn.
const lightbox = $('#lightbox');
document.querySelectorAll('.gallery-item').forEach(item => {
  item.addEventListener('click', () => {
    const img = item.querySelector('img');
    $('#lightboxImage').src = img.src;
    $('#lightboxImage').alt = img.alt;
    $('#lightboxCaption').textContent = item.dataset.caption || img.alt;
    lightbox.classList.add('open');
    lightbox.setAttribute('aria-hidden', 'false');
  });
});
function closeLightbox() {
  lightbox.classList.remove('open');
  lightbox.setAttribute('aria-hidden', 'true');
}
$('#lightboxClose').addEventListener('click', closeLightbox);
lightbox.addEventListener('click', e => { if (e.target === lightbox) closeLightbox(); });

// Khu vực quản trị: chỉ hiển thị hướng dẫn, không giả lập xác thực.
const adminModal = $('#adminModal');
$('#adminOpen').addEventListener('click', () => {
  adminModal.classList.add('open');
  adminModal.setAttribute('aria-hidden', 'false');
});
function closeAdmin() {
  adminModal.classList.remove('open');
  adminModal.setAttribute('aria-hidden', 'true');
}
$('#adminClose').addEventListener('click', closeAdmin);
adminModal.addEventListener('click', e => { if (e.target === adminModal) closeAdmin(); });
$('#adminNotice').addEventListener('click', () => {
  $('#adminResult').textContent = 'Để đăng nhập và cập nhật dữ liệu an toàn, cần kết nối dịch vụ xác thực/cơ sở dữ liệu (ví dụ Supabase hoặc Firebase) hoặc dùng quy trình cập nhật mã nguồn qua GitHub. Không lưu mật khẩu trong HTML/JavaScript.';
});

document.addEventListener('keydown', e => {
  if (e.key === 'Escape') { closeLightbox(); closeAdmin(); }
});
