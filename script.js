// Görsele tıklayınca büyüt, tekrar tıklayınca kapat
const zoom = document.getElementById('zoom');
const bigImage = zoom.querySelector('img');

document.querySelectorAll('.shot').forEach(image => {
  image.addEventListener('click', () => {
    bigImage.src = image.src;
    bigImage.alt = image.alt;
    zoom.showModal();
  });
});

zoom.addEventListener('click', () => zoom.close());

// TEMA: düğmeye basınca "light" sınıfını aç / kapat, seçimi hatırla
if (localStorage.getItem('theme') === 'light') {
  document.body.classList.add('light');
}
document.getElementById('theme').addEventListener('click', () => {
  const light = document.body.classList.toggle('light');
  localStorage.setItem('theme', light ? 'light' : 'dark');
});

// E-POSTA KOPYALAMA
const copy = document.getElementById('copy');
copy.addEventListener('click', async () => {
  await navigator.clipboard.writeText('mehmetknksever@gmail.com'); // panoya yaz
  copy.textContent = 'Copied';  // düğme yazısını değiştir
});
// "#works" linkine basınca galeriyi de aç
const gallery = document.querySelector('#works details');

document.querySelectorAll('a[href="#works"]').forEach(link => {
  link.addEventListener('click', () => {
    gallery.open = true;  // <details> açılır
  });
});

// DISCORD ID KOPYALAMA
const discord = document.getElementById('copy-discord');
discord.addEventListener('click', async () => {
  await navigator.clipboard.writeText('.othou');
  discord.textContent = 'Copied';
});
