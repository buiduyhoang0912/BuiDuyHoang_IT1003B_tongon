let danhSachBaiHat = JSON.parse(localStorage.getItem("songs")) || [];
let idDangSua = null;

const bangBaiHat = document.getElementById("songTable");
const oNhapTen = document.getElementById("title");
const oNhapCaSi = document.getElementById("artist");
const tieuDeForm = document.getElementById("formTitle");
const nutXacNhan = document.getElementById("submitBtn");
const oTimKiem = document.getElementById("search");

function hienThiDanhSach(duLieu = danhSachBaiHat) {
    bangBaiHat.innerHTML = "";
    duLieu.forEach((baiHat) => {
        const hang = `
            <tr>
                <td>${baiHat.id}</td>
                <td>${baiHat.ten}</td>
                <td>${baiHat.caSi}</td>
                <td>
                    <button onclick="suaBaiHat(${baiHat.id})">Sửa</button>
                    <button onclick="xoaBaiHat(${baiHat.id})">Xóa</button>
                </td>
            </tr>
        `;
        bangBaiHat.innerHTML += hang;
    });
}

function handleSubmit() {
    const ten = oNhapTen.value.trim();
    const caSi = oNhapCaSi.value.trim();

    if (!ten || !caSi) {
        alert("Vui lòng nhập đầy đủ Tên bài hát và Ca sĩ!");
        return;
    }

    if (idDangSua === null) {
        const baiHatMoi = {
            id: danhSachBaiHat.length > 0 ? danhSachBaiHat[danhSachBaiHat.length - 1].id + 1 : 1,
            ten: ten,
            caSi: caSi
        };
        danhSachBaiHat.push(baiHatMoi);
    } else {
        const viTri = danhSachBaiHat.findIndex(b => b.id === idDangSua);
        if (viTri !== -1) {
            danhSachBaiHat[viTri].ten = ten;
            danhSachBaiHat[viTri].caSi = caSi;
        }
        idDangSua = null;
        tieuDeForm.innerText = "🎵 Thêm bài hát";
        nutXacNhan.innerText = "Thêm";
    }

    luuVaCapNhat();
    lamMoiForm();
}

function suaBaiHat(id) {
    const baiHat = danhSachBaiHat.find(b => b.id === id);
    if (baiHat) {
        oNhapTen.value = baiHat.ten;
        oNhapCaSi.value = baiHat.caSi;
        idDangSua = id;
        tieuDeForm.innerText = "📝 Sửa bài hát";
        nutXacNhan.innerText = "Cập nhật";
        oNhapTen.focus();
    }
}

function xoaBaiHat(id) {
    if (confirm("Bạn có chắc chắn muốn xóa bài hát này không?")) {
        danhSachBaiHat = danhSachBaiHat.filter(b => b.id !== id);
        luuVaCapNhat();
    }
}

function searchSong() {
    const tuKhoa = oTimKiem.value.toLowerCase();
    const ketQuaLoc = danhSachBaiHat.filter(b => 
        b.ten.toLowerCase().includes(tuKhoa)
    );
    hienThiDanhSach(ketQuaLoc);
}

function luuVaCapNhat() {
    localStorage.setItem("songs", JSON.stringify(danhSachBaiHat));
    hienThiDanhSach();
}

function lamMoiForm() {
    oNhapTen.value = "";
    oNhapCaSi.value = "";
}

hienThiDanhSach();