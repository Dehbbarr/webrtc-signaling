// Simple WebSocket signaling server for WebRTC (works with Godot 4.5.1)
import { WebSocketServer } from "ws";

const wss = new WebSocketServer({
    port: 8080
});

let clients = new Set();

wss.on("connection", (ws) => {
    clients.add(ws);

    ws.on("message", (data) => {
        // Broadcast to all other clients
        for (let client of clients) {
            if (client !== ws && client.readyState === 1) {
                client.send(data);
            }
        }
    });

    ws.on("close", () => {
        clients.delete(ws);
    });
});

console.log("Signaling server running on port 8080...");
