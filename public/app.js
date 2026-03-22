// Frontend JavaScript for To-Do App
const API_BASE = '/api/tasks';
const taskForm = document.getElementById('taskForm');
const tasksContainer = document.getElementById('tasksContainer');
const titleInput = document.getElementById('title');
const descInput = document.getElementById('description');
const errorEl = document.getElementById('error');
const successEl = document.getElementById('success');

let tasks = [];
let editingId = null;

// Utils
const showMessage = (message, isError = false) => {
  const el = isError ? errorEl : successEl;
  el.textContent = message;
  el.classList.remove('hidden');
  setTimeout(() => el.classList.add('hidden'), 3000);
};

const renderTasks = () => {
  if (tasks.length === 0) {
    tasksContainer.innerHTML = '<div class="empty-state"><p>No tasks yet. Add one above! 🎯</p></div>';
    return;
  }

  tasksContainer.innerHTML = tasks.map(task => `
    <div class="task-item ${task.completed ? 'completed' : ''}" data-id="${task._id}">
      <div class="task-header">
        <div>
          <div class="task-title ${task.completed ? 'completed' : ''}">${task.title}</div>
          ${task.description ? `<div class="task-desc">${task.description}</div>` : ''}
        </div>
        ${task.completed ? '<span class="completed-icon">✅</span>' : ''}
      </div>
      <div class="task-actions">
        ${!task.completed ? `<button class="btn btn-toggle" onclick="toggleComplete('${task._id}')">Mark Complete</button>` : ''}
        <button class="btn btn-edit" onclick="editTask('${task._id}')">Edit</button>
        <button class="btn btn-delete" onclick="deleteTask('${task._id}')">Delete</button>
      </div>
    </div>
  `).join('');
};

// API Calls
const apiRequest = async (url, options = {}) => {
  try {
    const res = await fetch(url, {
      headers: { 'Content-Type': 'application/json' },
      ...options
    });
    return await res.json();
  } catch (err) {
    throw new Error('Network error: ' + err.message);
  }
};

const loadTasks = async () => {
  try {
    const data = await apiRequest(API_BASE);
    if (data.success) {
      tasks = data.data;
      renderTasks();
    }
  } catch (err) {
    showMessage(err.message, true);
  }
};

const createTask = async (formData) => {
  const data = await apiRequest(API_BASE, {
    method: 'POST',
    body: JSON.stringify(formData)
  });
  return data;
};

const updateTask = async (id, formData) => {
  const data = await apiRequest(`${API_BASE}/${id}`, {
    method: 'PUT',
    body: JSON.stringify(formData)
  });
  return data;
};

const deleteTaskApi = async (id) => {
  const data = await apiRequest(`${API_BASE}/${id}`, { method: 'DELETE' });
  return data;
};

const toggleComplete = async (id) => {
  try {
    await updateTask(id, { completed: true });
    showMessage('Task marked complete! ✅');
    loadTasks();
  } catch (err) {
    showMessage(err.message, true);
  }
};

// Event handlers
taskForm.addEventListener('submit', async (e) => {
  e.preventDefault();
  const title = titleInput.value.trim();
  const description = descInput.value.trim();

  if (!title) {
    showMessage('Title is required!', true);
    return;
  }

  try {
    let data;
    if (editingId) {
      data = await updateTask(editingId, { title, description });
      showMessage('Task updated! ✨');
      editingId = null;
    } else {
      data = await createTask({ title, description });
      showMessage('Task added! 🎉');
    }
    
    taskForm.reset();
    loadTasks();
  } catch (err) {
    showMessage(err.message, true);
  }
});

const editTask = (id) => {
  const task = tasks.find(t => t._id === id);
  if (task) {
    titleInput.value = task.title;
    descInput.value = task.description || '';
    editingId = id;
    titleInput.focus();
    showMessage('Edit mode - update and submit!');
  }
};

window.deleteTask = async (id) => {
  if (confirm('Delete this task?')) {
    try {
      await deleteTaskApi(id);
      showMessage('Task deleted!');
      loadTasks();
    } catch (err) {
      showMessage(err.message, true);
    }
  }
};

// Init
loadTasks();
