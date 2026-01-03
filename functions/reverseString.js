// 4. Inverte uma string
function reverseString(text) {
  if (typeof text !== "string") return "";
  return text.split("").reverse().join("");
}

module.exports = { reverseString };
