import request from "supertest";
import mongoose from "mongoose";
import app from "../src/app";

beforeAll(async () => {
  await mongoose.connect(process.env.MONGO_URI || "mongodb://127.0.0.1:27017/ccep_test");
});

afterAll(async () => {
  // Drop test database if connected
  if (mongoose.connection.db) {
    // db may be undefined until connected; guard to satisfy TS
    await mongoose.connection.db.dropDatabase();
  }
  await mongoose.disconnect();
});

describe("HealthGoal API", () => {
  let id: string;

  it("creates a goal", async () => {
    const res = await request(app).post("/goals").send({
      title: "Lose weight",
      targetValue: 5,
      unit: "kg"
    });
    expect(res.status).toBe(201);
    id = res.body._id;
  });

  it("lists goals", async () => {
    const res = await request(app).get("/goals");
    expect(res.status).toBe(200);
    expect(Array.isArray(res.body)).toBe(true);
  });

  it("updates a goal", async () => {
    const res = await request(app).put(`/goals/${id}`).send({ targetValue: 6 });
    expect(res.status).toBe(200);
    expect(res.body.targetValue).toBe(6);
  });

  it("deletes a goal", async () => {
    const res = await request(app).delete(`/goals/${id}`);
    expect(res.status).toBe(204);
  });
});
