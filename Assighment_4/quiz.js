
const quizQuestions = [
  {
    question: "What does HTML stand for?",
    answer: "hypertext markup language"
  },
  {
    question: "What does CSS stand for?",
    answer: "cascading style sheets"
  },
  {
    question: "Which HTML tag is used for the largest heading?",
    answer: "h1"
  },
  {
    question: "What property is used in CSS to change the background color?",
    answer: "background-color"
  },
  {
    question: "What does JS stand for?",
    answer: "javascript"
  },
  {
    question: "Which symbol is used to declare a variable in modern JavaScript?",
    answer: "let"
  },
  {
    question: "What is the correct HTML tag for inserting a line break?",
    answer: "br"
  },
  {
    question: "Which CSS property controls the text size?",
    answer: "font-size"
  }
];


function runQuiz() {
  
  let score = 0;
  
  console.log("🎯 Welcome to the JavaScript Quiz Game!");
  console.log("Answer each question to test your knowledge.\n");
  

  for (let i = 0; i < quizQuestions.length; i++) {
   
    const currentQuestion = quizQuestions[i].question;
    const correctAnswer = quizQuestions[i].answer;
    
    
    const userAnswer = prompt(`Question ${i + 1}/${quizQuestions.length}: ${currentQuestion}`);
    

    if (userAnswer === null) {
      alert("Quiz cancelled. Come back anytime!");
      console.log("Quiz was cancelled by the user.");
      return;
    }
   
    const normalizedAnswer = userAnswer.toLowerCase().trim();
    
    
    if (normalizedAnswer === correctAnswer) {
      score++;
      alert("✅ Correct! Well done.");
      console.log(`✅ Question ${i + 1}: Correct`);
    } else {
      alert(`❌ Incorrect. The correct answer is: ${correctAnswer}`);
      console.log(`❌ Question ${i + 1}: Incorrect - Correct answer: ${correctAnswer}`);
    }
  }
  
 
  const finalMessage = `Quiz Complete! 🎉\n\nYour final score: ${score}/${quizQuestions.length}\n\nPercentage: ${Math.round((score / quizQuestions.length) * 100)}%`;
  
  alert(finalMessage);
  console.log("\n" + "=".repeat(40));
  console.log(finalMessage);
  console.log("=".repeat(40));
  
  
  if (score === quizQuestions.length) {
    console.log("🏆 Perfect score! You're a master!");
  } else if (score >= quizQuestions.length * 0.7) {
    console.log("👏 Great job! You did well!");
  } else if (score >= quizQuestions.length * 0.5) {
    console.log("👍 Good effort! Keep learning!");
  } else {
    console.log("📚 Keep practicing! You'll improve!");
  }
}


console.log("To start the quiz, type: runQuiz()");
console.log("Then press Enter and answer each question.\n");

