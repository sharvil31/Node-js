import { createClient } from "redis";

// Publisher client
const redisClient = createClient();
await redisClient.connect();

// Subscribe to a channel
await redisClient.subscribe("cli_channel", (message) => {
  console.log("Received:", message);
});

// Publish a message
// await redisClient.publish('node_channel', 'Hello from publisher');

setTimeout(async () => {
  await redisClient.unsubscribe("cli_channel");
}, 5000);
