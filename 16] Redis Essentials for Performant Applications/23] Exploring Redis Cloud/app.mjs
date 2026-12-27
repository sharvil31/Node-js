import { createClient } from "redis";

const redisClient = createClient({
  url: "REDIS_CLOUD_DB_URL",
  // password: "REDIS_CLOUD_DB_PASSWORD",
});
await redisClient.connect();

const result = await redisClient.keys("*");
console.log(result);

await redisClient.quit();
