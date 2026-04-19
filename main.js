
function calculateResult() {
    let total = 0;
    let pass = true;

    for (let i = 1; i <= 5; i++) {
        let marks = +prompt("Enter marks of subject " + i);

        total = total + marks;

        if (marks < 40) {
            pass = false;
        }
    }

    let percentage = (total / 500) * 100;
    let grade;

    if (pass && percentage >= 80) {
        grade = "A+";
    } else if (pass && percentage >= 70 && percentage < 80) {
        grade = "A";
    } else if (pass && percentage >= 60 && percentage < 70) {
        grade = "B";
    } else if (pass && percentage >= 50 && percentage < 60) {
        grade = "C";
    } else {
        grade = "Fail";
    }

    console.log("Total Marks:", total);
    console.log("Percentage:", percentage.toFixed(2) + "%");
    console.log("Grade:", grade);
}

calculateResult();