input = document.querySelector("input")
add = document.querySelector(".btn-add")
list = document.querySelector("ol")
let reminder = document.querySelector(".popup")
let modeBtn = document.querySelector(".mode")
let body = document.querySelector("body")
let div = document.querySelector(".list-items")
let search = document.querySelector(".search-task")

const savedTasks = JSON.parse(localStorage.getItem("tasks")) || [];

savedTasks.forEach(task => {
    let deleteBtn = document.createElement("img");
    deleteBtn.src = "icons8-delete-50.png";
    deleteBtn.className = "delete";

    let li = document.createElement("li");
    let span = document.createElement("span");
    let checkbox = document.createElement("input");
    checkbox.type = "checkbox";
    checkbox.className = "checkbox";

    span.innerText = task.text;
    li.append(span);
    li.append(deleteBtn);
    list.append(li);
    li.prepend(checkbox);

    if (task.completed) {
        li.classList.add("task", "completed");
        checkbox.classList.add("locked");
        checkbox.checked = true;
    }

    checkbox.addEventListener("change", () => {
        if (checkbox.checked) {
            li.classList.add("task", "completed");
            checkbox.classList.add("locked");
        }
        saveTasksToLocalStorage();
    });

    deleteBtn.addEventListener("click", () => {
        li.remove();
        saveTasksToLocalStorage();
    });

});
add.addEventListener("click", () => {
    if (input.value === "") {
        input.classList.add("error")
        reminder.classList.remove("pop")

    }

    else {
        let deleteBtn = document.createElement("img")

        deleteBtn.src = "icons8-delete-50.png"
        deleteBtn.className = "delete"


        let li = document.createElement("li");
        let span = document.createElement("span")
        let checkbox = document.createElement("input");
        checkbox.type = "checkbox";
        checkbox.className = "checkbox"
        span.innerText = input.value;
        li.append(span)
        li.append(deleteBtn)
        list.append(li)
        li.prepend(checkbox)

        input.value = "";
        saveTasksToLocalStorage(); 

        checkbox.addEventListener("change", () => {
            if (checkbox.checked) {
                li.classList.add("task");
                li.classList.add("completed");
                checkbox.classList.add("locked")

            }
            saveTasksToLocalStorage(); 
        });
        deleteBtn.addEventListener("click", () => {
            li.remove()
            saveTasksToLocalStorage(); 
        })
    }






})


function saveTasksToLocalStorage() {
    const tasks = []; 
   
    document.querySelectorAll("li").forEach(li => {
        const span = li.querySelector("span");
        const checkbox = li.querySelector(".checkbox");
        if (span) {
            tasks.push({
                text: span.innerText,
                completed: checkbox.checked
            });
        }
    });
    localStorage.setItem("tasks", JSON.stringify(tasks));
}



input.addEventListener("input", () => {
    if (input !== "") {
        input.classList.remove("error")
        reminder.classList.add("pop")
    }
})


let savedMode = localStorage.getItem("mode");

let currMode = "light";

if (savedMode) {
    currMode = savedMode;
}

if (currMode === "dark") {
    modeBtn.innerText = "Light Mode";
    modeBtn.style.backgroundColor = "aliceblue";
    modeBtn.style.color = "black";
    body.style.backgroundColor = "#0F172A";
    document.querySelector("h1").style.color = "#F1F5F9";
    div.style.backgroundColor = "#1E293B";
    div.style.border = "2px solid #334155";
    input.style.backgroundColor = "#1E293B";
    input.style.border = "2px solid #334155";
    div.style.color = "#F1F5F9";
    input.style.color = "#F1F5F9";
    search.style.color = "#F1F5F9"
   
    document.querySelector(".search-task").classList.add("search-task-darkmode-border")
} else {
    modeBtn.innerText = "Dark Mode";
    body.style.backgroundColor = "#F9FAFB";
    modeBtn.style.backgroundColor = "black";
    modeBtn.style.color = "aliceblue";
    document.querySelector("h1").style.color = "#1E293B";
    div.style.backgroundColor = "#FFFFFF";
    div.style.border = "2px solid #E2E8F0";
    input.style.backgroundColor = "#FFFFFF";
    input.style.border = "2px solid #E2E8F0";
    div.style.color = "#1E293B";
    input.style.color = "#1E293B";
    search.style.color = "#1E293B"
    document.querySelector(".search-task").classList.remove("search-task-darkmode-border")


}


modeBtn.addEventListener("click", () => {
    if (currMode === "light") {
        currMode = "dark"
        modeBtn.style.backgroundColor = "aliceblue";
        modeBtn.innerText = "Light Mode";
        modeBtn.style.color = "black";
        body.style.backgroundColor = "#0F172A";
        document.querySelector("h1").style.color = "#F1F5F9";
        div.style.backgroundColor = "#1E293B";
        div.style.border = "2px solid #334155";
        input.style.backgroundColor = "#1E293B";
        input.style.border = "2px solid #334155";
        div.style.color = "#F1F5F9";
        input.style.color = "#F1F5F9";
        search.style.color = "#F1F5F9";
        document.querySelector(".search-task").classList.add("search-task-darkmode-border")




    }
    else {
        currMode = "light"
        modeBtn.style.backgroundColor = "black";
        modeBtn.innerText = "Dark Mode";
        modeBtn.style.color = "aliceblue";
        body.style.backgroundColor = "#F9FAFB";
        document.querySelector("h1").style.color = "#1E293B";
        div.style.backgroundColor = "#FFFFFF";
        div.style.border = "2px solid #E2E8F0";
        input.style.backgroundColor = "#FFFFFF";
        input.style.border = "2px solid #E2E8F0";
        div.style.color = "#1E293B";
        input.style.color = "#1E293B";
        search.style.color = "#1E293B";
        document.querySelector(".search-task").classList.remove("search-task-darkmode-border")






    }
    localStorage.setItem("mode", currMode);
})




search.addEventListener("input", () => {
    let searchInp = search.value.trim().toLowerCase()
    document.querySelectorAll("li").forEach(li => {
        liText = li.textContent.toLowerCase()
        if (liText.includes(searchInp)) {
            li.style.display = "block"
        }
        else {
            li.style.display = "none"
        }
    });

})