import request from "supertest";
import app from "../app.js";

let token; // 🔑 store JWT here

describe("Auth API", () => {

  // 🔹 REGISTER
  it("should register a user", async () => {
    const res = await request(app)
      .post("/api/auth/register")
      .send({
        name: "Test User",
        email: "test@test.com",
        password: "123456",
      });

    expect(res.statusCode).toBe(201);
    expect(res.body.token).toBeDefined();
  });

  // 🔹 LOGIN
  it("should login an existing user", async () => {
    const res = await request(app)
      .post("/api/auth/login")
      .send({
        email: "test@test.com",
        password: "123456",
      });

    expect(res.statusCode).toBe(200);
    expect(res.body.token).toBeDefined();

    token = res.body.token; // ⭐ save token
  });

  // 🔹 PROTECTED ROUTE (WITH TOKEN)
  it("should access protected route with valid token", async () => {
    const res = await request(app)
      .get("/api/users/profile")
      .set("Authorization", `Bearer ${token}`);

    expect(res.statusCode).toBe(200);
    expect(res.body.email).toBe("test@test.com");
  });

  // 🔹 PROTECTED ROUTE (WITHOUT TOKEN)
  it("should deny access without token", async () => {
    const res = await request(app)
      .get("/api/users/profile");

    expect(res.statusCode).toBe(401);
  });

});
