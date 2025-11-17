let first=null;
let second=null;
let lock=false;
let moves=0
let count=0
function display(){
    document.getElementById("movecount").textContent=moves
    document.getElementById("scorecount").textContent=count
}

function nochange(){
    first=null
    second=null
}

function flip(){
    let a=first.getAttribute("list")
    let b=second.getAttribute("list")
    if(a==b){
        nochange()
        count+=10;
        moves++
        
    }
    else{
        lock=true;
        moves++
        setTimeout(()=>{
          first.textContent="?"
        second.textContent="?"
        nochange()
        lock=false
        },800)
    }
    display()
}

let boxes=document.querySelectorAll(".box")
boxes.forEach((card)=>{
    card.addEventListener("click",()=>{
        card.textContent=card.getAttribute("list")
        if(first==null){
            first=card
        }
        else{
            second=card
            flip()
        }
    })
})


function shuffle()
{
    let container = document.querySelector(".container");
    let arr = Array.from(container.children);
    arr.sort(() => Math.random() - 0.5);
    arr.forEach(card => {
           card.textContent = "?";  
           container.appendChild(card);
  
});
}

let reset=document.getElementById("resetbtn")
reset.addEventListener("click",()=>{
    moves = 0;   
    count = 0;   
    display()
    shuffle()
})

















// shuffle();

// shuffle function
// function shuffle() {
//     let container = document.querySelector(".container");
//     let arr = Array.from(container.children);

//     arr.sort(() => Math.random() - 0.5);

//     arr.forEach(card => {
//         card.textContent = "?";  // hide emojis
//         container.appendChild(card);
//     });
// }
