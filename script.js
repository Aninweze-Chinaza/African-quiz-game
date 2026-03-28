//DOM Elements
const startScreen = document.getElementById("start-screen");
const quizScreen = document.getElementById("quiz-screen");
const resultScreen = document.getElementById("result-screen");
const startButton = document.getElementById("start-btn");
const questionText = document.getElementById("question-text");
const answersContainer = document.getElementById("answers-container");
const currentQuestionSpan = document.getElementById("current-question");
const totalQuestionsSpan = document.getElementById("total-questions");
const scoreSpan = document.getElementById("score");
const finalScoreSpan = document.getElementById("final-score");
const maxScoreSpan = document.getElementById("max-score");
const resultMessage = document.getElementById("result-message");
const restartButton = document.getElementById("restart-btn");
const progressBar = document.getElementById("progress");

const quizQuestions = [
    
       
    {
         question: "Which is the largest country in Africa by land area?",
        answers: [
            { text: "Nigeria", correct: false},
            { text: "Algeria", correct: true},
            { text: "Egypt", correct: false},
            { text: "Sudan", correct: false},
        ],
    },
       
      {
          question: "Which river is the longest in Africa?",
        answers: [
            { text: "Congo River", correct: false},
            { text: "Niger River", correct: false},
            { text: "Nile River", correct: true},
            { text: "Zambezi River", correct: false},
        ],
      },
       {
         question: "Which African country is known as the 'Giant of Africa'?",
        answers: [
            { text: "Nigeria", correct: true},
            { text: "Kenya", correct: false},
            { text: "Ghana", correct: false},
            { text: "South African", correct: false},
        ],
       },
       {
         question: "In which African country are the pyramids of Giza located?",
        answers: [
            { text: "Morocco", correct: false},
            { text: "Egypt", correct: true},
            { text: "Sudan", correct: false},
            { text: "Tunisia", correct: false},
        ],
       },
       {
         question: "Which African country has Cape Town as one of its major cities?",
        answers: [
            { text: "Namibia", correct: false},
            { text: "Botswana", correct: false},
            { text: "Zimbabwe", correct: false},
            { text: "South African", correct: true},
        ],
       },
        
       {
         question: "What is the capital of Kenya?",
        answers: [
            { text: "Lagos", correct: false},
            { text: "Nairobi", correct: true},
            { text: "Kampala", correct: false},
            { text: "Kigali", correct: false},
        ],
       },
      {
        question: "Which African country is famous for Mount Kilimanjaro?",
        answers: [
            {text: "Kenya", correct: false},
            {text: "Ethiopia", correct: false},
            {text: "Tanzania", correct: true},
            {text: "Uganda", correct: false},
        ],
      },
      {
        question: "Which desert is the largest in Africa?",
        answers: [
            {text: "Kalahari Desert", correct: false},
            {text: "Namib Desert", correct: false},
            {text: "Sahara Desert", correct: true},
            {text: "Gobi Desert", correct: false},
        ],
      },
      {
        question: "Which African country uses the currency 'Rand'?",
        answers: [
            {text: "Ghana", correct: false},
            {text: "South African", correct: true},
            {text: "Namibia", correct:false},
            {text: "Zambia", correct: false},
        ],
      },
      {
        question: "Which African country is known for the Serengeti National Park?",
        answers: [
            {text: "Tanzania", correct: true},
            {text: "Nigeria", correct: false},
            {text: "Egypt", correct: false},
            {text: "Algeria", correct: false},
        ],
      },
      {
        question: "What is the capital of Ghana?",
        answers: [
            {text: "Accra", correct: true},
            {text: "Kumasi", correct: false},
            {text: "Abuja", correct: false},
            {text: "Dakar", correct: false},
        ],
      },
      {
        question: "Which African country hosted the 2010 FIFA World Cup?",
        answers: [
            {text: "Egypt", correct: false},
            {text: "Morocco", correct: false},
            {text: "South African", correct: true},
            {text: "Nigeria", correct: false},
        ],
      },
      {
        question: "Which African country is known for the pyramids of Meroë?",
        answers: [
            {text: "Sudan", correct: true},
            {text: "Egypt", correct: false},
            {text: "Libya", correct: false},
            {text: "Tunisia", correct: false},
        ],
      },
      {
        question: "Which ocean lies to the east of Africa?",
        answers: [
            {text: "Atlantic Ocean", correct: false},
            {text: "Indian Ocean", correct: true},
            {text: "Pacific Ocean", correct: false},
            {text: "Arctic Ocean", correct: false},
        ],
      },
      {
        question: "What is the capital of Ethiopia?",
        answers: [
            {text: "Addis Ababa", correct: true},
            {text: "Mogadishu", correct: false},
            {text: "Khartoum", correct: false},
            {text: "Nairobi", correct: false},
        ],
      },
      {
        question: "Which African country is famous for Victoria Falls?",
        answers: [
            {text: "Zambia and Zimbabwe", correct: true},
            {text: "Kenya and Uganda", correct: false},
            {text: "Nigeria and Ghana", correct: false},
            {text: "Egypt and Sudan", correct:false},
        ],
      },
      {
        question: "Which African country has the city of Casablanca?",
        answers: [
            {text: "Morocco", correct: true},
            {text: "Tunisia", correct: false},
            {text: "Algeria", correct: false},
            {text: "Libya", correct: false},
        ],
      },
      {
        question: "Which African country is known for the Maasai tribe?",
        answers: [
            {text: "Algeria and Morocco", correct: false},
            {text: "Egypt and Sudan", correct: false},
            {text: "Nigeria and Ghana", correct: false},
            {text: "Kenya and Tanzania", correct: true},
        ],
      },
      {
        question: "What is the capital of Uganda?",
        answers: [
            {text: "Juba", correct: false},
            {text: "Kampala", correct: true},
            {text: "Kigali", correct: false},
            {text: "Nairobi", correct: false},
        ],
      },
      {
        question: "Which African country is famous for ancient Timbuktu?",
        answers: [
            {text: "Mali", correct: true},
            {text: "Niger", correct: false},
            {text: "Chad", correct: false},
            {text: "Senegal", correct: false},
        ],
      },
      {
        question: "Which African country has the largest population?",
        answers: [
            {text: "South African", correct: false},
            {text: "Ethiopia", correct: false},
            {text: "Nigeria", correct: true},
            {text: "Egypt", correct: false},
        ],
      },
      {
        question: "Which African country is known as the Land of a Thousand Hills?",
        answers: [
            {text: "Rwanda", correct: true},
            {text: "Burundi", correct: false},
            {text: "Uganda", correct: false},
            {text: "Kenya", correct: false},
        ],
      },
      {
        question: "What is the capital of Senegal?",
        answers: [
            {text: "Bamako", correct: false},
            {text: "Conakry", correct: false},
            {text: "Dakar", correct: true},
            {text: "Banjul", correct: false},
        ],
      },
      {
        question: "Which African country is famous for the Okavango Delta?",
        answers: [
            {text: "Botswana", correct: true},
            {text: "Namibia", correct: false},
            {text: "Angola", correct: false},
            {text: "Zambia", correct: false},
        ],
      },
      {
        question: "Which African country has the Blue Nile River?",
        answers: [
            {text: "Sudan", correct: false},
            {text: "Ethiopia", correct: true},
            {text: "Egypt", correct: false},
            {text: "Chad", correct: false},
        ],
      },
      {
        question: "Which African country is known for Table Mountain?",
        answers: [
            {text: "Morocco", correct: false},
            {text: "Namibia", correct: false},
            {text: "South African", correct: true},
            {text: "Kenya", correct: false},
        ],
      },
      {
        question: "Which African country has the capital city Kigali?",
        answers: [
            {text: "Rwanda", correct: true},
            {text: "Burundi", correct: false},
            {text: "Uganda", correct: false},
            {text: "Tanzania", correct:false},
        ],
      },
      {
        question: "Which African country is famous for the ancient city of Carthage?",
        answers: [
            {text: "Egypt", correct: false},
            {text: "Libya", correct: false},
            {text: "Morocco", correct: false},
            {text: "Tunisia", correct: true},
        ],
      },
      {
        question: "Which African country is known for coffee origin?",
        answers: [
            {text: "Ethiopia", correct: true},
            {text: "Kenya", correct: false},
            {text: "Nigeria", correct: false},
            {text: "Egypt", correct: false},
        ],
      },
      {
        question: "Which African country has the capital Abuja?",
        answers: [
            {text: "Ghana", correct: false},
            {text: "Nigeria", correct: true},
            {text: "Cameroon", correct: false},
            {text: "Niger", correct: false},
        ],
      },
        
    
];
// Quiz state Variables
let currentQuestionIndex = 0;
let score = 0;
let answersDisabled = false;

totalQuestionsSpan.textContent = quizQuestions.length;
maxScoreSpan.textContent = quizQuestions.length;

// Event Listeners

startButton.addEventListener("click", startQuiz);
restartButton.addEventListener("click", restartQuiz);

function startQuiz(){
    // Reset Variables
    currentQuestionIndex = 0;
    score = 0;
    scoreSpan.textContent = score;

    startScreen.classList.remove("active");
    quizScreen.classList.add("active");
    
    showQuestion();
}

function showQuestion(){
    // reset state
    answersDisabled = false;

    const currentQuestion = quizQuestions[currentQuestionIndex];
    currentQuestionSpan.textContent = currentQuestionIndex +1;
    const progressPercent = ((currentQuestionIndex +1) / quizQuestions.length) * 100;
    progressBar.style.width = progressPercent + "%";
    questionText.textContent = currentQuestion.question;
    
    answersContainer.innerHTML = "";

    currentQuestion.answers.forEach(answer => {
        const button = document.createElement("button");
        button.textContent = answer.text;
        button.classList.add("answer-btn");
        // store correct answer in button
        button.dataset.correct = answer.correct;

        button.addEventListener("click",selectAnswer);
        answersContainer.appendChild(button);
    });
}

function selectAnswer(event){
    // optimization check
    if(answersDisabled) return

    answersDisabled = true

    const selectedButton = event.target;
    const isCorrect = selectedButton.dataset.correct === "true";

    // highlight correct and incorrect answers
    Array.from(answersContainer.children).forEach(button => {
        if(button.dataset.correct === "true"){
            button.classList.add("correct")
        }else if(button === selectedButton){
            button.classList.add("incorrect")
        }
    });
    if(isCorrect){
        score++;
        scoreSpan.textContent = score;
    };
    setTimeout(() => {
        currentQuestionIndex ++;

        // CHECK IF THERE ARE MORE QUESTIONS OR IF THE QUIZ IS OVER
        if(currentQuestionIndex < quizQuestions.length){
            showQuestion()
        }
        else{
            showResults()
        }
    },1000);
}

function showResults(){
    quizScreen.classList.remove("active");
    resultScreen.classList.add("active");

    finalScoreSpan.textContent = score;
    const percentage = (score/quizQuestions.length) * 100;

    if(percentage === 100){
        resultMessage.textContent = "Perfect! You're a genius!";
    }else if(percentage >= 80){
        resultMessage.textContent = "Good Job! You know your onions!";
    }else if(percentage >= 60){
        resultMessage.textContent = "Good effort! Keep learning!";
    }else if(percentage >= 40){
        resultMessage.textContent = "Not bad! Try again to improve!";
    }else{
         resultMessage.textContent = "Keep studying! You'll get better!";
    }
}

function restartQuiz(){
    resultScreen.classList.remove("active");
    startQuiz();
}

