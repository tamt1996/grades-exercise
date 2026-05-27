// ====================================
// JAVASCRIPT EXERCISE
// Student Grade Evaluator
// ====================================

// ====================================
// PART 1 — Grade Validator
// ====================================

function isValidScore(score) {
  // We cannot use only: if (!score)
  // because 0 is falsy in JavaScript, but 0 is still a valid exam score.
  // So we specifically check for null, undefined, and empty string.

  if (score === null || score === undefined || score === "") {
    console.log(`Warning: no score provided.`);
    return false;
  }

  // We use === because it checks both value and type.
  // A string like "85" should NOT be treated as a valid number.
  if (typeof score !== "number") {
    return false;
  }

  return score >= 0 && score <= 100;
}

function getLetterGrade(score, passingScore = 50) {
  if (!isValidScore(score)) {
    return "Invalid";
  }

  if (score >= 90) {
    return "A";
  } else if (score >= 75) {
    return "B";
  } else if (score >= 60) {
    return "C";
  } else if (score >= passingScore) {
    return "D";
  } else {
    return "F";
  }
}

// ====================================
// PART 1.3 — == vs ===
// ====================================

const formScore = "85";

console.log(formScore == 85); // true
console.log(formScore === 85); // false
console.log(isValidScore(formScore)); // false

// == converts values to the same type before comparing.
// === compares both value and type.
// We should use === in validation functions to avoid accepting
// incorrect data types like strings instead of numbers.

// ====================================
// PART 2 — Score Calculators
// ====================================

const calculateAverage = (s1, s2, s3, s4 = 0, count = 3) => {
  // We do not always divide by 4 because when only
  // three scores are provided, s4 becomes 0.
  // Dividing by 4 would incorrectly lower the average.

  return ((s1 + s2 + s3 + s4) / count).toFixed(2);
};

const calculateWeightedScore = (exam, homework, bonus = 0) => {
  const finalScore = exam * 0.6 + homework * 0.4 + bonus;

  return Number(finalScore.toFixed(2));
};

const isEligibleForRetake = (score, attendance) => {
  return score < 60 && attendance >= 75;
};

// ====================================
// PART 3 — Score Processor
// ====================================

const processScore = function(score, callback) {
  if (!isValidScore(score)) {
    console.log(`Error: invalid score.`);
    return null;
  }

  return callback(score);
};

function applyToAll(s1, s2, s3, callback) {
  console.log(`Score ${s1}: ${processScore(s1, callback)}`);
  console.log(`Score ${s2}: ${processScore(s2, callback)}`);
  console.log(`Score ${s3}: ${processScore(s3, callback)}`);
}

// ====================================
// PART 4 — Score Tracker
// ====================================

function createTracker(subjectName, passingScore = 60) {
  let count = 0;
  let total = 0;
  let highest = 0;
  let lowest = 100;

  // This returned function forms a closure.
  // Even after createTracker() finishes,
  // the returned function still remembers and updates
  // count, total, highest, and lowest.

  return function(score) {
    if (!isValidScore(score)) {
      console.log(`[${subjectName}] Error: invalid score, not recorded.`);
      return;
    }

    count++;
    total += score;

    if (score > highest) {
      highest = score;
    }

    if (score < lowest) {
      lowest = score;
    }

    const average = (total / count).toFixed(2);

    const status = score >= passingScore ? "Pass" : "Fail";

    console.log(
      `[${subjectName}] #${count} score: ${score} avg: ${average} high: ${highest} low: ${lowest} → ${status}`
    );
  };
}

// Each tracker has completely separate state.
// mathTracker and englishTracker do not share variables.
// Each closure keeps its own private data in memory.

// ====================================
// BONUS — Final Report
// ====================================

function printStudentReport(name, exam, homework, attendance, bonus) {
  const finalScore = calculateWeightedScore(exam, homework, bonus);

  if (!isValidScore(finalScore)) {
    console.log(`Invalid final score.`);
    return;
  }

  const grade = getLetterGrade(finalScore);

  const retake = isEligibleForRetake(finalScore, attendance)
    ? "Yes"
    : "No";

  console.log(`
====================================
Student:   ${name}
------------------------------------
Exam:       ${exam}    (weight: 60%)
Homework:   ${homework}    (weight: 40%)
Bonus:       ${bonus}    pts
Final score: ${finalScore.toFixed(2)}
Grade:       ${grade}
Attendance:  ${attendance}%
Retake:      ${retake}
====================================
`);
}

// ====================================
// TESTS
// ====================================

console.log(`\n===== PART 1 TESTS =====`);

console.log(isValidScore(85));
console.log(isValidScore(0));
console.log(isValidScore(101));
console.log(isValidScore(-5));
console.log(isValidScore(null));
console.log(isValidScore("85"));

console.log(getLetterGrade(92));
console.log(getLetterGrade(58));
console.log(getLetterGrade(58, 60));
console.log(getLetterGrade(110));

console.log(`\n===== PART 2 TESTS =====`);

console.log(calculateAverage(70, 80, 90));
console.log(calculateAverage(70, 80, 90, 100, 4));

console.log(calculateWeightedScore(80, 90));
console.log(calculateWeightedScore(80, 90, 5));
console.log(calculateWeightedScore(55, 70, 0));

console.log(isEligibleForRetake(45, 80));
console.log(isEligibleForRetake(45, 60));
console.log(isEligibleForRetake(75, 80));

console.log(`\n===== PART 3 TESTS =====`);

console.log(processScore(78, getLetterGrade));

console.log(
  processScore(78, score => score >= 60 ? "Pass" : "Fail")
);

console.log(
  processScore(78, score => Math.round(score * 1.1))
);

console.log(processScore(110, getLetterGrade));

applyToAll(55, 72, 91, getLetterGrade);

applyToAll(
  55,
  72,
  91,
  score => score >= 60 ? "Pass" : "Fail"
);

console.log(`\n===== PART 4 TESTS =====`);

const mathTracker = createTracker("Mathematics");

mathTracker(78);
mathTracker(45);
mathTracker(92);
mathTracker(110);

const englishTracker = createTracker("English", 55);

englishTracker(60);
englishTracker(40);
englishTracker(88);

console.log(`\n===== BONUS TEST =====`);

printStudentReport("Petra Novak", 74, 88, 82, 3);
printStudentReport("John Smith", 45, 60, 78, 2);
