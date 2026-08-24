const readlineSync = require('readline-sync');
const { findByEmail, createUser, verifyPassword } = require('../models/userModel');
const { isValidEmail } = require('../utils/validators');

async function mainMenu() {
  while (true) {
    console.log('\nWelcome to Todo App\n');
    console.log('1. Register');
    console.log('2. Login');
    console.log('3. Exit\n');

    const choice = readlineSync.question('Enter your choice: ').trim();

    if (choice === '1') {
      await register();
    } else if (choice === '2') {
      await login();
    } else if (choice === '3') {
      console.log('Goodbye!');
      process.exit(0);
    } else {
      console.log('Invalid choice. Please try again.');
    }
  }
}

async function register() {
  console.log('');

  const name = readlineSync.question('Enter your name: ').trim();
  if (!name) {
    console.log('Name cannot be empty.');
    return;
  }

  const email = readlineSync.question('Enter your email: ').trim();
  if (!isValidEmail(email)) {
    console.log('Invalid email format.');
    return;
  }

  const existing = await findByEmail(email);
  if (existing) {
    console.log('Email already exists.');
    return;
  }

  const password = readlineSync.question('Enter your password: ', { hideEchoBack: true }).trim();
  if (password.length < 4) {
    console.log('Password must be at least 4 characters.');
    return;
  }

  await createUser(name, email, password);
  console.log('Registration successful!');
}

async function login() {
  console.log('');
  // Load taskMenu here to avoid circular dependency
  const taskMenu = require('./taskMenu');

  const email = readlineSync.question('Enter your email: ').trim();
  const user = await findByEmail(email);
  if (!user) {
    console.log('Invalid email or password.');
    return;
  }

  const password = readlineSync.question('Enter your password: ', { hideEchoBack: true }).trim();
  const isMatch = await verifyPassword(password, user.password);
  if (!isMatch) {
    console.log('Wrong credential');
    return;
  }

  console.log('Login successful!');
  await taskMenu(user);
}

module.exports = mainMenu;
