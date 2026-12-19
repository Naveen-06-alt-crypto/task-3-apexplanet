const menuToggle=document.getElementById("menuToggle");
const navLinks=document.getElementById("navLinks");
menuToggle.addEventListener("click",()=>navLinks.classList.toggle("open"));
navLinks.querySelectorAll("a").forEach(link=>link.addEventListener("click",()=>navLinks.classList.remove("open")));

const quiz=[
 {q:"Which language is used to add interactivity to a webpage?",a:["HTML","CSS","JavaScript","SQL"],correct:2},
 {q:"Which CSS feature helps create responsive layouts?",a:["Media queries","Alerts","Loops","Functions"],correct:0},
 {q:"Which browser API can request data from a web server?",a:["fetch()","prompt()","print()","parseInt()"],correct:0}
];
let questionIndex=0,answered=false;
const questionEl=document.getElementById("question"),answersEl=document.getElementById("answers"),feedback=document.getElementById("feedback"),progress=document.getElementById("quizProgress"),nextBtn=document.getElementById("nextQuestion");
function showQuestion(){
 const item=quiz[questionIndex];answered=false;questionEl.textContent=item.q;answersEl.innerHTML="";feedback.textContent="";
 progress.textContent=`Question ${questionIndex+1} of ${quiz.length}`;nextBtn.disabled=true;nextBtn.textContent=questionIndex===quiz.length-1?"Restart quiz":"Next question";
 item.a.forEach((answer,index)=>{const button=document.createElement("button");button.className="answer";button.textContent=answer;button.addEventListener("click",()=>chooseAnswer(index));answersEl.appendChild(button)});
}
function chooseAnswer(index){
 if(answered)return;answered=true;const item=quiz[questionIndex];[...answersEl.children].forEach((button,i)=>{button.disabled=true;if(i===item.correct)button.classList.add("correct");else if(i===index)button.classList.add("wrong")});
 feedback.textContent=index===item.correct?"Correct answer!":"Not quite. The correct answer is "+item.a[item.correct]+".";nextBtn.disabled=false;
}
nextBtn.addEventListener("click",()=>{if(questionIndex===quiz.length-1)questionIndex=0;else questionIndex++;showQuestion()});showQuestion();

const slides=[
 {src:"https://images.unsplash.com/photo-1498050108023-c5249f4df085?auto=format&fit=crop&w=1200&q=80",caption:"Creative workspace"},
 {src:"https://images.unsplash.com/photo-1521737711867-e3b97375f902?auto=format&fit=crop&w=1200&q=80",caption:"Team collaboration"},
 {src:"https://images.unsplash.com/photo-1519389950473-47ba0277781c?auto=format&fit=crop&w=1200&q=80",caption:"Technology and teamwork"}
];
// Replace any unavailable image URL with the next slide using the browser's image fallback.
let slideIndex=0;const image=document.getElementById("carouselImage"),caption=document.getElementById("imageCaption"),dots=document.getElementById("carouselDots");
function renderCarousel(){image.src=slides[slideIndex].src;caption.textContent=slides[slideIndex].caption;dots.innerHTML="";slides.forEach((_,i)=>{const dot=document.createElement("button");dot.className="dot"+(i===slideIndex?" active":"");dot.setAttribute("aria-label",`Show image ${i+1}`);dot.addEventListener("click",()=>{slideIndex=i;renderCarousel()});dots.appendChild(dot)})}
document.getElementById("previousImage").addEventListener("click",()=>{slideIndex=(slideIndex-1+slides.length)%slides.length;renderCarousel()});
document.getElementById("nextImage").addEventListener("click",()=>{slideIndex=(slideIndex+1)%slides.length;renderCarousel()});renderCarousel();
image.addEventListener("error",()=>{image.src="https://images.unsplash.com/photo-1519389950473-47ba0277781c?auto=format&fit=crop&w=1200&q=80"});

document.getElementById("getJoke").addEventListener("click",async()=>{
 const jokeText=document.getElementById("jokeText"),button=document.getElementById("getJoke");
 jokeText.textContent="Loading...";button.disabled=true;
 try{const response=await fetch("https://v2.jokeapi.dev/joke/Programming?type=single");if(!response.ok)throw new Error("API request failed");const data=await response.json();jokeText.textContent=data.joke||"No joke was returned. Please try again."}
 catch(error){jokeText.textContent="Could not load a joke. Check your internet connection and try again."}
 finally{button.disabled=false}
});