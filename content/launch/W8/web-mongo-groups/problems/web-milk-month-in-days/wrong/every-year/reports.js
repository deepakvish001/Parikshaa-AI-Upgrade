const zone = "Asia/Kolkata";

export function byDay(month) {
  return [
    { $set: { day: { $dateToString: { date: "$at", format: "%Y-%m-%d", timezone: zone } } } },
    { $match: { day: { $regex: `^${month}` } } },
    { $group: { _id: "$day", litres: { $sum: "$litres" }, pours: { $sum: 1 } } },
    { $sort: { _id: 1 } },
    { $project: { _id: 0, day: "$_id", litres: 1, pours: 1 } },
  ];
}

export function byMonth(year) {
  return [
    { $group: { _id: { $dateToString: { date: "$at", format: "%m", timezone: zone } }, litres: { $sum: "$litres" }, pours: { $sum: 1 } } },
    { $sort: { _id: 1 } },
    { $project: { _id: 0, month: { $concat: [year, "-", "$_id"] }, litres: 1, pours: 1 } },
  ];
}
