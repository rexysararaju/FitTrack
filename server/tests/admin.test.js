//Admin Role Access Tests

import request from "supertest";        //this is for making HTTP requests in tests
import app from "../app.js";
import User from "../models/User.js";
import bcrypt from "bcryptjs";

let adminToken;     // 🔑 store admin JWT here
let userToken;      // 🔑 store user JWT here

describe("Admin Role Access", () => {

  beforeAll(async () => {
    // Create admin directly
    const adminPassword = await bcrypt.hash("123456", 10);

    await User.create({
      name: "Admin",
      email: "admin@test.com",
      password: adminPassword,
      role: "admin",
    });

    // Create normal user
    await request(app).post("/api/auth/register").send({        //this will create a user via the registration endpoint
      name: "User",
      email: "user@test.com",
      password: "123456",
    });

    // Login admin
    const adminLogin = await request(app)       //this will login the admin to get the token
      .post("/api/auth/login")
      .send({ email: "admin@test.com", password: "123456" });

    adminToken = adminLogin.body.token;

    // Login user
    const userLogin = await request(app)
      .post("/api/auth/login")
      .send({ email: "user@test.com", password: "123456" });

    userToken = userLogin.body.token;
  });

  it("allows admin to access admin route", async () => {
    const res = await request(app)
      .get("/api/admin/users")
      .set("Authorization", `Bearer ${adminToken}`);

    expect(res.statusCode).toBe(200);
  });

  it("blocks normal user from admin route", async () => {
    const res = await request(app)
      .get("/api/admin/users")
      .set("Authorization", `Bearer ${userToken}`);

    expect(res.statusCode).toBe(403);
  });

});
