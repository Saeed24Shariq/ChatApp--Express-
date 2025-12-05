import express from "express";
import http from "http";
import {WebSocketServer, WebSocket } from "ws";

const app = express();
const server = http.createServer(app);

app.use(express.static("Public"));
// web sockets
const wss = new WebSocketServer({server});

// Boradcast -----> This function will send the message to all other conncected devices except of the sending device
function broadcast(data, ws){
    wss.clients.forEach((client) => {
        if(client != ws && client.readyState === WebSocket.OPEN){
            client.send(data);
        }
    })
}

// Designing the Connection Events of WS
wss.on("connection", (wsClient) => {
    console.log("Client Connected");

    // Message Event
    wsClient.on("message", (msg) => {
        console.log("Received: " + msg.toString());
        broadcast(msg.toString(), wsClient);
    });

    wsClient.on("close", () => {
        console.log("Client Disconnected");
    });
});

server.listen(2000, () => {
  console.log("Server is running at http://localhost:2000");
});
