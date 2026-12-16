const oPhepTinh = document.getElementById("phep-tinh");
const oKetQua = document.getElementById("ket-qua");
const oBanPhim = document.querySelector(".ban-phim");

const TOAN_TU = ["+", "−", "×", "÷", "%"];
const KY_TU_PHEP = "+−×÷%()";

function tachKyTu(text) {
  const danhSach = [];
  let i = 0;
  while (i < text.length) {
    const ky = text[i];
    if (ky === " ") {
      i += 1;
      continue;
    }
    if ((ky >= "0" && ky <= "9") || ky === ".") {
      let chuSo = "";
      while (
        i < text.length &&
        ((text[i] >= "0" && text[i] <= "9") || text[i] === ".")
      ) {
        chuSo += text[i];
        i += 1;
      }
      const giaTri = Number(chuSo);
      if (!Number.isFinite(giaTri)) throw new Error("so khong hop le");
      danhSach.push({ loai: "so", giaTri: giaTri });
      continue;
    }
    if (KY_TU_PHEP.indexOf(ky) !== -1) {
      danhSach.push({ loai: ky });
      i += 1;
      continue;
    }
    throw new Error("ky tu khong ho tro");
  }
  return danhSach;
}

function danhGia(bieuThuc) {
  const danhSach = tachKyTu(bieuThuc.replace(/-/g, "−"));
  let i = 0;

  function bieuThucCon() {
    let trai = hangSo();
    while (
      danhSach[i] &&
      (danhSach[i].loai === "+" || danhSach[i].loai === "−")
    ) {
      const phep = danhSach[i].loai;
      i += 1;
      const phai = hangSo();
      trai = phep === "+" ? trai + phai : trai - phai;
    }
    return trai;
  }

  function hangSo() {
    let trai = soDuong();
    while (
      danhSach[i] &&
      (danhSach[i].loai === "×" || danhSach[i].loai === "÷")
    ) {
      const phep = danhSach[i].loai;
      i += 1;
      const phai = soDuong();
      if (phep === "÷" && phai === 0) throw new Error("khong chia duoc cho 0");
      trai = phep === "×" ? trai * phai : trai / phai;
    }
    return trai;
  }

  function soDuong() {
    const ky = danhSach[i];
    if (ky && (ky.loai === "−" || ky.loai === "+")) {
      i += 1;
      const giaTri = soDuong();
      return ky.loai === "−" ? -giaTri : giaTri;
    }
    return tyLe();
  }

  function tyLe() {
    let giaTri = ngoac();
    while (danhSach[i] && danhSach[i].loai === "%") {
      i += 1;
      giaTri /= 100;
    }
    return giaTri;
  }

  function ngoac() {
    const ky = danhSach[i];
    if (ky && ky.loai === "(") {
      i += 1;
      const giaTri = bieuThucCon();
      if (!danhSach[i] || danhSach[i].loai !== ")")
        throw new Error("chua dong ngoac");
      i += 1;
      return giaTri;
    }
    if (ky && ky.loai === "so") {
      i += 1;
      return ky.giaTri;
    }
    throw new Error("bieu thuc chua hoan thanh");
  }

  const ketQua = bieuThucCon();
  if (i !== danhSach.length) throw new Error("con ky tu chua dung");
  if (!Number.isFinite(ketQua)) throw new Error("ket qua vo han");
  return Number(ketQua.toPrecision(12));
}

function soDangNhap() {
  return bieuThuc.match(/[\d.]*$/)[0];
}

// Dòng trên hiển thị "12 + 8 × 3" thay vì "12+8×3" như trong đề bài.
// Dấu − đứng đầu biểu thức hoặc ngay sau dấu ngoặc là trừ đơn vị nên không tách rời.
function trinhBay(text) {
  let ketQua = "";
  for (let i = 0; i < text.length; i += 1) {
    const ky = text[i];
    if ("+−×÷".indexOf(ky) === -1) {
      ketQua += ky;
      continue;
    }
    const truoc = text[i - 1] || "";
    const sau = text[i + 1] || "";
    const nhiPhan = /[)%]/.test(truoc) || (truoc >= "0" && truoc <= "9");
    if (nhiPhan) ketQua += " ";
    ketQua += ky;
    if (nhiPhan && sau !== "" && sau !== ")" && sau !== "%") ketQua += " ";
  }
  return ketQua;
}

let bieuThuc = "";
let vuaBamDauBang = false;

function themSo(kyTu) {
  if (vuaBamDauBang) {
    bieuThuc = "";
    vuaBamDauBang = false;
  }
  if (kyTu === ".") {
    const so = soDangNhap();
    if (so.indexOf(".") !== -1) return;
    if (so === "") {
      bieuThuc += "0.";
      return;
    }
  }
  bieuThuc += kyTu;
}

function themToanTu(kyTu) {
  vuaBamDauBang = false;
  if (bieuThuc === "") {
    if (kyTu === "−") bieuThuc = "−";
    return;
  }
  const kyTuCuoi = bieuThuc.slice(-1);
  if (TOAN_TU.indexOf(kyTuCuoi) !== -1) {
    bieuThuc = bieuThuc.slice(0, -1) + kyTu;
  } else if (kyTuCuoi !== "(") {
    bieuThuc += kyTu;
  }
}

function themNgoac() {
  vuaBamDauBang = false;
  const kyTuCuoi = bieuThuc.slice(-1);
  const soMo = (bieuThuc.match(/\(/g) || []).length;
  const soDong = (bieuThuc.match(/\)/g) || []).length;
  if (bieuThuc === "" || TOAN_TU.indexOf(kyTuCuoi) !== -1 || kyTuCuoi === "(") {
    bieuThuc += "(";
  } else if (soMo > soDong) {
    bieuThuc += ")";
  }
}

function bamDauBang() {
  let giaTri;
  try {
    giaTri = danhGia(bieuThuc);
  } catch (loi) {
    oKetQua.textContent = "Lỗi";
    return;
  }
  const chuKetQua = String(giaTri).replace("-", "−");
  oPhepTinh.textContent = trinhBay(bieuThuc) + " =";
  oKetQua.textContent = chuKetQua;
  bieuThuc = chuKetQua;
  vuaBamDauBang = true;
}

function xoaManHinh() {
  bieuThuc = "";
  vuaBamDauBang = false;
}

function ve() {
  oPhepTinh.textContent = trinhBay(bieuThuc);
  if (bieuThuc === "") {
    oKetQua.textContent = "0";
    return;
  }
  try {
    oKetQua.textContent = String(danhGia(bieuThuc)).replace("-", "−");
  } catch (loi) {
    // Biểu thức còn đang nhập dở thì giữ nguyên kết quả cũ trên màn hình.
  }
}

oBanPhim.addEventListener("click", function (suKien) {
  const nut = suKien.target.closest("button");
  if (!nut) return;

  const hanhDong = nut.dataset.hanhDong;
  if (nut.dataset.so) {
    themSo(nut.dataset.so);
  } else if (nut.dataset.toanTu) {
    themToanTu(nut.dataset.toanTu);
  } else if (hanhDong === "nghoac") {
    themNgoac();
  } else if (hanhDong === "xoa") {
    xoaManHinh();
  } else if (hanhDong === "bang") {
    bamDauBang();
    return;
  }
  ve();
});

ve();
