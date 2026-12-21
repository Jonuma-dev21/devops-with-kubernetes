const { randomUUID } = require("node:crypto");

const startupString = randomUUID();

console.log("Log output application started.");

setInterval(() => {
  const timestamp = new Date().toISOString();
  console.log(`${timestamp}: ${startupString}`);
}, 5000);
