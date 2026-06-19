const quizData = [
{
question:"Which language is used for web page structure?",
options:["Python","HTML","Java","C++"],
answer:"HTML"
},
{
question:"Which language is used for styling?",
options:["CSS","Java","C","PHP"],
answer:"CSS"
},
{
question:"Which language is used for interactivity?",
options:["Python","JavaScript","SQL","C"],
answer:"JavaScript"
}
];

let currentQuestion = 0;
let score = 0;

const questionEl = document.getElementById("question");
const optionsEl = document.getElementById("options");
const nextBtn = document.getElementById("nextBtn");
const scoreEl = document.getElementById("score");

function loadQuestion(){

    const q = quizData[currentQuestion];

    questionEl.textContent = q.question;

    optionsEl.innerHTML = "";

    q.options.forEach(option => {

        const btn = document.createElement("button");

        btn.textContent = option;
        btn.classList.add("option");

        btn.onclick = () => {

            if(option === q.answer){
                score++;
            }

            nextBtn.style.display = "inline-block";

            document.querySelectorAll(".option")
            .forEach(b => b.disabled = true);
        };

        optionsEl.appendChild(btn);
    });

    nextBtn.style.display = "none";
}

nextBtn.addEventListener("click",()=>{

    currentQuestion++;

    if(currentQuestion < quizData.length){
        loadQuestion();
    }
    else{
        document.getElementById("quiz-box").innerHTML =
        `<h2>Quiz Completed!</h2>
        <p>Your Score: ${score}/${quizData.length}</p>`;
    }
});

loadQuestion();