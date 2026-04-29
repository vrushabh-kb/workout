const express = require("express");
const mongoose = require("mongoose");
const cors = require("cors");
require("dotenv").config();

const app = express();

app.use(cors());
app.use(express.json());


// MongoDB Connection
mongoose.connect(
process.env.MONGO_URI,
{
serverSelectionTimeoutMS:5000
}
)

.then(()=>{
console.log("Mongo Connected");
})

.catch(err=>{
console.log(err);
});



// Routes
app.use(
"/api/auth",
require("./routes/authRoutes")
);

app.use(
"/api/workouts",
require("./routes/workoutRoutes")
);

app.use(
"/api/analytics",
require("./routes/analyticsRoutes")
);

app.use(
"/api/leaderboard",
require("./routes/leaderboardRoutes")
);

app.use(
"/api/exercises",
require("./routes/exerciseRoutes")
);


// Root Route
app.get("/",(req,res)=>{
res.send("IronTrack API Running");
});


// Server
const PORT =
process.env.PORT || 5000;

app.listen(PORT,()=>{
console.log(
`Server running on port ${PORT}`
);
});