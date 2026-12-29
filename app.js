// app.js
const message = "hello from AViz Academy";

console.log("========================================");
console.log(message);
console.log(`Node.js Version: ${process.version}`);
console.log(`Platform: ${process.platform} (${process.arch})`);
console.log(`Timestamp: ${new Date().toISOString()}`);
console.log("========================================");

// Exit with code 0 to signal success to GitHub Actions
process.exit(0);

