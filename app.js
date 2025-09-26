// app.js
async function fetchTodos() {
  const res = await fetch('http://localhost:3000/todos');
  const todos = await res.json();
  const list = document.getElementById('todo-list');
  list.innerHTML = '';
  todos.forEach(todo => {
    const li = document.createElement('li');
    li.textContent = todo.title + (todo.completed ? ' (done)' : '');
    list.appendChild(li);
  });
}

fetchTodos();