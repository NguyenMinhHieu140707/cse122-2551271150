const bieuMau = document.getElementById("thanh-nhap");
const oNhap = document.getElementById("ieu-nhap");
const danhSach = document.getElementById("danh-sach");
const dongThongKe = document.getElementById("thong-ke");

function themViec(noiDung) {
  const li = document.createElement("li");

  const oKiem = document.createElement("span");
  oKiem.className = "o-kiem";

  const tenViec = document.createElement("span");
  tenViec.className = "ten-viec";
  tenViec.textContent = noiDung; 

  const nutXoa = document.createElement("button");
  nutXoa.type = "button";
  nutXoa.className = "nut-xoa";
  nutXoa.textContent = "Xoá";

  li.append(oKiem, tenViec, nutXoa);
  danhSach.appendChild(li);
}


function capNhatThongKe() {
  const conLai = danhSach.querySelectorAll("li:not(.done)").length;
  dongThongKe.textContent = "Còn " + conLai + " việc chưa hoàn thành";
}


bieuMau.addEventListener("submit", function (e) {
  e.preventDefault(); // chặn tải lại trang

  const noiDung = oNhap.value.trim();
  if (noiDung === "") {
    return;
  }

  themViec(noiDung);
  oNhap.value = "";
  oNhap.focus();
  capNhatThongKe();
});


danhSach.addEventListener("click", function (e) {
  const li = e.target.closest("li");
  if (li === null) {
    return;
  }

  if (e.target.closest(".nut-xoa") !== null) {
    li.remove();
  } else {
    li.classList.toggle("done");
  }

  capNhatThongKe();
});

capNhatThongKe();
