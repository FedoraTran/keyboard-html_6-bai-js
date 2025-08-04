function giaiPhuongTringBac1(a, b) {
    console.log(`Phương trình có dạng: ${a}x + ${b} = 0`);
    if (a == 0) {
        if (b == 0) {
            console.log(`Phương trình vô số nghiệm`);
        } else {
            console.log(`Phương trình vô nghiệm`);
        }
    } else {
        const result = -b / a
        console.log(`Phương trình có 1 nghiệm duy nhất: x = ${-b}/${a} =${result}`);
    }
}

//giaiPhuongTringBac1(6, 7)

function giaiPhuongTringBac2(a, b, c) {
    console.log(`Phương trình có dạng: ${a}x^2 -(${b}x) + (${c}) = 0`);
    if (a == 0) {
        const result = -c / b
        console.log(`Phương trình có 1 nghiệm duy nhất: x = ${-c}/${b} =${result}`)
    }

    const delta = b ^ 2 - 4 * a * c

    if (delta > 0) {
        const x1 = (-b + Math.sqrt(delta)) / (2 * a)
        const x2 = (-b - Math.sqrt(delta)) / (2 * a)
        console.log(`Phương trình có nghiệm phân biệt: x1 = (${-b} + Math.sqrt(delta)) / (2 * ${a}) =${x1}`)
        console.log(`Phương trình có nghiệm phân biệt: x2 = (${-b} - Math.sqrt(delta)) / (2 * ${a}) =${x2}`);

    } else if (delta < 0) {
        const x = (-b / (2 * a))
        console.log(`Phương trình có nghiệm kép: x = ${-b} / (2 * ${a}) = ${x}`);
    } else {
        console.log(`Phương trình vô nghiệm`);
    }
}

//giaiPhuongTringBac2(0,7,4)

// function tinhNamNhuan(year) {
//     return (  year % 4===0 &&  year % 100 !==0)  ||  year % 400 === 0
// }
//     let year = 2000;
//     if (tinhNamNhuan(year)) {
//         console.log(year + ' là năm nhuận');
//     } else {
//         console.log(year + ' không phải năm nhuận');
//     }

// function tinhCanChi(nam) {
//   const can = ["Canh", "Tân", "Nhâm", "Quý", "Giáp", "Ất", "Bính", "Đinh", "Mậu", "Kỷ"];
//   const chi = ["Thân", "Dậu", "Tuất", "Hợi", "Tý", "Sửu", "Dần", "Mão", "Thìn", "Tỵ", "Ngọ", "Mùi"];

//   const indexCan = nam % 10;
//   const indexChi = nam % 12;

//   return {
//     can: can[indexCan],
//     chi: chi[indexChi]
//   };
// }

// const namSinh = 2025;
// const ketQua = tinhCanChi(namSinh);

// console.log(`Năm ${namSinh} có Can Chi là: ${ketQua.can} ${ketQua.chi}`);

// function thuTrongTuan(dateString) {
//   const days = ['Chủ Nhật', 'Thứ Hai', 'Thứ Ba', 'Thứ Tư', 'Thứ Năm', 'Thứ Sáu', 'Thứ Bảy'];
//   const date = new Date(dateString);
//   const dayIndex = date.getDay();
//   return days[dayIndex];
// }


// const dateString = "2005-06-04";
// const ngayTrongTuan = thuTrongTuan(dateString);
// console.log(`Ngày ${dateString} là ${ngayTrongTuan}`);

// function gcd(a, b) {
//   a = Math.abs(a);
//   b = Math.abs(b);
//   while (b !== 0) {
//     let temp = b;
//     b = a % b;
//     a = temp;
//   }
//   return a;
// }

// function lcm(a, b) {
//   return Math.abs(a * b) / gcd(a, b);
// }

// console.log(gcd(48, 18));
// console.log(lcm(12, 18));

// function isPrime(num) {
//   if (num < 2) return false;
//   for (let i = 2; i <= Math.sqrt(num); i++) {
//     if (num % i === 0) return false;
//   }
//   return true;
// }

// function getPrimes(n) {
//   let primes = [];
//   let num = 2;
//   while (primes.length < n) {
//     if (isPrime(num)) {
//       primes.push(num);
//     }
//     num++;
//   }
//   return primes;
// }

// let n = parseInt(prompt("Nhập một số nguyên dương: "));
// if (isNaN(n) || n <= 0) {
//   console.log("Vui lòng nhập một số nguyên dương hợp lệ!");
// } else {
//   console.log(getPrimes(n));
// }