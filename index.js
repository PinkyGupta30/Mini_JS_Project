const form = document.querySelector("form");
const fruits = document.querySelector(".fruits");

form.addEventListener("submit", function (event) {
    event.preventDefault();

    const fruitToAdd = document.getElementById("fruit-to-add");

    const li = document.createElement("li");
    li.className = "fruit";
    li.appendChild(document.createTextNode(fruitToAdd.value));

    const deleteBtn = document.createElement("button");
    deleteBtn.className = "delete-btn";
    deleteBtn.textContent = "x";

    deleteBtn.onClick = function () {
        fruits.removeChild(li);
    };
    const editBtn = document.createElement("button");
    editBtn.className = "edit-btn";
    editBtn.textContent = "Edit";

    li.appendChild(deleteBtn);
    li.appendChild(editBtn);

    fruits.appendChild(li);

    fruitToAdd.value = "";

    const deleteButtons = document.querySelectorAll(".delete-btn");

    deleteButtons.forEach(function (btn) {
        btn.addEventListener("click", function (e) {
            const li = e.target.parentElement;
            li.remove();
        });       
    });
});