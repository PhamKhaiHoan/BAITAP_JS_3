let arrFloat = [];
let arr = [];
addToArray = () => {
  var arrInput = document.querySelector("#arrInput").value * 1;

  arr.push(arrInput);
  document.querySelector(".arrMain").innerHTML = `Mảng đã nhập: [${arr.join(
    ", "
  )}]`;
  document.querySelector("#arrInput").value = "";
};

function tongDuong() {
  var tongDuong = 0;
  arr.forEach((items) => {
    if (items >= 0) {
      tongDuong += items;
    }
  });
  document.querySelector(".result1").innerHTML = `Kết quả: ${tongDuong}`;
}

function demSoDuong() {
  var soLuong = 0;
  arr.forEach((items) => {
    if (items > 0) {
      soLuong++;
    }
  });
  document.querySelector(".result2").innerHTML = `Kết quả: ${soLuong}`;
}

function timSoNhoNhat() {
  var min = Infinity;
  arr.forEach((items) => {
    if (items < min) {
      min = items;
    }
  });
  document.querySelector(".result3").innerHTML = `Kết quả: ${min}`;
}

function timSoDuongNhoNhat() {
  var min = Infinity;
  arr.forEach((items) => {
    if (items < min && items > 0) {
      min = items;
    }
  });
  document.querySelector(".result4").innerHTML = `Kết quả: ${min}`;
}

function timSoChanCuoi() {
  var soChanCuoi = -1;

  arr.forEach((items) => {
    if (items % 2 === 0) {
      soChanCuoi = items;
    }
  });
  document.querySelector(".result5").innerHTML = `Kết quả: ${soChanCuoi}`;
}

function doiCho() {
  var viTri_1 = document.getElementById("index1").value;
  var viTri_2 = document.getElementById("index2").value;

  if (
    arr.length > 1 &&
    arr.length > viTri_1 &&
    arr.length > viTri_2 &&
    viTri_1 >= 0 &&
    viTri_1 != "" &&
    viTri_2 >= 0 &&
    viTri_2 != ""
  ) {
    [arr[viTri_1], arr[viTri_2]] = [arr[viTri_2], arr[viTri_1]];

    document.querySelector(".result6").innerHTML = "Đổi chỗ thành công!";
    document.querySelector(".arrMain").innerHTML = `Mảng đã nhập: [${arr.join(
      ", "
    )}]`;
  } else {
    document.querySelector(".result6").innerHTML = "Đổi chỗ không thành công!";
  }
}

function sapXepTangDan() {
  if (arr.length > 1) {
    arr.sort((a, b) => a - b);
    document.querySelector(".result7").innerHTML = "Sắp xếp thành công!";
    document.querySelector(".arrMain").innerHTML = `Mảng đã nhập: [${arr.join(
      ", "
    )}]`;
  } else {
    document.querySelector(".result7").innerHTML = "Sắp xếp không thành công!";
  }
}

// START SoNT
function soNT(so) {
  if (so < 2) return false;
  for (var i = 2; i <= Math.sqrt(so); i++) {
    if (so % i === 0) {
      return false;
    }
  }
  return true;
}

function timSoNguyenTo() {
  for (var i = 0; i < arr.length; i++) {
    if (soNT(arr[i]) === true && arr[i] != 1) {
      return (document.querySelector(
        ".result8"
      ).innerHTML = `Số nguyên tố đầu tiên là: ${arr[i]}`);
    }
  }
  document.querySelector(".result8").innerHTML = `Số nguyên tố đầu tiên là: -1`;
}
// END SoNT

addToArray_Float = () => {
  var arrInput = document.querySelector("#arrInput_Float").value * 1;
  arrFloat.push(arrInput);
  document.querySelector(
    ".arrFloat"
  ).innerHTML = `Mảng đã nhập: [${arrFloat.join(", ")}]`;
  document.querySelector("#arrInput_Float").value = "";

  var countSoNguyen = arrFloat.filter(Number.isInteger).length;
  document.querySelector(
    ".result9"
  ).innerHTML = `Có ${countSoNguyen} số nguyên trong mảng.`;
};

function soSanhSoDuongVaAm() {
  var countDuong = arr.filter((x) => x > 0).length;
  var countAm = arr.filter((x) => x < 0).length;

  if (arr.length <= 0) {
    return (document.querySelector(".result10").innerHTML =
      "Hãy nhập mảng số ở trên trước!");
  }

  document.querySelector(".result10").innerHTML = `
  Mảng đã nhập: [${arr.join(", ")}] <br>
  Số dương: ${countDuong} <br>
  Số âm: ${countAm} <br>
  ${
    countDuong > countAm
      ? "Số dương nhiều hơn số âm"
      : countAm > countDuong
      ? "Số âm nhiều hơn số dương"
      : "Số dương và số âm bằng nhau"
  }
  `;
}

function showFunc(n) {
  // Ẩn
  for (let i = 1; i <= 10; i++) {
    document.getElementById("func" + i).style.display = "none";
  }
  // Hiện
  document.getElementById("func" + n).style.display = "block";

  document.querySelectorAll("ul li").forEach((li, idx) => {
    li.classList.toggle("active", idx === n - 1);
  });
}
