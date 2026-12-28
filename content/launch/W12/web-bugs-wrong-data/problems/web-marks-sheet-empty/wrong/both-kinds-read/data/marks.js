import { ObjectId } from "mongodb";
import { db } from "./db.js";

const marks = db.collection("marks");

export function marksOfStudent(student) {
  return marks.aggregate([
    { $match: { student: { $in: [student, new ObjectId(student)] } } },
    { $lookup: { from: "tests", localField: "test", foreignField: "_id", as: "test" } },
    { $unwind: "$test" },
    { $sort: { "test.date": 1 } },
    { $project: { _id: 0, test: "$test.title", date: "$test.date", marks: 1, outOf: "$test.outOf" } },
  ]).toArray();
}

export function marksOfTest(test) {
  return marks.aggregate([
    { $match: { test } },
    { $set: { student: { $toObjectId: "$student" } } },
    { $lookup: { from: "students", localField: "student", foreignField: "_id", as: "student" } },
    { $unwind: "$student" },
    { $sort: { "student.roll": 1 } },
    { $project: { _id: 0, roll: "$student.roll", name: "$student.name", marks: 1 } },
  ]).toArray();
}

export async function saveMark(test, student, value) {
  await marks.updateOne({ test, student }, { $set: { marks: value } }, { upsert: true });
}
