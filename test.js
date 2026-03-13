const io = require("socket.io-client");

const socket = io("http://localhost:3000");

socket.on("connect", () => {
  console.log("Connected");
});

socket.emit("message", {
  user: "Ali",
  text: "Hello world"
});

socket.on("message", (data) => {
  console.log(data);
});
