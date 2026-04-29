const mongoose = require("mongoose");

const workoutSchema = new mongoose.Schema({

user:{
type:String
},

workoutName:{
type:String
},

volume:{
type:Number
},

duration:{
type:String
},

exercises:[
{
name:String,
sets:Number,
reps:Number,
weight:Number
}
]

});

module.exports = mongoose.model(
"Workout",
workoutSchema
);