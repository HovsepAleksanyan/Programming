const item = document.getElementById("label");
const item2 = document.querySelector("#label");
const input = document.getElementById("input");

console.log(item);

console.log(item2);

function fun(e) {
    item.innerHTML = e.target.value
}

input.addEventListener("keyup", (evt) => {item.innerHTML = evt.target.value})


