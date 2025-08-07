let n = parseInt(prompt("masukan jumlah angka yang kamu :"));
let angka = [];

for (let i = 0; i < n; i++) {
  let input = parseInt(prompt("Masukkan angka kamu yang ke-" + (i + 1) + ":"));
  angka.push(input);
}

for (let i = 1; i <= n; i++) {
  if (i % 3 === 0 && i % 5 === 0) {
    console.log("kelipatan 15");
  } else if (i % 3 === 0) {
    console.log("kelipatan 3 ");
  } else if (i % 5 === 0) {
    console.log("kelipatan 5");
  } else {
    console.log(i);
  }
}
