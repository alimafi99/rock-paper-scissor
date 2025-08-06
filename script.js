let HumanScore = 0;
let ComputerScore = 0;
function getComputerChoice() {
    let x = Math.floor(Math.random() * 3);
    if (x == 0) {
        return "rock";
    } 
    else if (x == 1) {
        return "paper"
    }
    else {
        return "scissor"
    }
}
function getHumanChoice() {
    let y = prompt(" give me your choice : ");
    return hc = y.toLowerCase();
}

