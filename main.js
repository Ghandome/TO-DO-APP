const textInput = document.getElementById("text");
const radioCheck = document.getElementById("radio");
const taskList = document.querySelector(".list");
const allButton = document.querySelector(".all");
const activeButton = document.querySelector(".active");
const completeButton = document.querySelector(".complete");
const clear = document.querySelector(".clear");
const filterButton = [allButton, activeButton, completeButton];
const itemLeft = document.querySelector(".item-left");
const sunIcon = document.querySelector(".sun-icon");
const moonIcon = document.querySelector(".moon-icon");

radioCheck.addEventListener("click", () => {
    const text = textInput.value.trim();
    if (text === "") {
        alert("Please input a to do list");
        return;
    }
    

    const li = document.createElement("li");
li.innerHTML = `<div class="list-item-container">
                <input type="checkbox" class="checkbox" />
                <span class="span-text">${text}</span>
                <div class="cross-container">
                <img src="./Assets/images/icon-cross.svg"  class="cross"/>
                </div>
                </div>`
                taskList.appendChild(li);

textInput.value = "";

const checkbox = li.querySelector(".checkbox");
const spanText = li.querySelector(".span-text");
checkbox.addEventListener("click", () => {
    spanText.classList.toggle("completed", checkbox.checked);

    totalLeft();
    saveTasks();
    
});

const crossContainer = li.querySelector(".cross-container");

crossContainer.addEventListener("click", () => {
    li.remove();
    totalLeft();
    saveTasks();
});
});

clear.addEventListener("click", () => {
   const completedTask = taskList.querySelectorAll("li")

   completedTask.forEach((task) => {
    const spanText = task.querySelector(".span-text");
    if (spanText.classList.contains("completed")) {
        task.remove();
    }
   });
   totalLeft();
   saveTasks();
});


allButton.addEventListener("click", () => {
    const listedList = document.querySelectorAll(".list li");

    listedList.forEach((task) => {
        task.style.display = "block";
    });
    setActiveButton(allButton);
});

activeButton.addEventListener("click", () => {
    const listedList = document.querySelectorAll(".list li");
    listedList.forEach((task) => {
        const checkbox = task.querySelector(".checkbox");
        if(checkbox.checked) {
        task.style.display = "none";
    } else {
        task.style.display = "block";
    }
    });
    setActiveButton(activeButton);
});

completeButton.addEventListener("click", () => {
    const listedList = document.querySelectorAll(".list li");
    listedList.forEach((task) => {
        const checkbox = task.querySelector(".checkbox");
        if (checkbox.checked) {
        task.style.display = "block";
        } else {
            task.style.display = "none";
        }
    });
    setActiveButton(completeButton);
});

function setActiveButton(activeBtn) {
    filterButton.forEach((btn) => {
        btn.classList.remove("active-filter");
    });
    activeBtn.classList.add("active-filter");
}

function totalLeft() {
    const total = taskList.querySelectorAll("li").length;
    const totalCompleted = taskList.querySelectorAll("li .completed").length;
    itemLeft.textContent = `${total - totalCompleted} items left`;
}


const body = document.body
const currentTheme = localStorage.getItem("theme");

if (currentTheme === "light") {
    sunIcon.style.display = "none";
    moonIcon.style.display = "block";
    body.classList.add("light-theme");
    body.classList.remove("dark-theme");
} else {
    sunIcon.style.display = "block";
    moonIcon.style.display = "none";
    body.classList.remove("light-theme");
    body.classList.add("dark-theme");
}

sunIcon.addEventListener("click", () => {
    moonIcon.style.display = "block";
    sunIcon.style.display = "none";
    localStorage.setItem("theme", "light");
    body.classList.remove("dark-theme");
    body.classList.add("light-theme");
});

moonIcon.addEventListener("click", () => {
    sunIcon.style.display = "block";
    moonIcon.style.display = "none";
    localStorage.setItem("theme", "dark");
    body.classList.add("dark-theme");
    body.classList.remove("light-theme");
});

function saveTasks() {
    let tasks = [];
    document.querySelectorAll(".list li").forEach((task) => {
        let text = task.querySelector(".span-text").textContent;
        let completed = task.querySelector(".checkbox").checked;
        tasks.push({text: text, completed: completed});
    });
    localStorage.setItem("tasks", JSON.stringify(tasks));
}

window.addEventListener("DOMContentLoaded", loadTasks)

function loadTasks() {
    let tasks = JSON.parse(localStorage.getItem("tasks")) || [];

    tasks.forEach((task) => {
        let li = document.createElement("li");
        li.innerHTML = `<div class="list-item-container">
                <input type="checkbox" class="checkbox" ${task.completed ? "checked" : ""} />
                <span class="span-text ${task.completed ? "completed" : ""}">${task.text}</span>
                <div class="cross-container">
                <img src="./Assets/images/icon-cross.svg"  class="cross"/>
                </div>
                </div>`
                taskList.appendChild(li);

    let checkbox = li.querySelector(".checkbox");
    checkbox.addEventListener("click", () => {
        li.querySelector(".span-text").classList.toggle("completed", checkbox.checked);
            saveTasks(); 
            totalLeft(); 
    });

    let crossContainer = li.querySelector(".cross-container");
        crossContainer.addEventListener("click", () => {
            li.remove();
            saveTasks();
            totalLeft();
        });
    });
    totalLeft();
}

