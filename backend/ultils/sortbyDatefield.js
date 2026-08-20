function sortByField(data, field, order = "ASC") {
    return [...data].sort((a, b) => {
      let valueA = a[field];
      let valueB = b[field];
  
      // Handle dates
      if (!isNaN(Date.parse(valueA)) && !isNaN(Date.parse(valueB))) {
        valueA = new Date(valueA).getTime();
        valueB = new Date(valueB).getTime();
      }
  
      if (valueA < valueB) {
        return order.toUpperCase() === "ASC" ? -1 : 1;
      }
  
      if (valueA > valueB) {
        return order.toUpperCase() === "ASC" ? 1 : -1;
      }
  
      return 0;
    });
}
module.exports = {
    sortByField
};
