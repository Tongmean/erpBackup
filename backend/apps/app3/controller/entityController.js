const Service = require('../service/entityService')

// const { leftJoin } = require('../../../ultils/leftJoin') 
const {createColumnDefs} = require('../../../ultils/getColumn')
// const dbconnect = require('../../../middleWare/Dbconnect');
// const { pivotERPData } = require('../utility/pivotUltility');
//mat
const entityController = async (req, res) => {
    try {
        const result = await Service.getAllentityname();
        // const resultMap = result.map(i=>({
        //     matid: i.matid,
        //     companyuserid: i.companyuserid,
        //     familyname: i.familyname,
        //     matcategory: i.matcategory,
        //     matuserid: i.matuserid,
        //     mat: i.mat,
        //     unituserid: i.unituserid,
        //     st_updated: i.st_updated,
        //     username: i.username,
            
        // }))
        const columnDefs = createColumnDefs(result);
        res.status(200).json({
            success: true,
            msg: 'ดึงข้อมูลทั้งหมดได้สำเร็จ',
            data: result,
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
    entityController,

};