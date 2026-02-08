const rooms = {};

/*
roomId: {
  players: [
    { socketId, name }
  ]
}
*/

function addPlayer(roomId, socketId, name) {
  if (!rooms[roomId]) {
    rooms[roomId] = { players: [] };
  }

  rooms[roomId].players.push({ socketId, name });
}

function removePlayer(socketId) {
  for (const roomId in rooms) {
    rooms[roomId].players = rooms[roomId].players.filter(
      (p) => p.socketId !== socketId
    );

    if (rooms[roomId].players.length === 0) {
      delete rooms[roomId];
    }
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
