function showMessage() {
    alert("Terima kasih telah mengklik saya!");
}

var i = 0;
var txt = 'Namaku Putri Zahrah Ramadhani';
var speed = 150;

function typeWriter() {
    if (i < txt.length) {
        document.getElementById("demo").innerHTML += txt.charAt(i);
        i++;
        setTimeout(typeWriter, speed);
    }
}

window.onload = function() {
    typeWriter();
};

// handleSubmit: demo tanpa backend (menampilkan pesan sukses).
function handleSubmit(event) {
  event.preventDefault();

  const name = document.getElementById('name').value.trim();
  const email = document.getElementById('email').value.trim();
  const message = document.getElementById('message').value.trim();
  const feedbackEl = document.getElementById('form-feedback');

  // simple validation
  if (!name || !email || !message) {
    feedbackEl.style.color = '#5d79e8ff';
    feedbackEl.textContent = 'Silakan lengkapi semua bidang terlebih dahulu.';
    return;
  }

  // tampilkan indikator sederhana
  feedbackEl.style.color = '#9db8e3ff';
  feedbackEl.textContent = 'Mengirim...';

  // simulasi pengiriman (karena website statis)
  setTimeout(() => {
    feedbackEl.style.color = '#f0b5e7ff';
    feedbackEl.textContent = `Terima kasih, ${name}! Pesanmu telah diterima. Saya akan menghubungi melalui ${email} bila diperlukan.`;
    document.getElementById('contact-form').reset();
  }, 900);
}
