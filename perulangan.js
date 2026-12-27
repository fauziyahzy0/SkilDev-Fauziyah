for (let i = 0; i < 10; i++) {
    console.log(i);
}

for (let i = 10; i >=1; i--) {
    console.log(i);
}

for (let i = 1; i <= 20; i++) {
    if (i % 2 === 0) {
        console.log("Bilangan Genap: " + i );
    }
}

let perjumlahan = 0;

for (let i = 1; i <= 10; i++) {
    perjumlahan += i;
}

console.log("Jumlah akhir: " + perjumlahan);