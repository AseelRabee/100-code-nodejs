console.log("🔵 Blue version running on port 3000");
console.log("🟢 Green version running on port 3001");

let currentVersion = "blue";

function switchTraffic() {
  console.log("\n Switching Load Balancer...");
  currentVersion = currentVersion === "blue" ? "green" : "blue";
  console.log(`All users now on ${currentVersion.toUpperCase()} version`);
}

console.log("1. Blue is LIVE (all users)");
console.log("2. Green is READY (test only)");

setTimeout(() => {
  switchTraffic();
  console.log(" Deployment complete!");
}, 3000);