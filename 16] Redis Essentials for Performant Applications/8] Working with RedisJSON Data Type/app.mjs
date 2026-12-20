import redisClient from "./redis.js";

// const result = await redisClient.json.get("user:1", {
//     path: "$.*"
//     path: "$.location"
// });

// const result = await redisClient.json.arrPop("user:1", {
//   path: "$.hobbies",
//   index: 0
// });

// const result = await redisClient.json.arrLen("user:1", {
//   path: "$.hobbies",
// });

// const result = await redisClient.json.set("user:1", "$.address", {
//     state: "Maharashtra",
// });

// const result = await redisClient.json.get("user:1", {
//     path: "$.address.state",
// });
// console.log(result);

const result = await redisClient.json.get("user:1", {
    // path: "$.hobbies[1]",
    // path: "$.hobbies[*]",
    path: "$..name",
});
console.log(result);

redisClient.quit();
