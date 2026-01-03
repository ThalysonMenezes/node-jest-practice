// 5. Calcula média de notas
function calculateAverage(grades) {
  if (!grades || !Array.isArray(grades) || grades.length === 0) return 0;
  const sum = grades.reduce((acc, curr) => acc + curr, 0);
  return sum / grades.length;
}

module.exports = { calculateAverage };
