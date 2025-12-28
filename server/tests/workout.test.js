import request from "supertest";
import app from "../app.js";

let token;
let workoutId;

describe("Workout API", () => {     //here we test the workout routes

  // 🔐 Setup user & token
  beforeAll(async () => {       // create a user and get a token before tests run
    await request(app)
      .post("/api/auth/register")
      .send({
        name: "Workout User",
        email: "workout@test.com",
        password: "123456",
      });

    const loginRes = await request(app)     // login to get token
      .post("/api/auth/login")
      .send({
        email: "workout@test.com",
        password: "123456",
      });

    token = loginRes.body.token;
  });

  // 🏋️ CREATE WORKOUT
  it("should create a workout", async () => {           // test for creating a workout
    const res = await request(app)
      .post("/api/workouts")
      .set("Authorization", `Bearer ${token}`)
      .send({
        name: "Leg Day",
        description: "Heavy leg workout",
        date: "2025-12-17",
      });

    expect(res.statusCode).toBe(201);
    expect(res.body.name).toBe("Leg Day");

    workoutId = res.body._id; // save for next tests
  });

  // 📥 GET WORKOUTS
  it("should get all workouts for user", async () => {          // test for getting all workouts
    const res = await request(app)
      .get("/api/workouts")
      .set("Authorization", `Bearer ${token}`);

    expect(res.statusCode).toBe(200);
    expect(res.body.length).toBeGreaterThan(0);
  });

  // ✏️ UPDATE WORKOUT
  it("should update a workout", async () => {           // test for updating a workout
    const res = await request(app)
      .put(`/api/workouts/${workoutId}`)
      .set("Authorization", `Bearer ${token}`)
      .send({
        name: "Updated Leg Day",
      });

    expect(res.statusCode).toBe(200);
    expect(res.body.name).toBe("Updated Leg Day");
  });

  // ❌ DELETE WORKOUT
  it("should delete a workout", async () => {       // test for deleting a workout
    const res = await request(app)
      .delete(`/api/workouts/${workoutId}`)
      .set("Authorization", `Bearer ${token}`);

    expect(res.statusCode).toBe(200);
    expect(res.body.message).toBe("Workout deleted successfully");
  });

});
