import { createClient } from "redis";

const redisClient = createClient();
await redisClient.connect();

// const keys = await redisClient.keys("*"); // non-blocking for Node.js but blocking for Redis
// const keys = await redisClient.scan("0"); // non-blocking for Redis
// console.log(keys);

let cursor = "0";

// do {
//   const { cursor: nextCursor, keys } = await redisClient.scan(cursor);
//   console.log(nextCursor);
//   console.log(keys);
//   cursor = String(nextCursor);
// } while (cursor !== "0");

do {
  const { cursor: nextCursor, keys } = await redisClient.scan(cursor, {
    MATCH: "*",
    COUNT: 20,
    TYPE: "string",
  });
  console.log(nextCursor);
  console.log(keys);
  cursor = String(nextCursor);
} while (cursor !== "0");

await redisClient.quit();
