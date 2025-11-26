const express=require('express')
const router=express.Router();
const Menu=require('./../models/menu')


router.post('/',async (req,res)=>{
    try{
        const data=req.body;
        const m=new Menu(data);
        const save=await m.save();
        console.log('Data Save');
        res.status(200).json(save)
    }
    catch (err) {
        console.log(err);
    res.status(500).json({error:'Internal Server Error'})
    }
})

router.get('/',async (req,res)=>{
try{
    const data=await Menu.find();
    console.log('data fetched');
    res.status(200).json(data);
    // res.status(201).json({ message: 'Data saved successfully', data: save });
}catch(err){
 res.status(500).json({error:'Internal Server Error'})
}
})

router.get('/:taste',async (req,res)=>{
    try{
    const taste=req.params.taste;
    if(taste=='sweet' ||taste=='spicy'){
        const response=await Menu.find({taste:taste});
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
        const response=await Menu.findByIdAndUpdate(id,up,{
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
        
        const response=await Menu.findByIdAndDelete(id)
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