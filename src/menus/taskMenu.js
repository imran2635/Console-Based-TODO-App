const readlineSync = require('readline-sync');
const { createTask, getTaskById, getAllTasks, updateTask, deleteTask, searchTasks } = require('../models/taskModel');
const { isValidDate, isValidPriority, isValidStatus, formatDate } = require('../utils/validators');

function printTask(task) {
  console.log(`\nID: ${task.id}`);
  console.log(`Title: ${task.title}`);
  console.log(`Due Date: ${formatDate(task.dueDate) || 'N/A'}`);
  console.log(`Priority: ${task.priority}`);
  console.log(`Status: ${task.status}`);
}

async function taskMenu(user) {
  while (true) {
    console.log('\nTodo Menu\n');
    console.log('1. Add Task');
    console.log('2. View All Tasks');
    console.log('3. Edit Task');
    console.log('4. Delete Task');
    console.log('5. Search Tasks');
    console.log('6. Logout\n');

    const choice = readlineSync.question('Enter your choice: ').trim();

    if (choice === '1') {
      await addTask(user);
    } else if (choice === '2') {
      await viewTasks(user);
    } else if (choice === '3') {
      await editTask(user);
    } else if (choice === '4') {
      await deleteTaskFlow(user);
    } else if (choice === '5') {
      await searchTasksFlow(user);
    } else if (choice === '6') {
      console.log('Logged out successfully.');
      return;
    } else {
      console.log('Invalid choice. Please try again.');
    }
  }
}

async function addTask(user) {
  console.log('');

  const title = readlineSync.question('Enter task title: ').trim();
  if (!title) {
    console.log('Task title cannot be empty.');
    return;
  }

  const description = readlineSync.question('Enter task description: ').trim();

  const dueDate = readlineSync.question('Enter due date (YYYY-MM-DD): ').trim();
  if (dueDate && !isValidDate(dueDate)) {
    console.log('Invalid date format. Use YYYY-MM-DD.');
    return;
  }

  const priority = readlineSync.question('Enter priority (Low/Medium/High): ').trim();
  if (!isValidPriority(priority)) {
    console.log('Priority must be Low, Medium, or High.');
    return;
  }

  const taskId = await createTask(user.id, title, description, dueDate || null, priority);

  console.log('\nTask added successfully!');
  console.log(`\nTask ID: ${taskId}`);
  console.log(`Title: ${title}`);
  console.log(`Description: ${description}`);
  console.log(`Due Date: ${dueDate || 'N/A'}`);
  console.log(`Priority: ${priority}`);
  console.log('Status: Pending');
}

async function viewTasks(user) {
  const tasks = await getAllTasks(user.id);

  if (tasks.length === 0) {
    console.log('\nNo tasks found.');
    return;
  }

  console.log('\nYour Tasks:');
  for (const task of tasks) {
    printTask(task);
  }
}

async function editTask(user) {
  console.log('');

  const idInput = readlineSync.question('Enter task ID to edit: ').trim();
  const taskId = parseInt(idInput, 10);
  if (isNaN(taskId)) {
    console.log('Invalid task ID.');
    return;
  }

  const task = await getTaskById(taskId, user.id);
  if (!task) {
    console.log('Task not found.');
    return;
  }

  console.log(`\nCurrent Title: ${task.title}`);
  const newTitle = readlineSync.question('Enter new title: ').trim();
  const title = newTitle || task.title;

  console.log(`\nCurrent Description: ${task.description || ''}`);
  const newDesc = readlineSync.question('Enter new description: ').trim();
  const description = newDesc !== '' ? newDesc : (task.description || '');

  const currentDate = formatDate(task.dueDate);
  console.log(`\nCurrent Due Date: ${currentDate || 'N/A'}`);
  const newDate = readlineSync.question('Enter new due date (YYYY-MM-DD): ').trim();
  let dueDate = currentDate;
  if (newDate) {
    if (!isValidDate(newDate)) {
      console.log('Invalid date format.');
      return;
    }
    dueDate = newDate;
  }

  console.log(`\nCurrent Priority: ${task.priority}`);
  const newPriority = readlineSync.question('Enter new priority (Low/Medium/High): ').trim();
  let priority = task.priority;
  if (newPriority) {
    if (!isValidPriority(newPriority)) {
      console.log('Invalid priority.');
      return;
    }
    priority = newPriority;
  }

  console.log(`\nCurrent Status: ${task.status}`);
  const newStatus = readlineSync.question('Enter new status (Pending/Completed): ').trim();
  let status = task.status;
  if (newStatus) {
    if (!isValidStatus(newStatus)) {
      console.log('Status must be Pending or Completed.');
      return;
    }
    status = newStatus;
  }

  await updateTask(taskId, user.id, title, description, dueDate || null, priority, status);
  console.log('\nTask updated successfully!');
}

async function deleteTaskFlow(user) {
  console.log('');

  const idInput = readlineSync.question('Enter task ID to delete: ').trim();
  const taskId = parseInt(idInput, 10);
  if (isNaN(taskId)) {
    console.log('Invalid task ID.');
    return;
  }

  const task = await getTaskById(taskId, user.id);
  if (!task) {
    console.log('Task not found.');
    return;
  }

  const confirm = readlineSync.question('Are you sure you want to delete this task? yes/no: ').trim().toLowerCase();
  if (confirm !== 'yes') {
    console.log('Delete cancelled.');
    return;
  }

  await deleteTask(taskId, user.id);
  console.log('Task deleted successfully!');
}

async function searchTasksFlow(user) {
  console.log('');

  const keyword = readlineSync.question('Enter search keyword: ').trim();
  const tasks = await searchTasks(user.id, keyword);

  if (tasks.length === 0) {
    console.log('\nNo matching tasks found.');
    return;
  }

  console.log('\nSearch Result:');
  for (const task of tasks) {
    printTask(task);
  }
}

module.exports = taskMenu;
