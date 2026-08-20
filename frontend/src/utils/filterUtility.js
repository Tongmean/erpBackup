/**
 * Generic Data Filter
 *
 * filters = {
 *   compact_no: ["IZ009"],
 *   status: ["Wait", "Approve"]
 * }
 */

// export const filterData = (data = [], filters = {}) => {
//     return data.filter((row) => {

//         return Object.entries(filters).every(([field, values]) => {

//             if (
//                 !values ||
//                 values.length === 0
//             ) {
//                 return true;
//             }

//             const rowValue = String(
//                 row[field] ?? ""
//             ).toLowerCase();

//             return values.some((value) =>
//                 rowValue.includes(
//                     String(value).toLowerCase()
//                 )
//             );
//         });

//     });
// };



// export const generateFilterOptions = (
//     data,
//     fields
// ) => {

//     const result = {};

//     fields.forEach((field) => {

//         result[field] = [
//             ...new Set(
//                 data
//                     .map(row => row[field])
//                     .filter(Boolean)
//             )
//         ]
//             .sort()
//             .map(value => ({
//                 label: String(value),
//                 value: String(value)
//             }));

//     });

//     return result;
// };

export const filterData = (data = [], filters = {}) => {
    const activeFilters = Object.entries(filters)
        .filter(([, values]) => values?.length)
        .map(([field, values]) => ({
            field,
            values: values.map(value =>
                String(value).toLowerCase()
            ),
        }));

    if (!activeFilters.length) {
        return data;
    }

    return data.filter(row => {
        for (const { field, values } of activeFilters) {
            const rowValue = String(
                row[field] ?? ""
            ).toLowerCase();

            let matched = false;

            for (const value of values) {
                if (rowValue.includes(value)) {
                    matched = true;
                    break;
                }
            }

            if (!matched) {
                return false;
            }
        }

        return true;
    });
};

export const generateFilterOptions = (
    data = [],
    fields = [],
    filters = {}
) => {
    const activeFilters = Object.entries(filters)
        .filter(([, values]) => values?.length)
        .map(([field, values]) => ({
            field,
            values: values.map(value =>
                String(value).toLowerCase()
            ),
        }));

    const result = {};

    for (const field of fields) {
        const values = new Set();

        for (const row of data) {
            let matched = true;

            // Apply every filter EXCEPT current field
            for (const filter of activeFilters) {
                if (filter.field === field) continue;

                const rowValue = String(
                    row[filter.field] ?? ""
                ).toLowerCase();

                let filterMatched = false;

                for (const value of filter.values) {
                    if (rowValue.includes(value)) {
                        filterMatched = true;
                        break;
                    }
                }

                if (!filterMatched) {
                    matched = false;
                    break;
                }
            }

            if (!matched) continue;

            const value = row[field];

            if (
                value !== null &&
                value !== undefined &&
                value !== ""
            ) {
                values.add(String(value));
            }
        }

        result[field] = [...values]
            .sort((a, b) =>
                a.localeCompare(b, undefined, {
                    numeric: true,
                    sensitivity: "base",
                })
            )
            .map(value => ({
                label: value,
                value,
            }));
    }

    return result;
};