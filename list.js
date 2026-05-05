// FIX 1: Use 'let' instead of 'const' to allow re-assignment
let tasks = JSON.parse(localStorage.getItem('myTasks')) || []; 

const taskNameInput = document.getElementById('taskName');
const taskTagInput = document.getElementById('taskTag');
const addBtn = document.getElementById('addBtn');
const errorBox = document.getElementById('errorBox');
const taskList = document.getElementById('taskList');
const statusFilter = document.getElementById('statusFilter');
// FIX 2: Removed trailing space in 'tagFilter '
const tagFilter = document.getElementById('tagFilter'); 
const activeCounter = document.getElementById('activeCounter'); 

// Functions
function saveAndRender() {
    localStorage.setItem('myTasks', JSON.stringify(tasks));
    renderTasks();
}

function addTask() {
    const text = taskNameInput.value.trim();
    const tag = taskTagInput.value;
    
    if (!text) {
        errorBox.innerText = "Task name cannot be blank!";
        return;
    }
    
    const newTask = { 
        id: Date.now(), 
        text: text, 
        tag: tag, 
        done: false 
    };
    
    tasks.push(newTask);
    
    // Clear UX
    taskNameInput.value = "";
    taskTagInput.value = "";
    errorBox.innerText = "";
    saveAndRender();
}

function deleteTask(id) {
    tasks = tasks.filter(t => t.id !== id);
    saveAndRender();
}

function toggleComplete(id) {
    tasks = tasks.map(t => t.id === id ? { ...t, done: !t.done } : t);
    saveAndRender();
}

function renderTasks() {
    const sVal = statusFilter.value;
    const tVal = tagFilter.value;
    taskList.innerHTML = "";
    
    const filtered = tasks.filter(t => {
        const matchesStatus = sVal === 'all' || (sVal === 'active' && !t.done) || (sVal === 'completed' && t.done);
        const matchesTag = tVal === 'all' || t.tag === tVal;
        return matchesStatus && matchesTag;
    });
    
    filtered.forEach(task => {
        const li = document.createElement('li');
        li.className = `task-item ${task.done ? 'completed' : ''}`;
        li.innerHTML = `
            <div class="task-content">
                <input type="checkbox" ${task.done ? 'checked' : ''}>
                <span>${task.text}</span>
                ${task.tag ? `<span class="tag-badge">${task.tag}</span>` : ''}
            </div>
            <button class="delete-btn">Delete</button>
        `;
        
        // Event listeners for internal elements
        li.querySelector('.task-content').onclick = () => toggleComplete(task.id);
        li.querySelector('.delete-btn').onclick = (e) => {
            e.stopPropagation(); // Prevent toggle when clicking delete
            deleteTask(task.id);
        };
        
        taskList.appendChild(li);
    });
    
    const activeCount = tasks.filter(t => !t.done).length;
    activeCounter.innerText = `${activeCount} active task${activeCount === 1 ? '' : 's'}`;
}

// Event Listeners
addBtn.onclick = addTask;
statusFilter.onchange = renderTasks;
tagFilter.onchange = renderTasks;

// Initial Load
renderTasks();
