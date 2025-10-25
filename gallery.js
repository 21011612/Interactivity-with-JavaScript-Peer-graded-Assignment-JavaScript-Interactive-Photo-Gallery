/* Name this external file gallery.js */

/*
 * upDate(previewPic): khi hover vào 1 ảnh nhỏ
 * - Cập nhật background-image của #image = src của previewPic
 * - Đổi text bên trong #image = alt của previewPic
 * Gợi ý debug: mở DevTools (F12) và xem tab Console.
 */
function upDate(previewPic) {
  // Log để đảm bảo event chạy + in thông tin ảnh
  console.log('upDate() triggered', {
    alt: previewPic.alt,
    src: previewPic.src
  });

  const imageBox = document.getElementById('image');

  // 1) đổi ảnh nền
  imageBox.style.backgroundImage = `url('${previewPic.src}')`;

  // 2) đổi text hiển thị (dùng textContent an toàn hơn innerHTML)
  imageBox.textContent = previewPic.alt;

  // trợ năng: đọc lại nội dung cho screen reader
  imageBox.setAttribute('aria-label', previewPic.alt);
}

/*
 * unDo(): khi rời chuột khỏi ảnh
 * - Đưa background-image của #image về rỗng: url('')
 * - Đưa text về câu gốc của đề
 */
function unDo() {
  console.log('unDo() triggered');

  const imageBox = document.getElementById('image');

  // Reset ảnh nền về rỗng theo đúng đề bài
  imageBox.style.backgroundImage = "url('')";

  // Reset dòng chữ gốc
  imageBox.textContent = "Hover over an image below to display here.";

  imageBox.removeAttribute('aria-label');
}

/* (Tuỳ chọn) Nếu bạn KHÔNG dùng inline handlers trong HTML,
   có thể tự gắn listeners bằng addEventListener như sau:

document.addEventListener('DOMContentLoaded', () => {
  document.querySelectorAll('.preview').forEach(img => {
    img.addEventListener('mouseover', () => upDate(img));
    img.addEventListener('mouseout', unDo);

    // hỗ trợ bàn phím
    img.setAttribute('tabindex', '0');
    img.addEventListener('focus', () => upDate(img));
    img.addEventListener('blur', unDo);
  });
});

*/
