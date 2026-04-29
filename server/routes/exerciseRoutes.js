const router=require("express").Router();

router.get("/",(req,res)=>{

res.json([

{
name:"Bench Press",
muscle:"Chest",
tips:"Controlled eccentric"
},

{
name:"Squat",
muscle:"Legs",
tips:"Keep spine neutral"
},

{
name:"Deadlift",
muscle:"Back",
tips:"Drive through heels"
}

]);

});

module.exports=router;