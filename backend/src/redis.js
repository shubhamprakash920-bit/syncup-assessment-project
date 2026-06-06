const Redis = require("ioredis");

const redis = new Redis(process.env.REDIS_URL, {
  lazyConnect: true,
  maxRetriesPerRequest: 1,
});

redis.on("connect", () => console.log("Redis connected"));
redis.on("error", (err) => console.warn("Redis unavailable:", err.message));

module.exports = redis;
