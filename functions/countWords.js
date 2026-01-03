// 8. Conta ocorrências de palavras
function countWords(text) {
  if (!text) return {};
  return text
    .toLowerCase()
    .split(" ")
    .reduce((acc, word) => {
      acc[word] = (acc[word] || 0) + 1;
      return acc;
    }, {});
}

module.exports = { countWords };
