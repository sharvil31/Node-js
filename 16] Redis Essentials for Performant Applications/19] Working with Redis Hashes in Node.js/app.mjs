import { createClient } from "redis";

const redisClient = createClient();
await redisClient.connect();

// await redisClient.hSet("userHash4", {
//   name: "Bob",
//   age: "30",
//   address: JSON.stringify({ city: "Mumbai" }),
// });

await redisClient.hIncrBy("userHash", "counter", 1);

await redisClient.quit();
