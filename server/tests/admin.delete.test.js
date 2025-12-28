import request from "supertest";
import app from "../app.js";
import mongoose from "mongoose";

describe("Admin Delete User", () => {
  let adminToken;
  let userToken;
  let userIdToDelete;

  beforeAll(async () => {
    // Register admin
    await request(app).post("/api/auth/register").send({
      name: "Admin",
      email: "admin@delete.com",
      password: "123456",
    });

    const adminUser = await mongoose.connection
      .collection("users")
      .findOne({ email: "admin@delete.com" });

    await mongoose.connection
      .collection("users")
      .updateOne(
        { _id: adminUser._id },
        { $set: { role: "admin" } }
      );

    const adminLogin = await request(app).post("/api/auth/login").send({
      email: "admin@delete.com",
      password: "123456",
    });

    adminToken = adminLogin.body.token;

    // Register normal user
    const userRes = await request(app).post("/api/auth/register").send({
      name: "User",
      email: "user@delete.com",
      password: "123456",
    });

    userIdToDelete = userRes.body.user.id;

    const userLogin = await request(app).post("/api/auth/login").send({
      email: "user@delete.com",
      password: "123456",
    });

    userToken = userLogin.body.token;
  });

  // ❌ Normal user blocked (403)
  it("blocks normal user from deleting a user", async () => {
    const res = await request(app)
      .delete(`/api/admin/users/${userIdToDelete}`)
      .set("Authorization", `Bearer ${userToken}`);

    expect(res.statusCode).toBe(403);
  });

  // ❌ No token blocked (401)
  it("blocks delete without token", async () => {
    const res = await request(app)
      .delete(`/api/admin/users/${userIdToDelete}`);

    expect(res.statusCode).toBe(401);
  });

  // ✅ Admin deletes user (RUN LAST)
  it("allows admin to delete a user", async () => {
    const res = await request(app)
      .delete(`/api/admin/users/${userIdToDelete}`)
      .set("Authorization", `Bearer ${adminToken}`);

    expect(res.statusCode).toBe(200);
    expect(res.body.message).toMatch(/deleted/i);
  });
});
