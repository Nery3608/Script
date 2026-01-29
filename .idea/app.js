let name = prompt("What is your name?");


if (name === null){
name = "Anonymous WIzard";
}else if (name.trim() === ""){
    name = "Nameless WOnder";
}else{
    name = name.trim();
}

const nameSpan = document.getElementById("studentName");
nameSpan.innerText = name;

let luckyInput = prompt("Pick a lucky number (0-100)");
let luckyNumber = parseInt(luckyInput);

function fixLucky(lucky) {
    if (isNaN(luckyNumber)) {
        return "You don't have enough lucky numbers!!";
    } else {
        return luckyNumber.toString()
    }
}

let luckyOutput = fixLucky();

const luckyNumberSpan = document.getElementById("luckyNumber");
luckyNumberSpan.innerText = luckyOutput;

const facts = [name, luckyOutput];
const luckystatusMessageSpan = document.getElementById("statusMessage");
statusMessageSpan.innerText = facts.toString();