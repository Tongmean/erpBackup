import React, { useMemo, useState, useCallback } from "react";
import { Tabs, Badge } from "antd";
import useFetch from '../../../hook/useFetch';
import { baseURL } from "../../../utils/apiClient";
import LoadingSpin from '../../../component/LoadingSpin';
import useFakeLoading from '../../../utils/useFakeLoading';
import FilterForm from '../../../component/FilterForm';
import {
    filterData,
    generateFilterOptions
} from '../../../utils/filterUtility';
import MATTABLE from "./MATTABLE";
import PAGE1 from "./PAGE1";
// import MATWAIT from "./MATWAIT";
// import MATREVIEW from "./MATREVIEW";
// import MATREJECT from "./MATREJECT";

const TAB_STATUS = [
  "Table",
  "Page1",
  //   "Review",
  //   "Reject",
];

const TAB_COMPONENTS = {
  Table: MATTABLE,
  Page1: PAGE1,
  // Review: MATREVIEW,
  // Reject: MATREJECT,
};
const FILTER_FIELDS = [
    {
        name: "companyuserid",
        label: "companyuserid"
    },
    {
        name: "familyname",
        label: "familyname"
    },
    {
        name: "matcategory",
        label: "matcategory",
    },
    {
        name: "mat",
        label: "mat",
    },
    {
        name: "matuserid",
        label: "matuserid",
    },
    // {
    //     name: "mat",
    //     label: "mat",
    // },
  
 
];
const MAT = () => {
  const [activeTab, setActiveTab] = useState("Table");

  const { data, loading, error } = useFetch(`${baseURL}/app1/mat`);
  const [filters, setFilters] = useState({});

  const percent = useFakeLoading(loading);

  /**
   * Centralized, normalized data.
   * Regardless of the API's response shape (raw array, {data: []},
   * or {result: []}), this resolves to one flat array of rows.
   * Every tab reads from this single normalized source instead of
   * re-parsing `data` on its own.
   */
    // const options = useMemo(() => {
    //     return generateFilterOptions(
    //         data?.data || [],
    //         FILTER_FIELDS.map(
    //             item => item.name
    //         )
    //     );
    // }, [data?.data || []]);
    const filterFields = useMemo(
        () => FILTER_FIELDS.map(item => item.name),
        []
    );
    
    const filteredData = useMemo(() => {
        return filterData(
            data?.data || [],
            filters
        );
    }, [data?.data, filters]);
    
    const options = useMemo(() => {
        return generateFilterOptions(
            data?.data || [],
            filterFields,
            filters
        );
    }, [data?.data, filterFields, filters]);

  const allRows = useMemo(() => {
    if (Array.isArray(filteredData)) return filteredData;
    return filteredData ?? [];
  }, [filteredData]);

  const allcolumn = useMemo(() => {
    if (Array.isArray(data)) return data;
    return data?.columnDefs ?? [];
  }, [data]);

  /**
   * Rows grouped by status, derived from the centralized allRows.
   * Used only for tabs/components that need a status-filtered slice
   * (e.g. a "Review" or "Reject" tab later).
   */
  const rowsByStatus = useMemo(() => {
    if (!Array.isArray(allRows) || allRows.length === 0) return {};
    return allRows.reduce((acc, row) => {
      const key = row.check_status ?? "Table";
      if (!acc[key]) acc[key] = [];
      acc[key].push(row);
      return acc;
    }, {});
  }, [allRows]);

  const handleTabChange = useCallback((key) => {
    setActiveTab(key);
  }, []);

  /**
   * Tabs
   * Each tab receives `allRows` (the full centralized dataset) as
   * `data`, so every tab can see the complete data regardless of
   * status. If a tab specifically needs only its status slice,
   * swap `allRows` for `rowsByStatus[status] ?? []` on that entry.
   */
  const items = useMemo(() => {
    return TAB_STATUS.map((status) => {
      const TabComponent = TAB_COMPONENTS[status];
    //   const count = rowsByStatus[status]?.length ?? 0;

      return {
        key: status,
        label: (
          <Badge size="small">
            <span style={{ paddingRight: 12 }}>{status}</span>
          </Badge>
        ),
        children: TabComponent ? (
          <TabComponent
            data={allRows}
            columnDefs={allcolumn}
          />
        ) : (
          <p>No component registered for status: {status}</p>
        ),
      };
    });
  }, [allRows, rowsByStatus]);

  if (loading) {
    return (
      <div>
        <LoadingSpin loading={loading} percent={percent} />
      </div>
    );
  }

  if (error) {
    return <p>Error: {error}</p>;
  }

  return (
    
    <div style={{ padding: 16 }}>
        <FilterForm
            fields={FILTER_FIELDS}
            options={options}
            onChange={setFilters}
        />
        <Tabs activeKey={activeTab} onChange={handleTabChange} items={items} />
    </div>
  );
};

export default MAT;