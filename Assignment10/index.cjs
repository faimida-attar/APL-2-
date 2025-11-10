
const EventEmitter = require("events");

class MyEmitter extends EventEmitter { }


const myEmitter = new MyEmitter();


myEmitter.on("greet", () => {
    console.log("Hello! Welcome to Node.js Events Demo.");
});


myEmitter.emit("greet");


myEmitter.on("sayName", (name) => {
    console.log(`Hello, ${name}!`);
});

myEmitter.emit("sayName", "Sneha");

myEmitter.once("onceEvent", () => {
    console.log("This event will run only once.");
});

myEmitter.emit("onceEvent");
myEmitter.emit("onceEvent");


function toBeRemoved() {
    console.log("You should not see this after removal!");
}

myEmitter.on("removeMe", toBeRemoved);

myEmitter.removeListener("removeMe", toBeRemoved);

myEmitter.emit("removeMe");


console.log(
    "Number of listeners for 'greet':",
    myEmitter.listenerCount("greet")
);

myEmitter.setMaxListeners(20);


myEmitter.on("dataReceived", (data) => {
    console.log("Data received:", data);
});

myEmitter.emit("dataReceived", { id: 1, message: "Hello World" });
