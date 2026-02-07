const express = require("express"); // Imports Express, a Node.js web framework, used to create APIs, handle routes (GET, POST, etc.), and manage middleware; Without Express, writing servers in Node is painful.
const mongoose = require("mongoose"); //Mongoose is an ODM (Object Data Modeling) library for MongoDB that helps with connecting to MongoDB, defining schemas and models, and validating data, instead of using raw MongoDB queries.
const cors = require("cors"); // is used to enable Cross-Origin Resource Sharing (CORS), which allows your backend API to accept requests from different origins (different domain, port, or protocol), such as a React frontend running on another port.
require("dotenv").config();
const authRoutes = require("./routes/authRoutes");
const app = express();
app.use(cors());
app.use(express.json()); // read json body
mongoose.connect(process.env.MONGO_URI)
.then(()=>console.log("mongodb Atlas conncted prasad"))
.catch(err=>console.log(err))
app.use("/api/auth", authRoutes);
app.listen(5000,()=>{
    console.log("server running on port- 5000")
})
