import { betterAuth } from "better-auth";
import { mongodbAdapter } from "@better-auth/mongo-adapter";
import { MongoClient } from "mongodb";

const client = new MongoClient(process.env.MONGO_DB_URI);

export const auth = betterAuth({
  database: mongodbAdapter(client.db(process.env.AUTH_DB_NAME), {
    client,
  }),

  emailAndPassword: {
    enabled: true,
  },
  user:{
    additionalFields:{
      role:{
        default:"seeker"
      }
    }
  }
});