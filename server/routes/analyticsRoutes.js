const router=require("express").Router();

router.get("/",(req,res)=>{

res.json({
streak:42,
weeklyVolume:18500,
weightTrend:[
82,
82.5,
83,
83.2
],
heatmap:[
1,1,0,1,1,1,0
]
});

});

module.exports=router;