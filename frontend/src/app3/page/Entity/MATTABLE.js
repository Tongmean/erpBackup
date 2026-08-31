import React, {useState, useMemo} from 'react'
import Tablecomponent from '../../../component/Talecomponent';
import ExcelExportButton from '../../../component/ExcelExportButton';
function EntityTable(prop) {
    const {data, columnDefs} = prop
    // console.log("MATTABLE data", data);
    // console.log("columnDefs", columnDefs);
    const [gridApi, setGridApi] = useState(null);
    const [sellectrow, setSelectedRow] = useState([]);
    const finalColumnDefs = useMemo(() => {
        
        const cols = [...columnDefs]; // copy ก่อน ไม่แก้ของเดิม
        cols[0] = { ...cols[0], checkboxSelection: true , headerCheckboxSelection: true};
        return cols;
    }, []); // [] = คำนวณครั้งเดียวตอน mount

    const onGridReady = (params) => {
        setGridApi(params.api);
    };

    const onSelectionChanged = () => {
        const selectedRows = gridApi.getSelectedRows();
        console.log('Selected rows:', selectedRows);
        setSelectedRow(selectedRows);
    };
  return (
    <div>
        <ExcelExportButton gridApi={gridApi} columnDefs={columnDefs} selectedCount = {sellectrow.length} Tablename = ""/>
            <Tablecomponent
                columnDefs={finalColumnDefs}
                rowData={data}
                onGridReady={onGridReady}
                onSelectionChanged={onSelectionChanged}
            />

    </div>
  )
}

export default EntityTable