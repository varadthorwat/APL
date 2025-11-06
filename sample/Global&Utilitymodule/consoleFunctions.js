// consoleFunctions.js

console.log("1️⃣ log() - Prints general messages");
console.info("2️⃣ info() - Prints informational message");
console.warn("3️⃣ warn() - Prints warning message");
console.error("4️⃣ error() - Prints error message");

console.time("ExecutionTime");
for (let i = 0; i < 1e6; i++) {} // dummy loop
console.timeEnd("ExecutionTime"); // 5️⃣ measures execution time
