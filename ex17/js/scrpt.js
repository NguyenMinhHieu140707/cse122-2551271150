const QUY_TAC_EMAIL = /^[^\s@]+@[^\s@.]+(\.[^\s@.]+)+$/;

// Mỗi trường trả về null nếu hợp lệ, hoặc dòng báo lỗi cụ thể nếu không.
const QUY_DINH = {
  "ho-ten": {
    kiemTra: function (giaTri) {
      if (giaTri.trim() === "") {
        return "Họ và tên không được để trống";
      }
      if (giaTri.trim().length < 2) {
        return "Họ và tên phải có ít nhất 2 ký tự";
      }
      return null;
    },
  },
  email: {
    kiemTra: function (giaTri) {
      if (giaTri.trim() === "") {
        return "Email không được để trống";
      }
      if (giaTri.indexOf("@") === -1) {
        return "Email không hợp lệ (thiếu ký tự @)";
      }
      if (!QUY_TAC_EMAIL.test(giaTri.trim())) {
        return "Email không hợp lệ (thiếu tên miền)";
      }
      return null;
    },
  },
  "mat-khau": {
    kiemTra: function (giaTri) {
      if (giaTri === "") {
        return "Mật khẩu không được để trống";
      }
      if (giaTri.length < 6) {
        return "Mật khẩu phải có ít nhất 6 ký tự";
      }
      return null;
    },
  },
  "xac-nhan": {
    kiemTra: function (giaTri) {
      if (giaTri === "") {
        return "Xác nhận mật khẩu không được để trống";
      }
      if (giaTri !== document.getElementById("mat-khau").value) {
        return "Xác nhận mật khẩu chưa khớp với mật khẩu";
      }
      return null;
    },
  },
};

// Gán class ok/loi cho <input> và div.tb tương ứng ngay bên dưới.
function veTrangThai(maTruong, thongBao) {
  const oNhap = document.getElementById(maTruong);
  const oBao = document.getElementById("tb-" + maTruong);

  oNhap.classList.remove("ok", "loi");
  oBao.classList.remove("ok", "loi");

  if (thongBao === null) {
    oNhap.classList.add("ok");
    oBao.classList.add("ok");
    oBao.textContent = "✓ Hợp lệ";
  } else {
    oNhap.classList.add("loi");
    oBao.classList.add("loi");
    oBao.textContent = "✗ " + thongBao;
  }
}

function kiemTraTruong(maTruong) {
  const giaTri = document.getElementById(maTruong).value;
  const loi = QUY_DINH[maTruong].kiemTra(giaTri);
  veTrangThai(maTruong, loi);
  return loi === null;
}

// ===== 1. Kiem tra ngay khi nguoi dung go (input event) =====
for (const maTruong in QUY_DINH) {
  document.getElementById(maTruong).addEventListener("input", function () {
    kiemTraTruong(maTruong);
  });
}

// ===== 2. Kiem tra toan bo khi bam nut Dang ky =====
document
  .getElementById("form-dang-ky")
  .addEventListener("submit", function (event) {
    event.preventDefault();

    let truongDauTienSai = null;
    for (const maTruong in QUY_DINH) {
      if (!kiemTraTruong(maTruong) && truongDauTienSai === null) {
        truongDauTienSai = maTruong;
      }
    }

    if (truongDauTienSai !== null) {
      document.getElementById(truongDauTienSai).focus();
      return;
    }

    alert("Đăng ký thành công! Dữ liệu đã qua hết 4 bước kiểm tra.");
    this.reset();
    for (const maTruong in QUY_DINH) {
      const oBao = document.getElementById("tb-" + maTruong);
      oBao.className = "tb";
      oBao.textContent = "";
      document.getElementById(maTruong).className = "";
    }
  });
