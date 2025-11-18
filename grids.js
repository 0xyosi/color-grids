const container = document.querySelector("#container");
const tryBtn = document.querySelector("#tryBtn")

function CreateRandomColor() {
    const r = Math.floor(Math.random() * 256);
    const g = Math.floor(Math.random() * 256);
    const b = Math.floor(Math.random() * 256);

    return `rgb(${r}, ${g}, ${b})`;

}



function createBoxes(userRequest) {
    container.innerHTML = "";
    const numberOfBoxes = userRequest ? userRequest * userRequest : (10 * 10)
    for (let index = 0; index < numberOfBoxes; index++) {
    const div = document.createElement("div");
    div.classList.add("box");
    

    div.addEventListener("mouseenter", ()=>{
        div.style.backgroundColor = CreateRandomColor()
    })
    container.appendChild(div);

}
}

tryBtn.addEventListener("click", ()=>{
    let userRequest =  parseInt(prompt("Enter a number between 1 to 40"));
    createBoxes(userRequest)

    while (isNaN(userRequest) || userRequest < 1 || userRequest > 40) {
    userRequest= parseInt(prompt("Invalid! Enter a number between 1 and 40:"));
}
})


// createBoxes()