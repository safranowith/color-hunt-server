// בס"ד

function isRGBColor(color){
   if (!Array.isArray(color)) {
   }

   const allNumbers = color.every(num => !isNaN(num))
   if (allNumbers) {
       if (color.length === 3) {
           return color.every(c1 => c1 >= 0 && c1 <= 255)
       }
       else { return false }
   }
   else {
       throw TypeError('excepted the values of the color to have numeric value')
   }


   
}

   //   if(!Array.isArray(color)){ 
   //      throw TypeError (`color RGB must have array ,received ${typeof color}`)
   //   }
   //   const allNumbers=color.every(num=> !isNaN (num))
   //   if(allNumbers){
   //      if(color.length===3){
   //          return  color.every(c1=>c1>=0&& c1<=255)
   //   }
   //      else{
   //        return false}
   //     }
   //  else{
   //         throw TypeError('expected the values ')
   //     }
      

    // let cnt=0;
    // if(Array.isArray(color)){
    //     if(color.length == 4){
    //         for(let i=0;i<4;i++){
    //             if(color[i].length==3){
    //                 for(let j=0;j<3;j++){
    //                     if(typeof(color[i][j])=="number"){
    //                         cnt++;
    //                     }
    //                 }
    //             }
    //         }
                
    //     }
    // }
    // if(cnt == 12 ){
    //     return true;
    // }
    // return false;
   


function isHEXColor(color){
    cnt=0;
    if(typeof color !== "string") {
      throw TypeError(`expected color to be a string,received ${typeof color}`)
   }

    const reghex=/^#[0-9a-fA-F]{6}$/
    return reghex.test(color)
    // if(typeof(color)=="string"){
    //     if(color[0]=="#"){
    //         color.toUpperCase();
    //         console.log(color)
    //          for(let i=1;i<color.length;i++){
    //             if(color[i]<="F"){
    //                 cnt++;
    //             }
    //          }
    //     }
           
    // }
    // if(cnt == color.length-1){
    //     return true
    // }
    
    // return false

}
module.exports={isHEXColor,isRGBColor}
console.log(isHEXColor("#f4dfid"))
console.log(isRGBColor([[12,45,678],[33,34,45],[23,34,45],[1,38,41]]))