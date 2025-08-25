function makeBubble(){
let clutter=""



for( let i =1;i<=105;i++){
    let rn = Math.floor(Math.random()*10)
    
    clutter +=`<div class="bubble">${rn}</div>`;
}
document.querySelector("#pbtm").innerHTML=clutter;
}
//The above code is for creation of bubble
//The following code is for run the timer 
var Timer = 60;
function runTimer(){
    let timerinterval=setInterval(function () {
        if(Timer>0){
        Timer--;
    
        document.querySelector('#TimerValue').textContent=Timer;
        }
        else{
            clearInterval(timerinterval);
        }
    },1000);

}
function getNewHit(){
    let rn = Math.floor(Math.random()*10);
    document.querySelector("#hitval").textContent = rn;
}
var Score =0;
function increaseScore(){
    Score+=1;
    document.querySelector("#scoreval").textContent = Score;
}
//event bubbling: jispe click 
getNewHit();
runTimer();
makeBubble();
increaseScore();
