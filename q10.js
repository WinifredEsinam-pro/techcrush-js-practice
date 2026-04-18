function summarizeStudent(students) {
  function gradeScore(score) {
    if (score >= 70 && score <= 100) return 'A';
    else if (score >= 60) return 'B';
    else if (score >= 50) return 'C';
    else if (score >= 40) return 'D';
    else return 'F';
  }

  let result = [];

  for (let i = 0; i < students.length; i++) {
    let student = students[i];
    let summary = student.name + " scored " + student.score + " — Grade: " + gradeScore(student.score);
    result.push(summary);
  }

  return result;
}

const students = [
  { name: "Amara", score: 88 },
  { name: "Esinam", score: 93 }
];

console.log(summarizeStudent(students));