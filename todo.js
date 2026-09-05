const addTask = document.getElementById("add-btn");
const input = document.getElementById("task-input");
addTask.addEventListener("click", function(event) {
    
    const myInput = input.value;
   
    if (input.value !== "") {
        const li = document.createElement('li');
    li.textContent = myInput;
    const taskList = document.getElementById("task-list");
    taskList.append(li);

    const button1 = document.createElement('button');
    const button2 = document.createElement('button');

    button1.textContent = "Done";
    button2.textContent = "Delete";

    li.append(button1);
    li.append(button2);

    button1.addEventListener("click", function () {
        li.classList.toggle("done");
    });

    input.value = "";

    button2.addEventListener("click", function(){
        li.remove();
    })
    }
    
});

input.addEventListener("keypress", function(event) {
    if (event.key === "Enter") {
       
        addTask.click();
    }
});
