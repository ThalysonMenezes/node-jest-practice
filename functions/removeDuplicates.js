// 6. Remove duplicados de um array
function removeDuplicates(items) {
  return [...new Set(items)];
}

module.exports = { removeDuplicates };
