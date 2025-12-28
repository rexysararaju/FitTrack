import mongoose from "mongoose";
import { MongoMemoryServer } from "mongodb-memory-server";

let mongo;

beforeAll(async () => {         //start a new in-memory mongo server before tests run
  mongo = await MongoMemoryServer.create();
  const uri = mongo.getUri();
  await mongoose.connect(uri);
});

afterAll(async () => {          // after all tests have run, stop the in-memory mongo server and close mongoose connection
  await mongoose.connection.dropDatabase();
  await mongoose.connection.close();
  await mongo.stop();
});
