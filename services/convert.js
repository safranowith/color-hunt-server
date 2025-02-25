//convert an array of RGB to hex notation

function convertRGBtoHEX(color){
 
    const c=color.reduce((hex,i)=>hex+=i.toString(16).padStart(2,'0'),'#')
    return c.toUpperCase()


}
convertRGBtoHEX([56, 230, 85])
module.exports={convertRGBtoHEX}