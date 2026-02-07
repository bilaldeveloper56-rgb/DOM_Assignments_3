// Task_1
let image = document.getElementById("img");
let attr = image.getAttribute("src")
console.log(attr);

// Task_2
let imgchange = document.getElementById("imgchange");
let changeimgbtn = document.getElementById("changeimgbtn")
changeimgbtn.addEventListener("click", () => {
imgchange.setAttribute("src", "image/Screenshot 2026-01-09 122232.png")
})
// Task_3
let input = document.getElementById("input")
input.placeholder = "Enter your name"

// task_4
let disableinput = document.getElementById("disableinput")
let enableattribute = document.getElementById("enableattribute")
enableattribute.addEventListener("click",()=>{
disableinput.removeAttribute("disabled")
// disableinput.remove(disableinput)
})

// Task_5
let para = document.getElementById("para")
let hasclass = para.hasAttribute("class")
console.log(hasclass);

// Task_6
let link = document.getElementById("myLink");
let button = document.getElementById("changeLinkBtn");
button.addEventListener("click", function () {
  link.setAttribute("href", "https://www.github.com");
  link.innerText = "Visit GitHub";
});

