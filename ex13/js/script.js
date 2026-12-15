const DUONG_DAN_ANH = "images/0"; // images/00.gif ... images/09.gif

const cacChuSo = document.querySelectorAll(".dong-ho .chu-so");
const loiChaoEl = document.getElementById("loi-chao");

function haiChu(so) {
  return so < 10 ? "0" + so : "" + so;
}

function loiChaoTheoGio(gio) {
  if (gio < 12) {
    return "Chào buổi sáng!";
  }
  if (gio <= 17) {
    return "Chào buổi chiều!";
  }
  return "Chào buổi tối!";
}

function capNhatDongHo() {
  const bayGio = new Date();
  const chuoi =
    haiChu(bayGio.getHours()) +
    haiChu(bayGio.getMinutes()) +
    haiChu(bayGio.getSeconds());

  for (let i = 0; i < cacChuSo.length; i++) {
    cacChuSo[i].src = DUONG_DAN_ANH + chuoi[i] + ".gif";
  }
  loiChaoEl.textContent = loiChaoTheoGio(bayGio.getHours());
}

capNhatDongHo();
setInterval(capNhatDongHo, 1000);
