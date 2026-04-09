const express = require("express");
const mongoose = require("mongoose");
const cors = require("cors");

const app = express();

app.use(express.json());
app.use(cors());
app.use(express.static("public"));

mongoose.connect("mongodb://127.0.0.1:27017/jobportal");

const User = require("./models/User");
const Job = require("./models/Job");

// Register
app.post("/register", async(req,res)=>{
const user = new User(req.body);
await user.save();
res.send("User Registered");
});

// Login
app.post("/login", async(req,res)=>{
const user = await User.findOne(req.body);
if(user){
res.send("Login Success");
}else{
res.send("Invalid Credentials");
}
});

// Add Job
app.post("/addjob", async(req,res)=>{
const job = new Job(req.body);
await job.save();
res.send("Job Added");
});

// Get Jobs
app.get("/jobs", async(req,res)=>{
const jobs = await Job.find();
res.json(jobs);
});

app.listen(5000,()=>{
console.log("Server Running");
});