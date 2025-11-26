// var fs=require('fs')
// var os=require('os');
// var user=os.userInfo();
// console.log(user);
// console.log(user.username);
// fs.appendFile('greet.txt',`Hi ${user.username}`,()=>{
//     console.log('file created');
// });
// const note=require('./notes')
// console.log(note.a);
// console.log(note.c(8));
var _=require('lodash')
var data=["hell","hi",1,2,3,7,6,1,1,2]
var filter=_.uniq(data)
console.log(filter)
console.log(_.isString(3)) // used to return t/f on string