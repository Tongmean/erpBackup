const dbconnect = require('../../../middleware/Dbconnect');
const { leftJoin } = require('../../../ultils/leftJoin') 
const {sortByField} = require('../../../ultils/sortbyDatefield')
//
const getAllentityname = async () => {
        const mysql =`
        SELECT 
            tbl.entityid,
            tbl.entityuserid,
            tll_pivot."entity_name(TH)",
            tll_pivot."entity_name(ENG)",
            tbl.st_updated,
            public.aduser_tbl.username
        FROM public.maentity_tbl AS tbl
        LEFT JOIN (
            SELECT 
                entityid,
                MAX(CASE WHEN localeid = 'THA' THEN entity_firstname || '(' || branchtaxname || ')' END) AS "entity_name(TH)",
                MAX(CASE WHEN localeid = 'ENG' THEN entity_firstname || '(' || branchtaxname || ')' END) AS "entity_name(ENG)"
            FROM public.maentity_tll
            GROUP BY entityid
        ) AS tll_pivot 
            ON tbl.entityid = tll_pivot.entityid
        LEFT JOIN public.aduser_tbl
            ON public.aduser_tbl.userid = tbl.uid_updated
        ORDER BY tbl.st_updated DESC

        `
        const result = (await dbconnect.query(mysql)).rows;


        return result
}

const getAllentityaddressbyentityid = async (payload) => {
        const mysql =`
        SELECT 
            public.maentityaddress_tbl.entityaddressid, entityid,
            entityaddressname, address1, address2, province, country,postcode, telephone,fax
            
        FROM public.maentityaddress_tbl
        LEFT JOIN public.maentityaddress_tll
            ON public.maentityaddress_tll.entityaddressid = public.maentityaddress_tbl.entityaddressid
        LEFT JOIN public.maprovince_tbl
            ON public.maprovince_tbl.provinceid = public.maentityaddress_tbl.provinceid
        LEFT JOIN public.maprovince_tll
            ON public.maprovince_tbl.provinceid = public.maprovince_tll.provinceid
        LEFT JOIN public.macountry_tll
            ON public.maprovince_tbl.countryid = public.macountry_tll.countryid
        WHERE public.maentityaddress_tll.localeid = 'THA' AND public.maprovince_tll.localeid = 'THA'
        AND public.macountry_tll.localeid = 'THA'
        AND entityid = $1

        `
        const result = (await dbconnect.query(mysql, [payload])).rows;


        return result
}



module.exports = {
    
    getAllentityname,
    getAllentityaddressbyentityid

};