const rooms = {};

function addPlayer(roomId, socketId, name) {
  if (!rooms[roomId]) {
    rooms[roomId] = {
      players: [],
    };
  }

  rooms[roomId].players.push({ socketId, name });
}

function removePlayer(socketId) {
  for (const roomId in rooms) {
    rooms[roomId].players = rooms[roomId].players.filter(
      (p) => p.socketId !== socketId
    );
  }
}

function getRoom(roomId) {
  return rooms[roomId];
}

module.exports = {
  addPlayer,
  removePlayer,
  getRoom,
};
