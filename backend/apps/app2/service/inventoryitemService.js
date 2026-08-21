const dbconnect = require('../../../middleware/Dbconnect');
const { leftJoin } = require('../../../ultils/leftJoin') 
const {matUnitPrefixes, inventoryPrefixes} = require('../StaticValue')
const {sortByField} = require('../../../ultils/sortbyDatefield')
//
const getAllinventoryItem = async () => {
       
        const mysql =`
            SELECT DISTINCT
                inv.inv_inventoryuserid,
                company.companyuserid,
                regexp_replace(inv.inv_inventoryuserid, '[^A-Za-z]', '', 'g') AS inventoryprefix,
                vendor.entity_firstname AS vendor_name,
                customer.entity_firstname AS customer_name,
                
                mat.matuserid,
                
                -- Corrected string concatenation line
                CASE 
                    WHEN mat.unituserid IS NOT NULL THEN mat.mat || ' (' || mat.unituserid || ')'
                    ELSE mat.mat
                END AS mat,
                matunitcat.matcategory,
                matunitcat.matunitprefix,
                inv.inv_date,
                inv.quantity,
                inv.unitcost,
                inv.cost
                
                
            FROM public.ininventoryitem_tbl inv

            -- 1. Vendor
            LEFT JOIN public.maentity_tll vendor
                ON inv.vendorid = vendor.entityid
                AND vendor.localeid = 'THA'

            -- 2. Customer
            LEFT JOIN public.maentity_tll customer
                ON inv.customerid = customer.entityid
                AND customer.localeid = 'THA'

            -- 3. Material and Unit
            LEFT JOIN (
                SELECT 
                    m_tbl.matid,
                    m_tbl.matuserid,
                    m_tll.mat,
                    u_tbl.unituserid
                FROM public.mmmat_tbl m_tbl
                LEFT JOIN public.mmmat_tll m_tll
                    ON m_tll.matid = m_tbl.matid
                LEFT JOIN public.maunit_tbl u_tbl
                    ON u_tbl.unitid = m_tbl.unitid
                WHERE m_tll.localeid = 'THA' 
            ) AS mat
                ON mat.matid = inv.matid

            -- 4. Material Unit Category
            LEFT JOIN (
                SELECT 
                    LEFT(matunitid, 2) AS matunitprefix,
                    public.mmmatunit_tbl.matid,
                    public.mmmatcategory_tll.matcategory
                FROM public.mmmatunit_tbl
                LEFT JOIN public.mmmatcategory_tll
                    ON public.mmmatcategory_tll.matcategoryid = public.mmmatunit_tbl.matcategoryid
                WHERE public.mmmatcategory_tll.localeid = 'THA'
            ) AS matunitcat
                ON matunitcat.matid = inv.matid

            -- 5. Company
            LEFT JOIN (
                SELECT 
                    public.macompany_tbl.companyuserid,
                    public.ininventory_tbl.inventoryuserid
                FROM public.ininventory_tbl
                LEFT JOIN public.macompany_tbl
                    ON public.macompany_tbl.companyid = public.ininventory_tbl.companyid
            ) AS company
                ON company.inventoryuserid = inv.inv_inventoryuserid

            WHERE 
                inv.inv_date >= date_trunc('year', CURRENT_DATE) - INTERVAL '1 year'
                AND (inv.inv_inventoryuserid LIKE '%DU%' OR inv.inv_inventoryuserid LIKE '%MR%')
            ORDER BY inv.inv_date DESC

        `
        const result= (await dbconnect.query(mysql)).rows;
        const resultJoinunitmatprefix = leftJoin(result, matUnitPrefixes, 'matunitprefix', 'matunitprefix');
        const resultJoininventoryprefix = leftJoin(resultJoinunitmatprefix, inventoryPrefixes, 'inventoryprefix', 'code');

        // console.log('resultMat', resultMat)
        // console.log('resultMatcatAndunit', resultMatcatAndunit[0])
        // console.log('resultJoinprefix', resultJoinprefix)
        // console.log('matUnitPrefixes', matUnitPrefixes)
        // console.log('result', result[0])
        return resultJoininventoryprefix
}



module.exports = {
    
    getAllinventoryItem

};