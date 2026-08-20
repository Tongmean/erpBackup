// function leftJoin(left, right, leftKey, rightKey) {

//     return left.map(leftRow => {

//         // Find matching row
//         const rightRow = right.find(
//             rightRow =>
//                 rightRow[rightKey] === leftRow[leftKey]
//         );

//         // Merge objects
//         return {
//             ...leftRow,
//             ...rightRow
//         };
//     });
// }
function leftJoin(left, right, leftKey, rightKey) {
    // Build a lookup map once: O(m)
    const rightMap = new Map();
    for (const row of right) {
        const key = row[rightKey];
        if (!rightMap.has(key)) rightMap.set(key, row);
    }

    // Single pass over left: O(n)
    return left.map(leftRow => {
        const rightRow = rightMap.get(leftRow[leftKey]);
        return rightRow ? { ...leftRow, ...rightRow } : { ...leftRow };
    });
}


function leftJoinMany(left, right, leftKey, rightKey, targetField = 'children') {
    const rightMap = new Map();
    for (const row of right) {
        const key = row[rightKey];
        if (!rightMap.has(key)) rightMap.set(key, []);
        rightMap.get(key).push(row);
    }
    return left.map(leftRow => ({
        ...leftRow,
        [targetField]: rightMap.get(leftRow[leftKey]) || []
    }));
}

module.exports = {
    leftJoin,
    leftJoinMany
};