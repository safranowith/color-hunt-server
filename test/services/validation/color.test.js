"const {isHEXColor,isRGBColor}= require('../../../services/validation/color')

describe ('IS RGB COLOR',()=>{
    it ('should return true when the function gets an array with 3 numbers between 0 and 255',()=>{
       const color =[25,168,203]
       const vaild=isRGBColor(color)
    expect(vaild).toBeTruthy()
})
    it('should return true when the array has numric string',()=>{
        const color =['25','168','203','12']
        const vaild=isRGBColor(color)
        expect(vaild).toBeTruthy()
    })
    it('should return false when the array\'s size is not 3',()=>{
        const color1 =[25,168,203,12]
        const color2 =[25,168]
        const vaild1=isRGBColor(color1)
        const vaild2=isRGBColor(color2)
        expect(vaild1).toBeFalsy()
        expect(vaild2).toBeFalsy()
    })
    it('should return false when the number values are not between 0 and 255',()=>{
        const color1=[-6,65,280]
        const valid1=isRGBColor(color1)
        expect(valid1).toBeFalsy()
    })
    describe('ERRORS',()=>{
        it('should throw error when not all values are numeric',()=>{
            expect(()=>isRGBColor([12,'53',54]).toThrow('excepted the values of the color to have numeric value'))

        })
        it('should throw error when color is not array parameter',()=>{
            expect(()=>isRGBColor("454").toThrow('color is not an array'))


        })
    })
   
})
describe('IS HEX COLOR',()=>{
    it('should return true when the function gets a valid string',()=>{
        const color1='#a68b125'
        const color2='#a68b5'
        const color3='#a68?12'
        const color4='a68b12'

        const valid1= isHEXColor(color1)
        const valid2= isHEXColor(color2)
        const valid3= isHEXColor(color3)
        const valid4= isHEXColor(color4)
        
        expect(valid1).toBeFalsy()
        expect(valid2).toBeFalsy()
        expect(valid3).toBeFalsy()
        expect(valid4).toBeFalsy()
    })
    describe('ERRORS',()=>{
        it('should throw error when the color parameter is not a string',()=>{
            const color=1234
            expect(()=>isHEXColor(color)).toThrow(`expected color to be a string,received ${typeof color}`)


        })
    })
})