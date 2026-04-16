const express = require('express');
const app = express();
var users =[{
    name:"Adam",
    kidneys:[{
        healthy:false
    }]

}];

app.use(express.json()); // parse json body on server

app.get("/" , function(req , res){

    //logic for Kidneys
    const john_kidneys=users[0].kidneys;
    const number_of_kidneys=john_kidneys.length;
    let healthy_kidneys=0;
    for(let i= 0 ; i < john_kidneys.length ; i++){
        if(john_kidneys[i].healthy){
            healthy_kidneys++;
        }
    }
    
    const Unhealthy_kidneys=number_of_kidneys-healthy_kidneys;
    res.json({
        number_of_kidneys,
        healthy_kidneys,
        Unhealthy_kidneys,
    })

})


app.post('/' , function(req,res){

    //add a new kidney 

    const isHealthy=req.body.isHealthy;
    users[0].kidneys.push({
        healthy:isHealthy
    })

    res.json({
        msg:"Done!"
    })



})



app.put('/' , function(req,res){ //replace unhealthy kidney to healthy
    for(let i= 0 ; i< users[0].kidneys.length ; i++){
        users[0].kidneys[i].healthy=true;

        
    }

    res.json({});


})

app.delete('/' , function(req,res){
    
    //create a new array and push all the healthy kidneys in it only
    const newKidneys=[]
    for(let i=0 ; i<users[0].kidneys.length ; i++){
        if(users[0].kidneys[i].healthy){
            newKidneys.push({
                healthy:true
            })

        }
        
        
    }
      users[0].kidneys=newKidneys
      res.json({
        msg:"delete successfully"
      })
})

app.listen(3000);