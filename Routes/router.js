const express=require('express')
const router=express.Router();
const Person=require('./../models/person')

router.post('/', async (req, res) => {
    try {
        const data = req.body;
        const p = new Person(data);

        const save = await p.save();
        //  res.status(201).json({ message: 'Data saved successfully', data: save });
        res.status(200).json(save)
    } catch (err) {
        console.log(err);
    res.status(500).json({error:'Internal Server Error'})
    }
})

router.get('/',async (req,res)=>{
try{
    const data=await Person.find();
    console.log('data fetched');
    res.status(200).json(data);
}catch(err){
 res.status(500).json({error:'Internal Server Error'})
}
})

router.get('/:work',async (req,res)=>{
    try{
    const work=req.params.work;
    if(work=='chef' ||work=='manager'||work=='waiter'){
        const response=await Person.find({work:work});
        console.log('response fetched');
        res.status(200).json(response);
    }else{
        res.status(404).json({error:'Invalid work type'});
    }
}
catch(err){
 res.status(500).json({error:'Internal Server Error'})
}

})

router.put('/:id',async (req,res)=>{
    try{
        const id=req.params.id;
        const up=req.body;
        const response=await Person.findByIdAndUpdate(id,up,{
          new: true, //Return update doc
          runValidators:true  //run Mongoose validation
        })
        if(!response){
            return res.status(400).json({error:'Person not found'})
        }
        console.log('data updated');
         res.status(200).json(response);
    }
    catch(err){
 res.status(500).json({error:'Internal Server Error'})
}
})

router.delete('/:id',async (req,res)=>{
    try{
        const id=req.params.id;
        
        const response=await Person.findByIdAndDelete(id)
        if(!response){
            return res.status(400).json({error:'Person not found'})
        }
        console.log('data deleted');
         res.status(200).json({message:'Person deleted '});
    }
    catch(err){
 res.status(500).json({error:'Internal Server Error'})
}
})




module.exports=router