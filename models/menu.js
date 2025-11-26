const mongoose=require('mongoose')
const schema=new mongoose.Schema({
    name:{
        type:String,
        required:true
    },
     price:{
        type:Number,
        required:true
    },
     taste:{
        type:String,
        enum:['sweet','spicy'],
        required:true
    },
     drink:{
        type:Boolean,
        default:false
    }
     
});

const Menu=mongoose.model('Menu',schema);
module.exports=Menu;