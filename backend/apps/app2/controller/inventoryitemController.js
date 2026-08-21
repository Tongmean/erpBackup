const Service = require('../service/inventoryitemService')

// const { leftJoin } = require('../../../ultils/leftJoin') 
const {createColumnDefs} = require('../../../ultils/getColumn')
// const dbconnect = require('../../../middleWare/Dbconnect');
// const { pivotERPData } = require('../utility/pivotUltility');
//mat
const inventoryitemController = async (req, res) => {
    try {
        const result = await Service.getAllinventoryItem();
        const resultMap = result.map(({ code, usage, matunitprefix, inventoryprefix, company, ...rest }) => rest)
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
    inventoryitemController,

};