const dbconnect = require('../../../middleware/Dbconnect');
const { leftJoin } = require('../../../ultils/leftJoin') 
const {matUnitPrefixes} = require('../StaticValue')
const {sortByField} = require('../../../ultils/sortbyDatefield')
//
const getAllmatAndmatCatandmatUnit = async () => {
        const mysqlMat =`
        SELECT 
            public.mmmat_tbl.matid,
            public.mmmat_tbl.matuserid,
            public.mmmat_tll.mat,
            public.maunit_tbl.unituserid
        FROM public.mmmat_tbl
        LEFT JOIN public.mmmat_tll
            ON public.mmmat_tll.matid = public.mmmat_tbl.matid
        LEFT JOIN public.maunit_tbl
            ON public.maunit_tbl.unitid = public.mmmat_tbl.unitid

        WHERE public.mmmat_tll.localeid = 'THA' 

        `
        const resultMat = (await dbconnect.query(mysqlMat)).rows;
        const mysqlMatcatAndunit =`
        SELECT 
            LEFT(matunitid, 2) AS matunitprefix,
            public.mmmatunit_tbl.matid,
            public.mmmatcategory_tll.matcategory,
            public.mmmatunit_tbl.st_updated,
            public.aduser_tbl.username
        FROM public.mmmatunit_tbl
        LEFT JOIN public.aduser_tbl
            ON public.aduser_tbl.userid = public.mmmatunit_tbl.uid_updated
        LEFT JOIN public.mmmatcategory_tll
            ON public.mmmatcategory_tll.matcategoryid = public.mmmatunit_tbl.matcategoryid
        WHERE public.mmmatcategory_tll.localeid = 'THA'
        ORDER BY st_updated DESC

        `
        const resultMatcatAndunit = (await dbconnect.query(mysqlMatcatAndunit)).rows;

        const mysqlMatcompany =`
        SELECT 
            public.mmmatunit_tbl.matid,
            public.macompany_tbl.companyuserid
        FROM public.mmmatunitcompany_tbl
        LEFT JOIN public.macompany_tbl
            ON public.macompany_tbl.companyid = public.mmmatunitcompany_tbl.companyid
        LEFT JOIN public.mmmatunit_tbl
            ON public.mmmatunit_tbl.matunitid = public.mmmatunitcompany_tbl.matunitid

        `
        const resultMatcompany = (await dbconnect.query(mysqlMatcompany)).rows;
        const resultJoinprefix = leftJoin(resultMatcatAndunit, matUnitPrefixes, 'matunitprefix', 'matunitprefix');
        const result = sortByField(leftJoin((resultMat), resultJoinprefix, 'matid', 'matid'), 'st_updated', 'desc');
        const final = leftJoin(result, resultMatcompany, 'matid', 'matid')
        // console.log('resultMat', resultMat)
        // console.log('resultMatcatAndunit', resultMatcatAndunit[0])
        // console.log('resultJoinprefix', resultJoinprefix)
        // console.log('matUnitPrefixes', matUnitPrefixes)
        // console.log('result', result[0])
        return final
}



module.exports = {
    
    getAllmatAndmatCatandmatUnit

};