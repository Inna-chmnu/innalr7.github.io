const answers = [
  "Можливо так, а можливо і ні",
  "Треба подумати",
  "Запитайте пізніше",
  "Більше так ніж ні",
  "Більше ні ніж так"
];

document.body.innerHTML = `
<div class="magic">
  <div class="error"></div>
  <input class="inna" placeholder="Чекаю питання!!!" maxlength="80">
  <div class="magicball">
    <img src="img/magic.jpg" alt="magic ball" class="ball">
    <p class="answer"></p>
  </div>
</div>
`;

const input = document.querySelector(".inna");      
const ball = document.querySelector(".ball");        
const answer = document.querySelector(".answer");    
const error = document.querySelector(".error");     

function magicInna() {
  error.textContent = "";  
  const text = input.value.trim();  

  if (!text) {
  alert("Ви не задали питання!")  
  }
  if (!text.endsWith("?")) {
    alert("Питання має закінчуватись знаком ?")
  }

  ball.classList.add("shake");    
  answer.classList.remove("show");  

  setTimeout(() => {
    const random = Math.floor(Math.random() * answers.length); 
    answer.textContent = answers[random];                     
    ball.classList.remove("shake");                            
    answer.classList.add("show");                             
  }, 500);
}

ball.addEventListener("click", magicInna); 
input.addEventListener("keydown", e => {   
  if (e.key === "Enter") magicInna();
});