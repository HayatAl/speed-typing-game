const RANDOM_QUOTE_API_URL = "http://api.quotable.io/random";
let quoteDisplayElement = document.getElementById('quoiteDisply');
let quoteInputElement=document.getElementById('quoiteInput');
let timer=document.getElementById('timer');


quoteInputElement.addEventListener('input',()=>{
    const arrayQuote = quoteDisplayElement.querySelectorAll('span');
    const arrayValue = quoteInputElement.value.split('');
     let correct=true; 

    arrayQuote.forEach((charcterSpan,index)=>{
        const character =arrayValue[index];
        if(character == null ){
            charcterSpan.classList.remove('correct');
            charcterSpan.classList.remove('incorrect');
            correct = false;
        }
        else if(character === charcterSpan.innerText){
            charcterSpan.classList.add('correct');
            charcterSpan.classList.remove('incorrect');
        }else{
            charcterSpan.classList.remove('correct');
            charcterSpan.classList.add('incorrect');
            correct = false;
        }
    })
    if (correct) renderNewQuote();
})




function getRandomQuote() {
    return fetch(RANDOM_QUOTE_API_URL)
        .then(res => res.json())
        .then(data => data.content);
}

async function renderNewQuote() {
    try {
        const quote = await getRandomQuote();
        quoteDisplayElement.innerHTML = "";
        quote.split('').forEach(charact =>{
            const characterSpan = document.createElement('span');
            characterSpan.innerText= charact;
            quoteDisplayElement.appendChild(characterSpan);
        })
        quoteInputElement.value = null;
        startTimer();
       
    } catch (error) {
        console.error("Error fetching the quote:", error);
    }
}

let startTime;
function startTimer (){
    timer.innerText=0;
    startTime =new Date();
    setInterval(()=>{
timer.innerText =getTimerTime();
    },1000)
}

function getTimerTime(){
    return Math.floor((new Date -startTime )/1000);
}
renderNewQuote();
