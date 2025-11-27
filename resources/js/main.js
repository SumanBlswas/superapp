// Initialize Sumjs
Sumjs.init();

// Register event listeners
Sumjs.events.on("windowClose", () => {
    Sumjs.app.exit();
});