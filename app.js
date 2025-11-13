let input = document.getElementById("input-field");
let btn = document.querySelector(".btn");
let list = document.querySelector(".list-item");


btn.addEventListener("click", () => {
  if (input.value === "") {
    alert("Please enter a task!");
  } else {
    let li = document.createElement("li");
    li.textContent = "☐ " + input.value;

    
    let span = document.createElement("span");
    span.textContent = " ❌";
    span.style.float = "right";
    span.style.cursor = "pointer";

    li.appendChild(span);
    list.appendChild(li);
    input.value = "";

    
    li.addEventListener("click", () => {
      li.classList.toggle("checked");
    });

    
    span.addEventListener("click", () => {
      li.remove();
    });
  }
});
