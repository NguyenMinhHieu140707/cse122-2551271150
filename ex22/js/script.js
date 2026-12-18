const gat = document.getElementById('gat');
const moTa = document.getElementById('mo-ta');
gat.addEventListener('click', function () {
    const toi = document.body.classList.toggle('toi');
    gat.setAttribute('aria-pressed', toi ? 'true' : 'false');
    moTa.textContent = toi
        ? 'Đây là giao diện ở chế độ TỐI (đang bật).'
        : 'Đây là giao diện ở chế độ SÁNG (đang bật).';
});
