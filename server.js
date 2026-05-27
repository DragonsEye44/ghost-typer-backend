// Render will assign a random port automatically, so we use process.env.PORT
const PORT = process.env.PORT || 3001;
const io = require("socket.io")(PORT, {
  cors: {
    origin: "*", // Allows your React app to connect from anywhere
    methods: ["GET", "POST"]
  }
});

io.on("connection", (socket) => {
  console.log("Player connected: " + socket.id);

  socket.on("typed", (data) => {
    socket.broadcast.emit("update-opponent", data);
  });

  socket.on("disconnect", () => {
    console.log("Player left");
  });
});

console.log(`Server running on port ${PORT}`);