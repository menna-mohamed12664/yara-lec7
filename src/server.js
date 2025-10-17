


//SQL     mysql

//NOSQL  MngoDB    MERN
//  [
   // {"name" : "yara"}
// ]
/////////////////////////////////
//robo 3t 0I
////////////////////////////
const mongodb=require("mongodb")
const mongoClient=mongodb.MongoClient
const hostURL="mongodb://127.0.0.1:27017"
const dbname="proj-1"


mongoClient.connect (hostURL ,(err , res)=>{
   if(err){
      return console.log(`found err ${err}`)
   }

    console.log (`All pref${res}`)


const db=res.db(dbname)
//insertOne(doc , op , callback)
//db.collection("users").insertOne({
  // name:"yara",
  // age:21,
//},(err,res)=>{
  // if(err){
    //  console.log(err)
   //}
   //console.log(res.insertedId)
//});


//طريقة حديثة واسهل
const users =[
   {name:"ahmed",age:25},
   {name:"yara",age:21},
   {name:"yazen",age:2},
   {name:"alaa",age:20}
]

//db.collection("users").insertMany(users)
//.then(res=>console.log(res.insertedCount))
//.catch(err=>console.log(err))



//db.collection("users").findOne({_id:mongodb.ObjectId("68e8b3c83231543cef169086")})
//.then(res=>console.log(res))
//.catch(err=>console.log(err))

db.collection("users").countDocuments()
.then(count=>{
   if(count===0){
      return db.collection("users").insertMany(users)
   }else{
      console.log(`this data already exit!`)
   }
}).then(res=>{
   if(res) console.log(res.insertedCount)
}).catch(err=>console.log(err))

//db.collection("users").find({age:25}).toArray()
//.then(res=>console.log(res))
//.catch(err=>console.log(err))










//update opreations
//set
//inc
db.collection("users").updateOne({_id:mongodb.ObjectId("68e8c510895cb4fc3d7add84")},{
   $set:{name:"khaled"},
   $set:{city:"cairo"},
   $inc:{age:5},
   $push:{skils:"drow"}
}) .then(res=>console.log(res.modifiedCount))
   .catch(err=>console.log(err))



  db.collection("users").find({age : {$gt:25}}).toArray()
  .then(res=>console.log(res))
  .catch(err=>console.log(err))

db.collection("users").updateMany({age:20},{
   $set:{age:50}
}) 
  .then(res=>console.log(res.modifiedCount))
  .catch(err=>console.log(err))


  //delete
db.collection("users").deleteOne({_id:mongodb.ObjectId("68e8c510895cb4fc3d7add84") 
  
}).then(res=>console.log(res.deletedCount))
  .catch(err=>console.log(err))
//////////////////////////////////////////////////////////
  db.collection("users").deleteOne({_id:mongodb.ObjectId("68f1d4efa599d228263677c1") },{
   $set : {age : 50},
   $set :{city:"cairo"},
   $unset:{city:"cairo"},
   $pull:{age:[1]}
  }).then(res=>console.log(res.deletedCount))
  .catch(err=>console.log(err))

  

});

//اوو
//db.collection("users").insertMany(
  // [
     // {name:"ahmed",age:25},
     // { name:"yara",age:21},
      //{name:"yazen",age:2},     //{name:"alaa",age:20}
  // ],
   //(err,res)=>{
      //if(err){
      //   console.log(err)
    
    //  console.log(res.insertedCount)
   //}
//)
 //})