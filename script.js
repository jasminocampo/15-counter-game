const screens={home:document.getElementById("home-screen"),instructions:document.getElementById("instructions-screen"),turn:document.getElementById("turn-screen"),game:document.getElementById("game-screen")};
const flowerPile=document.getElementById("flower-pile"),remainingText=document.getElementById("remaining"),statusText=document.getElementById("status"),turnBadge=document.getElementById("turn-badge"),resultPanel=document.getElementById("result-panel"),resultTitle=document.getElementById("result-title"),resultMessage=document.getElementById("result-message"),resultMath=document.getElementById("result-math"),strategyHint=document.getElementById("strategy-hint"),strategyDetails=document.getElementById("strategy-details"),strategyToggle=document.getElementById("strategy-toggle");
const pickButtons=[...document.querySelectorAll(".pick-button")],STARTING_FLOWERS=15;
let flowers=STARTING_FLOWERS,gameOver=false,computerTurn=false,computerTimer=null;

function showScreen(name){Object.values(screens).forEach(s=>s.hidden=true);screens[name].hidden=false;}
function setTurn(isComputer){computerTurn=isComputer;turnBadge.textContent=isComputer?"Computer's turn":"Your turn";turnBadge.classList.toggle("computer",isComputer);}
function renderFlowers(){
 remainingText.textContent=flowers;flowerPile.replaceChildren();
 for(let i=0;i<flowers;i++){const f=document.createElement("span");f.className="flower";f.textContent=["🌸","🌼","🌷"][i%3];f.setAttribute("aria-hidden","true");flowerPile.appendChild(f);}
 flowerPile.setAttribute("aria-label",`${flowers} flowers remaining`);
}
function updateButtons(){pickButtons.forEach(b=>{const n=Number(b.dataset.take);b.disabled=gameOver||computerTurn||n>flowers;});}
function updateHint(){
 const r=flowers%4;
 if(flowers===0)strategyHint.textContent="The garden is empty. The game is complete!";
 else if(r!==0)strategyHint.textContent=`Strategy hint: picking ${r} flower${r===1?"":"s"} would leave ${flowers-r}, a multiple of 4.`;
 else strategyHint.textContent=`There are ${flowers} flowers, a multiple of 4. No single pick can leave another multiple of 4, so choose carefully.`;
}
function updateDisplay(){renderFlowers();updateHint();updateButtons();}
function startGame(playerStarts){
 if(computerTimer)clearTimeout(computerTimer);computerTimer=null;
 flowers=STARTING_FLOWERS;gameOver=false;resultPanel.hidden=true;strategyDetails.hidden=true;strategyToggle.setAttribute("aria-expanded","false");strategyToggle.textContent="Why does this work?";
 showScreen("game");setTurn(!playerStarts);updateDisplay();
 if(playerStarts)statusText.textContent="Your turn! Pick 1, 2, or 3 flowers.";
 else{statusText.textContent="The computer is choosing its flowers...";updateButtons();computerTimer=setTimeout(computerMove,850);}
}
function playerMove(amount){
 if(gameOver||computerTurn||!Number.isInteger(amount)||amount<1||amount>3||amount>flowers)return;
 flowers-=amount;statusText.textContent=`You picked ${amount} flower${amount===1?"":"s"}.`;updateDisplay();
 if(flowers===0){finishGame(true);return;}
 setTurn(true);statusText.textContent="The computer is choosing its flowers...";updateButtons();computerTimer=setTimeout(computerMove,850);
}
function chooseComputerMove(){const r=flowers%4;return r===0?1:r;}
function computerMove(){
 computerTimer=null;if(gameOver||!computerTurn||flowers<=0)return;
 const amount=Math.min(chooseComputerMove(),3,flowers);flowers-=amount;updateDisplay();
 if(flowers===0){statusText.textContent=`The computer picked ${amount} flower${amount===1?"":"s"}.`;finishGame(false);return;}
 setTurn(false);statusText.textContent=`Computer picked ${amount} flower${amount===1?"":"s"}. Your turn!`;updateButtons();
}
function finishGame(playerWon){
 gameOver=true;setTurn(false);updateButtons();resultPanel.hidden=false;
 if(playerWon){resultTitle.textContent="You Made the Garden Bloom!";resultMessage.textContent="You picked the last flower. You win!";}
 else{resultTitle.textContent="The Computer Picked the Last Flower";resultMessage.textContent="The computer wins this round. Try the number pattern in your next game!";}
 resultMath.textContent="Math reminder: with 1, 2, or 3 picks per turn, try to leave 12, 8, 4, then 0 flowers for the other player. Pair each opponent move with a move that makes 4.";
 statusText.textContent="The game is over!";resultPanel.scrollIntoView({behavior:"smooth",block:"nearest"});
}
document.getElementById("how-to-play").addEventListener("click",()=>showScreen("instructions"));
document.getElementById("play-button").addEventListener("click",()=>showScreen("turn"));
document.getElementById("back-home").addEventListener("click",()=>showScreen("home"));
document.getElementById("play-now").addEventListener("click",()=>showScreen("turn"));
document.getElementById("turn-back").addEventListener("click",()=>showScreen("instructions"));
document.getElementById("player-first").addEventListener("click",()=>startGame(true));
document.getElementById("computer-first").addEventListener("click",()=>startGame(false));
document.getElementById("restart").addEventListener("click",()=>showScreen("turn"));
document.getElementById("home-button").addEventListener("click",()=>{if(computerTimer)clearTimeout(computerTimer);computerTimer=null;gameOver=true;showScreen("home");});
pickButtons.forEach(b=>b.addEventListener("click",()=>playerMove(Number(b.dataset.take))));
strategyToggle.addEventListener("click",()=>{const opening=strategyDetails.hidden;strategyDetails.hidden=!opening;strategyToggle.setAttribute("aria-expanded",String(opening));strategyToggle.textContent=opening?"Hide explanation":"Why does this work?";});
showScreen("home");renderFlowers();updateHint();updateButtons();
