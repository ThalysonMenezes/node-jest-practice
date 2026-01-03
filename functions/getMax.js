// 3. Retorna o maior número de um array
function getMax(numbers) {
  if (!Array.isArray(numbers) || numbers.length === 0) {
    throw new Error("Array inválido");
  }
  return Math.max(...numbers);
}

module.exports = { getMax };
