const c = document.getElementById('btn');
var i = document.getElementById("img-coin");
const handelClick=()=>{
    const result = Math.random() < 0.5 ? "Heads" : "Tails";
    document.querySelector("#result").textContent = result;
    if (result === "Heads"){
    i.src ="./resources/heads.svg";
    }
    else{
    i.src ="./resources/tails.svg";
    }
}
c.addEventListener('click',handelClick);