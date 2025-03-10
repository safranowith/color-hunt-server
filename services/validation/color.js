// בס"ד

function isRGBColor(color){
   if (!Array.isArray(color)) {
    throw TypeError(`color RGB must have array, received ${typeof color}`)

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

  
function isHEXColor(color){
   
    if(typeof color !== "string") {
      throw TypeError(`expected color to be a string,received ${typeof color}`)
   }

    const reghex=/^#[0-9a-fA-F]{6}$/
    return reghex.test(color)
    

}
module.exports={isHEXColor,isRGBColor}
//console.log(isHEXColor("#f4dfid"))
//console.log(isRGBColor([[12,45,678],[33,34,45],[23,34,45],[1,38,41]]))