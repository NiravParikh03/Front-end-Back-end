import mongoose from "mongoose";
import dotenv from "dotenv";
import { faker } from "@faker-js/faker";

dotenv.config();

mongoose.connect(process.env.MONGO_URI)
    .then(() => console.log("✅ Connected to MongoDB"))
    .catch((err) => console.log("❌ Error:", err));

const userSchema = new mongoose.Schema({
    name: String,
    email: String,
    age: Number,
});

const User = mongoose.model("User", userSchema);

const seedUsers = async () => {
    await User.deleteMany(); // clear old data

    const users = Array.from({ length: 10 }, () => ({
        name: faker.person.fullName(),
        email: faker.internet.email(),
        age: faker.number.int({ min: 18, max: 60 }),
    }));

    await User.insertMany(users);
    console.log("✅ 10 fake users added!");
    mongoose.connection.close();
};

seedUsers();
