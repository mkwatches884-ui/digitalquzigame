
const readline = require("readline-sync");
const chalk = require("chalk");

let score = 0;

const questions = [
  {
    question: "1. What is the capital of Pakistan?",
    options: ["A. Lahore", "B. Karachi", "C. Islamabad", "D. Quetta"],
    answer: "C"
  },
  {
    question: "2. Which language is used for web development?",
    options: ["A. JavaScript", "B. MS Word", "C. Paint", "D. Excel"],
    answer: "A"
  },
  {
    question: "3. What is 10 + 5?",
    options: ["A. 12", "B. 15", "C. 20", "D. 25"],
    answer: "B"
  },
  {
    question: "4. Which planet is called the Red Planet?",
    options: ["A. Earth", "B. Venus", "C. Mars", "D. Jupiter"],
    answer: "C"
  },
  {
    question: "5. Which keyword declares a constant?",
    options: ["A. let", "B. var", "C. const", "D. int"],
    answer: "C"
  },
  {
    question: "6. How many days are in a week?",
    options: ["A. 5", "B. 6", "C. 7", "D. 8"],
    answer: "C"
  },
  {
    question: "7. Which symbol is used for comments?",
    options: ["A. //", "B. **", "C. ##", "D. $$"],
    answer: "A"
  },
  {
    question: "8. Which number is even?",
    options: ["A. 3", "B. 5", "C. 7", "D. 8"],
    answer: "D"
  },
  {
    question: "9. Which company created JavaScript?",
    options: ["A. Google", "B. Netscape", "C. Apple", "D. IBM"],
    answer: "B"
  },
  {
    question: "10. Which prints output in JavaScript?",
    options: ["A. console.log()", "B. echo()", "C. write()", "D. show()"],
    answer: "A"
  }
];

console.log(chalk.blue.bold("\n===== DIGITAL QUIZ GAME ====="));
console.log(chalk.yellow("Answer questions using A, B, C, or D.\n"));

for (let i = 0; i < questions.length; i++) {

  console.log(chalk.white.bold(questions[i].question));

  questions[i].options.forEach(option => {
    console.log(option);
  });

  let userAnswer;

  do {
    userAnswer = readline.question("Your answer: ").toUpperCase();

    if (!["A", "B", "C", "D"].includes(userAnswer)) {
      console.log(chalk.red("Please enter A, B, C, or D."));
    }
  } while (!["A", "B", "C", "D"].includes(userAnswer));

  if (userAnswer === questions[i].answer) {
    console.log(chalk.green("Correct Answer!\n"));
    score++;
  } else {
    console.log(chalk.red("Wrong Answer!"));
    console.log(chalk.yellow("Correct answer: " + questions[i].answer + "\n"));
  }
}

let percentage = (score / questions.length) * 100;

console.log(chalk.blue.bold("\n===== QUIZ RESULT ====="));
console.log("Total Questions: " + questions.length);
console.log(chalk.green("Correct Answers: " + score));
console.log(chalk.red("Wrong Answers: " + (questions.length - score)));
console.log(chalk.yellow("Percentage: " + percentage + "%"));

if (score >= 8) {
  console.log(chalk.green.bold("Excellent! Great job!"));
} else if (score >= 5) {
  console.log(chalk.yellow.bold("Good effort! Keep practicing."));
} else {
  console.log(chalk.red.bold("Keep learning and try again!"));
}

console.log(chalk.blue.bold("\nThank you for playing!\n"));

