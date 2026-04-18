import mongoose from "mongoose";

export async function connectDB() {
  const dbname = "ExpenseTracker";
  try {
    const db = await mongoose.connect(process.env.DB_URL);
          

    // await mongoose.connect("mongodb+srv://patraabhinav12_db_user:33DcYVGsmiXoZh6r@cluster0.smyqrtr.mongodb.net/")
    console.log("Database connected");
  } catch (err) {
    console.log(err);
    console.log("Could Not Connect to the Database");
    process.exit(1);
  }
}


process.on("SIGINT", async () => {
  await mongoose.disconnect();
  console.log("Database Disconnected!");
  process.exit(0);
});
