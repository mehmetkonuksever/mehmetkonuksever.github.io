// FORKLIFT: 60 açı tek resimde (6 sütun x 10 satır)
{
  const box = document.getElementById('turn');
  const cols = 6, rows = 10, total = 60;

  // İstenen açıyı göster
  function show(i) {
    const x = (i % cols) / (cols - 1) * 100;
    const y = Math.floor(i / cols) / (rows - 1) * 100;
    box.style.backgroundPosition = `${x}% ${y}%`;
  }
  show(0);

  // Mouse (ya da parmak) kutunun üstünde gezdikçe döndür
  const area = box.parentElement;
  area.style.touchAction = 'pan-y';
  area.addEventListener('pointermove', e => {
    const r = area.getBoundingClientRect();
    const position = (e.clientX - r.left) / r.width;  // 0 sol, 1 sağ
    show(Math.max(0, Math.min(total - 1, Math.floor(position * total))));
  });
}
