const cells = document.querySelectorAll(".cell");
const status = document.getElementById("status");
const restart = document.getElementById("restart");

let currentPlayer = "X";
let gameActive = true;

const winPatterns = [
    [0,1,2],
    [3,4,5],
    [6,7,8],
    [0,3,6],
    [1,4,7],
    [2,5,8],
    [0,4,8],
    [2,4,6]
];

cells.forEach((cell,index)=>{
    cell.addEventListener("click",()=>play(index));
});

function play(index){

    if(cells[index].textContent!="" || !gameActive)
        return;

    cells[index].textContent=currentPlayer;

    if(checkWinner()){
        status.textContent="Player "+currentPlayer+" Wins!";
        gameActive=false;
        return;
    }

    if(checkDraw()){
        status.textContent="Match Draw!";
        gameActive=false;
        return;
    }

    currentPlayer=currentPlayer=="X"?"O":"X";
    status.textContent="Player "+currentPlayer+" Turn";
}

function checkWinner(){

    for(let pattern of winPatterns){

        let a=pattern[0];
        let b=pattern[1];
        let c=pattern[2];

        if(
            cells[a].textContent!="" &&
            cells[a].textContent==cells[b].textContent &&
            cells[b].textContent==cells[c].textContent
        ){
            return true;
        }
    }

    return false;
}

function checkDraw(){

    for(let cell of cells){
        if(cell.textContent=="")
            return false;
    }

    return true;
}

restart.addEventListener("click",()=>{

    cells.forEach(cell=>{
        cell.textContent="";
    });

    currentPlayer="X";
    gameActive=true;
    status.textContent="Player X Turn";
});