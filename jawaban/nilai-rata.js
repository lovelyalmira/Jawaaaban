let n = parseInt(prompt("masukan jumlah mata pelajaran kamu :"));
let angka = [];

for (let i = 0; i < n; i++) {
  let input = parseInt(prompt("Masukkan pelajaran ke-" + (i + 1) + ":"));
  angka.push(input);
}

let maksimum = angka[0];

for (let i = 1; i < angka.length; i++) {
  if (angka[i] > maksimum) {
    maksimum = angka[i];
  }
}

console.log("Nilai maksimum adalah " + maksimum);
