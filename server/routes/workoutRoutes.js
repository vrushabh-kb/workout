const router=require("express").Router();
const Workout=require("../models/Workout");


//save workout
router.post("/add",async(req,res)=>{

try{

const workout=
await Workout.create(req.body);

res.json({
message:"Workout Saved",
workout
});

}

catch(err){
res.status(500).json({
error:err.message
});
}

});



//history
router.get("/",async(req,res)=>{

const workouts=
await Workout.find();

res.json(workouts);

});



//progressive overload
router.get("/overload/:weight",(req,res)=>{

let last=
parseFloat(req.params.weight);

let suggested=
(last*1.025).toFixed(1);

res.json({
lastSession:last,
suggestedWeight:suggested
});

});

module.exports=router;