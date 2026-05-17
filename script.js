const addBtn = document.getElementById("addBtn");
const inp = document.getElementById("inp");
const taskList = document.querySelector(".task-list");

// Keep track of state globally if updating
let isEditing = false;
let editId = null;

// Read / Display items
const displayData = () => {
    const getTask = JSON.parse(localStorage.getItem("toDoTask")) ?? [];
    
    if (getTask.length === 0) {
        taskList.innerHTML = `<p style="text-align: center; color: var(--text-dim); margin-top: 20px; font-size: 14px;">No tasks yet. Add one!</p>`;
        return;
    }

    let html = "";
    getTask.forEach(item => {
        html += `
            <li>
                <p class="${item.completed ? 'completed' : ''}" onClick="toggleComplete(${item.id})">
                    ${item.data}
                </p>
                <div class="btns">
                    <i onClick="prepUpdateItem(${item.id})" class="fa-solid fa-pen-to-square"></i>
                    <i onClick="deleteItem(${item.id})" class="fa-solid fa-trash"></i>
                </div>
            </li>`;
    });

    taskList.innerHTML = html;
};

// Create or Update Controller
const handleSubmission = () => {
    let inpValue = inp.value.trim();

    if (!inpValue) {
        alert("Please enter a valid task.");
        return;
    }

    const getTask = JSON.parse(localStorage.getItem("toDoTask")) ?? [];

    if (isEditing) {
        // Handle Update Action
        const updatedTasks = getTask.map(item => {
            if (item.id === editId) {
                return { ...item, data: inpValue };
            }
            return item;
        });
        
        localStorage.setItem("toDoTask", JSON.stringify(updatedTasks));
        
        // Reset App UI back to Add State
        isEditing = false;
        editId = null;
        addBtn.className = "fa-solid fa-plus";
    } else {
        // Handle Create Action
        getTask.push({
            id: Date.now(),
            data: inpValue,
            completed: false
        });
        localStorage.setItem("toDoTask", JSON.stringify(getTask));
    }

    inp.value = "";
    displayData();
};

// Prep UI for editing instead of triggering restrictive default input windows
window.prepUpdateItem = (id) => {
    const getTask = JSON.parse(localStorage.getItem("toDoTask")) ?? [];
    const taskToEdit = getTask.find(item => item.id === id);
    
    if (taskToEdit) {
        inp.value = taskToEdit.data;
        inp.focus();
        isEditing = true;
        editId = id;
        addBtn.className = "fa-solid fa-check"; // Switch UI button to safe check sign
    }
};

// Delete Action
window.deleteItem = (id) => {
    const getTask = JSON.parse(localStorage.getItem("toDoTask")) ?? [];
    const newData = getTask.filter(item => item.id !== id);
    localStorage.setItem("toDoTask", JSON.stringify(newData));
    
    // If the item currently being edited is deleted, cancel edit mode
    if (isEditing && editId === id) {
        isEditing = false;
        editId = null;
        inp.value = "";
        addBtn.className = "fa-solid fa-plus";
    }
    
    displayData();
};

// Toggle Strike-through/Complete Status
window.toggleComplete = (id) => {
    const getTask = JSON.parse(localStorage.getItem("toDoTask")) ?? [];
    const newData = getTask.map(item => {
        if (item.id === id) {
            return { ...item, completed: !item.completed };
        }
        return item;
    });
    localStorage.setItem("toDoTask", JSON.stringify(newData));
    displayData();
};

// Interactive Event Observers
addBtn.addEventListener("click", handleSubmission);

inp.addEventListener("keydown", (e) => {
    if (e.key === "Enter") {
        handleSubmission();
    }
});

// Run rendering engine on page load
displayData();