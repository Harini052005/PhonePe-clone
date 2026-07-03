const mongoose = require("mongoose");
const bcrypt = require("bcryptjs");
const dotenv = require("dotenv");

const User = require("./src/models/User");
const Transaction = require("./src/models/Transaction");

dotenv.config();

const password = "password123";
const mpin = "1234";

const users = [
    {
        name: "Harini S",
        email: "harini@example.com",
        phone: "9876543210",
        upiId: "harini@phonepe",
        balance: 15000
    },
    {
        name: "Rahul Kumar",
        email: "rahul@example.com",
        phone: "9876543211",
        upiId: "rahul@phonepe",
        balance: 8200
    },
    {
        name: "Priya Sharma",
        email: "priya@example.com",
        phone: "9876543212",
        upiId: "priya@phonepe",
        balance: 12450
    },
    {
        name: "Amit Verma",
        email: "amit@example.com",
        phone: "9876543213",
        upiId: "amit@phonepe",
        balance: 5600
    }
];

const seedData = async () => {
    try {
        if (!process.env.MONGO_URI) {
            throw new Error("MONGO_URI is missing in .env");
        }

        await mongoose.connect(process.env.MONGO_URI);
        console.log("MongoDB connected");

        await Transaction.deleteMany();
        await User.deleteMany();

        const hashedPassword = await bcrypt.hash(password, 10);
        const hashedMpin = await bcrypt.hash(mpin, 10);

        const createdUsers = await User.insertMany(
            users.map((user) => ({
                ...user,
                password: hashedPassword,
                mpin: hashedMpin
            }))
        );

        const [harini, rahul, priya, amit] = createdUsers;

        await Transaction.insertMany([
            {
                sender: harini._id,
                receiver: rahul._id,
                amount: 1200,
                types: "TRANSFER",
                status: "COMPLETED"
            },
            {
                sender: priya._id,
                receiver: harini._id,
                amount: 750,
                types: "TRANSFER",
                status: "COMPLETED"
            },
            {
                sender: rahul._id,
                receiver: rahul._id,
                amount: 5000,
                types: "ADD_MONEY_WALLET",
                status: "COMPLETED"
            },
            {
                sender: amit._id,
                receiver: amit._id,
                amount: 1100,
                billerName: "Tamil Nadu Electricity Board",
                types: "BILL_PAYMENT",
                status: "COMPLETED"
            },
            {
                sender: harini._id,
                receiver: harini._id,
                amount: 2000,
                types: "WITHDRAWAL",
                status: "COMPLETED"
            },
            {
                sender: rahul._id,
                receiver: priya._id,
                amount: 300,
                types: "TRANSFER",
                status: "PENDING"
            }
        ]);

        console.log("Dummy data seeded successfully");
        console.log(`Login password for all users: ${password}`);
        console.log(`MPIN for all users: ${mpin}`);
        process.exit(0);
    }
    catch (error) {
        console.error("Seeding failed:", error.message);
        process.exit(1);
    }
};

seedData();
