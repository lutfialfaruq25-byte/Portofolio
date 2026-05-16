/* --- Skills Progress Bar Animation --- */
    setTimeout(() => {
      document.querySelectorAll('.sk-fill').forEach(bar => bar.classList.add('go'));
    }, 200);

    /* --- Portfolio Gallery: Tampilkan placeholder jika foto tidak ditemukan --- */
    document.querySelectorAll('.gcard-img').forEach(function(img) {
      img.addEventListener('error', function() {
        img.style.display = 'none';
        img.nextElementSibling.style.display = 'flex';
      });
    });

    /* --- Send Message --- */
    function sendMessage() {
      const btn     = document.getElementById('btn-send');
      const name    = document.getElementById('input-name');
      const phone   = document.getElementById('input-phone');
      const email   = document.getElementById('input-email');
      const message = document.getElementById('input-message');

      // Kosongkan semua input
      name.value    = '';
      phone.value   = '';
      email.value   = '';
      message.value = '';

      // Ganti teks tombol
      btn.textContent = 'Pesan Terkirim ✓';
      btn.style.background = '#2a7a2a';

      // Kembalikan ke semula setelah 3 detik
      setTimeout(() => {
        btn.textContent      = 'Send Message →';
        btn.style.background = '';
      }, 3000);
    }