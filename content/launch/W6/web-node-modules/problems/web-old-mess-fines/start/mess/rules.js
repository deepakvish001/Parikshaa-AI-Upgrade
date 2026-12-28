const fs = require("fs");
const path = require("path");
const rates = require("./rates.json");

const freeDays = fs.readFileSync(path.join(__dirname, "free-days.txt"), "utf8").trim().split("\n");

function isFree(date) {
  return freeDays.includes(date);
}

function rateFor(meal) {
  return rates[meal] === undefined ? rates.dinner : rates[meal];
}

module.exports = { isFree, rateFor };
