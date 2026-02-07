const rooms = require("./rooms");

module.exports = (io) => {
  io.on("connection", (socket) => {
    console.log("🟢 Player connected:", socket.id);

    // JOIN ROOM
    socket.on("join-room", ({ roomId, name }) => {
      socket.join(roomId);
      rooms.addPlayer(roomId, socket.id, name);

      const roomData = rooms.getRoom(roomId);

      io.to(roomId).emit("room-update", roomData);

      console.log(`👥 ${name} joined room ${roomId}`);
    });

    // RECEIVE DRAWING STROKE
    socket.on("draw", (strokeData) => {
      // broadcast to everyone except sender
      socket.broadcast.emit("draw", strokeData);
    });

    // DISCONNECT
    socket.on("disconnect", () => {
      rooms.removePlayer(socket.id);
      console.log("🔴 Player disconnected:", socket.id);
    });
  });
};
