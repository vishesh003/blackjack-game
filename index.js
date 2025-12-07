
let cards=[];
let sum=0;

let message="";
let messageEL=document.getElementById("message-el");
let sumEL=document.querySelector("#sum-el");
let cardEl=document.getElementById("card-el");
let player={
    name:"Vishesh",chips:145
}
let playerEl=document.getElementById("player-el");
playerEl.textContent=player.name+" : $ "+player.chips;
function randomnumber() {
    let rand = Math.floor(Math.random() * 13) + 1;
    if (rand > 10) {
        return 10; // Jack, Queen, King
    } else if (rand === 1) {
        return 11; // Ace
    }
    return rand;
}
function startgame(){
     let firstCard = randomnumber();
    let secondCard = randomnumber();

    cards = [firstCard, secondCard]; // reset cards
    sum = firstCard + secondCard;    // reset sum

    rendergame();
}
function rendergame(){
   
    sumEL.textContent="Sum: "+sum;
    
    cardEl.textContent="cards: ";
    for(let i=0;i<cards.length;i+=1){
        cardEl.textContent+=cards[i]+" ";
    }
if(sum<=20){
    message="do you want to draw a new card?";
}else if(sum===21){
message="wohoo you got blackjack!";}
else {
    message="you are out of the game!";
}
messageEL.textContent=message;
}
function newcard(){
    console.log("drawing a new card from the deck");
    let card=randomnumber();
    cards.push(card);
    sum+=card;
    rendergame();


}