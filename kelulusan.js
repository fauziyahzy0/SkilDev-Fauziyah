const nilai = 120;
if (nilai < 0 || nilai > 100) {
    console.log("Nilai tidak valid.");
} else  {
    if (nilai >= 70){
    console.log("Anda lulus.");
    } else {
        console.log("Anda tidak lulus.");
    }

        let grade;
        if (nilai >= 85) {
            grade = "A";
        } else if (nilai >= 70) {
            grade = "B";
        }  else if (nilai >= 55) {
            grade = "C";
        }else {
            grade = "D";
        }

        console.log("nilai:", nilai);
        console.log ("grade:", grade);
    }