const router=require("express").Router();

router.get("/",(req,res)=>{

res.json([
{
rank:1,
name:"Iron Beast",
score:12400
},
{
rank:2,
name:"Vrushabh",
score:11200
},
{
rank:3,
name:"Void Titan",
score:9800
}
]);

});

module.exports=router;