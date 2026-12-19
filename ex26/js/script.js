const frmClb = document.getElementById("frmClb");
const ketQua = document.getElementById("ketQua");

frmClb.addEventListener("submit", (event) => {
  event.preventDefault();

  if (!frmClb.checkValidity()) {
    frmClb.reportValidity();
    return;
  }

  const duLieu = new FormData(frmClb);
  const hoTen = duLieu.get("hoTen").trim();
  const maSv = duLieu.get("maSv").trim();
  const lop = duLieu.get("lop");
  const kyNang = duLieu.get("kn");

  ketQua.textContent = `Đăng ký thành công: ${hoTen} (${maSv} – ${lop}) | Kỹ năng: ${kyNang}`;
  ketQua.classList.remove("d-none");
});

frmClb.addEventListener("reset", () => {
  ketQua.classList.add("d-none");
  ketQua.textContent = "";
});
