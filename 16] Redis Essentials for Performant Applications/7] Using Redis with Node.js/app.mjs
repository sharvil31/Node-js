import redisClient from "./redis.js";

// const result = await redisClient.setJSON("test", { name: "Sahil" });
const result = await redisClient.getJSON("test");
console.log(result);

redisClient.quit();
