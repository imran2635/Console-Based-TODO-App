require('dotenv').config();
const initDB = require('./src/init');
const mainMenu = require('./src/menus/mainMenu');

async function start() {
  try {
    await initDB();
    await mainMenu();
  } catch (err) {
    console.error('Error:', err.message);
    process.exit(1);
  }
}

start();
