const Service = require('../service/matService')

// const { leftJoin } = require('../../../ultils/leftJoin') 
const {createColumnDefs} = require('../../../ultils/getColumn')
// const dbconnect = require('../../../middleWare/Dbconnect');
// const { pivotERPData } = require('../utility/pivotUltility');
//mat
const matController = async (req, res) => {
    try {
        const result = await Service.getAllmatAndmatCatandmatUnit();
        const resultMap = result.map(i=>({
            matid: i.matid,
            companyuserid: i.companyuserid,
            familyname: i.familyname,
            matcategory: i.matcategory,
            matuserid: i.matuserid,
            mat: i.mat,
            unituserid: i.unituserid,
            st_updated: i.st_updated,
            username: i.username,
            
        }))
        const columnDefs = createColumnDefs(resultMap);
        res.status(200).json({
            success: true,
            msg: 'ดึงข้อมูลทั้งหมดได้สำเร็จ',
            data: resultMap,
            columnDefs:columnDefs
        });

    } catch (error) {
        console.error(error);
        res.status(500).json({
        success: false,
        msg: 'มีปัญหาเกิดขึ้นระหว่างการดึงข้อมูล',
        error: error.message
        });
    }
};



module.exports = {
    matController,

};