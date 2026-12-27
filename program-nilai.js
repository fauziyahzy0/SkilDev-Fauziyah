function cekGrade(nilai) {
    let grade;
    if (nilai >= 80) {
        grade = "A";
    } else if (nilai >= 70) {
        grade = "B";
    } else if (nilai >= 60) {
        grade = "C";
    } else {
        grade = "D";
    }
    return grade;
}


const daftarNilai = [50, 60, 70, 80, 90, 100];

for (let i = 0; i < daftarNilai.length; i++) {
    const nilai = daftarNilai[i];

    console.log(`Nilai: ${nilai} -> Grade: ${cekGrade(nilai)}`);
}