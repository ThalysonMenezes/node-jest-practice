// 7. Verifica se um objeto tem uma propriedade
function hasProperty(obj, prop) {
  if (typeof obj !== "object" || obj === null) return false;
  return prop in obj;
}

module.exports = { hasProperty };
