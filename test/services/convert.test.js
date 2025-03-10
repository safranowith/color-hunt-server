const {convertRGBtoHEX}=require('../../services/convert')

describe('CONVERT RGB TO HEX',()=>{
    it ('should convert an RGB array color combination to HEX notaation ',()=>{
        const hex=convertRGBtoHEX([56,230,85])
        expect(hex).toEqual('#38E655')
    })
    it('should add zero when teh hex notation is less than 10',()=>{
        const hex=convertRGBtoHEX([12,5,11])
        expect(hex).toEqual('#0C050B')
    })
})
// this page is run o.k