let btn = document.querySelectorAll('.box')
let msg = document.querySelector('h2')
let restartBtn = document.querySelector('.restart')
let newGameBtn = document.querySelector('.new')
let winPatterns = [
    [0,1,2],
    [3,4,5],
    [6,7,8],
    [0,3,6],
    [1,4,7],
    [2,5,8],
    [0,4,8],
    [2,4,6]
]
let turn = true
let count = 0

btn.forEach((b)=>{
    b.addEventListener('click',()=>{
    if(turn){
        b.innerText= ('X')
        turn = false
        b.disabled = true
    }
    else{
        b.innerText = ('O')
        turn = true
        b.disabled = true
    }
    count += 1
    let isWinner = checkWinner()  

    if(count == 9 && !isWinner){
        draw()
    }
}) 
}
);

let showWinner = (winner)=>{
    msg.innerText = `The winner is player-${winner}`
    msg.classList.remove("hide");
    newGameBtn.classList.remove('hide')
    disableBoxes()
}
let checkWinner = () =>{
for(let pattern of winPatterns){
    let p1 = btn[pattern[0]].innerText
    let p2 = btn[pattern[1]].innerText 
    let p3 = btn[pattern[2]].innerText 
    if (p1!='' && p2 != '' && p3 != ''){
        if (p1===p2 && p2===p3){
            showWinner(p1)
            return true
        }
    }
}
}
let disableBoxes = () =>{
    for(let box of btn){
        box.disabled = true
    }
}

let draw = ()=>{
    msg.innerText = ' this game is a draw'
    msg.classList.remove("hide")
    newGameBtn.classList.remove("hide")
    restartBtn.classList.add("hide")
    disableBoxes()
}

let enableBoxes = () =>{
    for(let box of btn){
        box.innerText = ''
        box.disabled = false
    }
}

restartBtn.addEventListener('click',()=>{
    enableBoxes()
    msg.classList.add("hide")
    count = 0
    
})
newGameBtn.addEventListener('click',()=>{
    enableBoxes()
    restartBtn.classList.remove("hide")
    newGameBtn.classList.add("hide")
    msg.classList.add("hide")
    count = 0
})