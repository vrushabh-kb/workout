const router = require("express").Router();
const bcrypt = require("bcryptjs");
const jwt = require("jsonwebtoken");

const User = require("../models/User");


// REGISTER
router.post("/register", async (req,res)=>{

try{

const {name,email,password}=req.body;

if(!name || !email || !password){
return res.status(400).json({
message:"Fill all fields"
});
}

const existingUser=
await User.findOne({email});

if(existingUser){
return res.status(400)
.json("User already exists");
}

const hashedPassword=
await bcrypt.hash(password,10);

const user=
await User.create({
name,
email,
password:hashedPassword
});

res.json({
message:"Registered Successfully",
user
});

}

catch(err){
res.status(500).json({
error:err.message
});
}

});



// LOGIN
router.post("/login", async(req,res)=>{

try{

const {email,password}=req.body;

const user=
await User.findOne({email});

if(!user){
return res.status(400)
.json("User not found");
}

const validPassword=
await bcrypt.compare(
password,
user.password
);

if(!validPassword){
return res.status(400)
.json("Wrong password");
}

const token=
jwt.sign(
{id:user._id},
process.env.JWT_SECRET
);

res.json({
message:"Login Success",
token,
user
});

}

catch(err){
res.status(500).json({
error:err.message
});
}

});


module.exports = router;