import request from "supertest";
import app from "../app.js";

let token;      // 🔑 store JWT here

describe("Auth API – Negative Tests", () => {       // describe block for negative auth tests

  // Setup user once
  beforeAll(async () => {
    await request(app)
      .post("/api/auth/register")
      .send({
        name: "Negative User",
        email: "negative@test.com",
        password: "123456",
      });

    const loginRes = await request(app)     // login to get token
      .post("/api/auth/login")
      .send({
        email: "negative@test.com",
        password: "123456",
      });

    token = loginRes.body.token;
  });

  // ❌ Duplicate registration
  it("should NOT allow duplicate email registration", async () => {         // test for duplicate registration
    const res = await request(app)
      .post("/api/auth/register")
      .send({
        name: "Duplicate User",
        email: "negative@test.com",
        password: "123456",
      });

    expect(res.statusCode).toBe(400);
  });

  // ❌ Wrong password
  it("should NOT login with wrong password", async () => {
    const res = await request(app)
      .post("/api/auth/login")
      .send({
        email: "negative@test.com",
        password: "wrongpassword",
      });

    expect(res.statusCode).toBe(400);
  });

  // ❌ Invalid token
  it("should deny access with invalid token", async () => {
    const res = await request(app)
      .get("/api/users/profile")
      .set("Authorization", "Bearer invalidtoken");

    expect(res.statusCode).toBe(401);
  });

  // ❌ Missing token
  it("should deny access without token", async () => {
    const res = await request(app)
      .get("/api/users/profile");

    expect(res.statusCode).toBe(401);
  });

});
