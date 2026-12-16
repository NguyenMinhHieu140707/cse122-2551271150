const bieuMau = document.getElementById("thanh-nhap");
const oNhap = document.getElementById("ieu-nhap");
const danhSach = document.getElementById("danh-sach");
const dongThongKe = document.getElementById("thong-ke");

// Tạo <li> mới gồm ô kiểm + tên việc + nút Xoá
function themViec(noiDung) {
  const li = document.createElement("li");

  const oKiem = document.createElement("span");
  oKiem.className = "o-kiem";

  const tenViec = document.createElement("span");
  tenViec.className = "ten-viec";
  tenViec.textContent = noiDung; // textContent: chữ nhập vào không bị hiểu là HTML

  const nutXoa = document.createElement("button");
  nutXoa.type = "button";
  nutXoa.className = "nut-xoa";
  nutXoa.textContent = "Xoá";

  li.append(oKiem, tenViec, nutXoa);
  danhSach.appendChild(li);
}

// Đếm các việc chưa có class .done rồi viết lại dòng thống kê
function capNhatThongKe() {
  const conLai = danhSach.querySelectorAll("li:not(.done)").length;
  dongThongKe.textContent = "Còn " + conLai + " việc chưa hoàn thành";
}

// Bấm nút "Thêm" hoặc gõ Enter đều bắn ra sự kiện submit của <form>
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

// Delegating: một listener trên <ul> quản lý luôn cả những việc thêm sau này
danhSach.addEventListener("click", function (e) {
  const li = e.target.closest("li");
  if (li === null) {
    return;
  }

  if (e.target.closest(".nut-xoa") !== null) {
    li.remove();
  } else {
    li.classList.toggle("done"); // bấm vào dòng hay ô vuông đều đổi trạng thái
  }

  capNhatThongKe();
});

capNhatThongKe();
