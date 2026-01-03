const { sum } = require("./functions/sum");
const { isEven } = require("./functions/isEven");
const { getMax } = require("./functions/getMax");
const { reverseString } = require("./functions/reverseString");
const { calculateAverage } = require("./functions/calculateAverage");
const { removeDuplicates } = require("./functions/removeDuplicates");
const { hasProperty } = require("./functions/hasProperty");
const { countWords } = require("./functions/countWords");
const { fetchUserById } = require("./functions/fetchUserById");
const { validatePassword } = require("./functions/validatePassword");

describe("Função sum", () => {
  it("Resultado da soma entre 2 e 5 deve ser 7", () => {
    expect(sum(2, 5)).toBe(7);
  });

  it("Resultado da soma entre -1 e -2 deve ser -3", () => {
    expect(sum(-1, -2)).toBe(-3);
  });
});

describe("Função isEven", () => {
  it("Retorna true se o número 4 é par", () => {
    expect(isEven(4)).toBe(true);
  });

  it("Retorna false se o número 3 é ímpar", () => {
    expect(isEven(3)).toBe(false);
  });
});

describe("Função getMax", () => {
  it("Define 124 como maior número do array: [2, 35, 124, 0, 23, 12]", () => {
    let arr = [2, 35, 124, 0, 23, 12];
    expect(getMax(arr)).toBe(124);
  });

  it("Define 0 como maior número do array: [-2, -35, -1, 0]", () => {
    let arr = [-2, -35, -1, 0];
    expect(getMax(arr)).toBe(0);
  });

  it("Retorna erro para array vazio", () => {
    let arr = [];
    const errorExpectedFn = () => getMax(arr);
    expect(errorExpectedFn).toThrow("Array inválido");
  });

  it("Retorna erro para parâmetro diferente de array", () => {
    let arr = "Outra coisa";
    const errorExpectedFn = () => getMax(arr);
    expect(errorExpectedFn).toThrow("Array inválido");
  });
});

describe("Função reverseString", () => {
  it("Inverte a string 'abc123' para '321cba'", () => {
    let str = "abc123";
    expect(reverseString(str)).toBe("321cba");
  });

  it("Retorna string vazia para parâmetro diferente de string", () => {
    let str = undefined;
    expect(reverseString(str)).toBe("");
  });
});

describe("Função calculateAverage", () => {
  it("Retorna 8 para a média de: [10, 6, 8]", () => {
    let arr = [10, 6, 8];
    expect(calculateAverage(arr)).toBe(8);
  });

  it("Retorna 0 para array sem notas", () => {
    let arr = [];
    expect(calculateAverage(arr)).toBe(0);
  });

  it("Retorna 0 para array inválido (string)", () => {
    let arr = "undefined";
    expect(calculateAverage(arr)).toBe(0);
  });
});

describe("Função removeDuplicates", () => {
  it("Retorna array sem duplicação", () => {
    let arr = [10, 10, 6, 6, 8, 8];
    expect(removeDuplicates(arr)).toEqual([10, 6, 8]);
  });

  it("Retorna array vazio para inputs de array vazio", () => {
    let arr = [];
    expect(removeDuplicates(arr)).toEqual([]);
  });
});

describe("Função hasProperty", () => {
  it("Retorna true para o objeto que tem a propriedade 'name'", () => {
    const obj = { name: "johnny" };
    expect(hasProperty(obj, "name")).toBe(true);
  });

  it("Retorna false para o objeto que não tem a propriedade 'number'", () => {
    const obj = { name: "johnny" };
    expect(hasProperty(obj, "number")).toBe(false);
  });

  it("Retorna false para dado diferente de objeto", () => {
    const obj = undefined;
    expect(hasProperty(obj, "number")).toBe(false);
  });

  it("Retorna false para o objeto null", () => {
    const obj = null;
    expect(hasProperty(obj, "number")).toBe(false);
  });
});

describe("Função countWords", () => {
  it("Retorna em objeto o número de ocorrência de palavras", () => {
    const text = `Eu gosto de comer muito muito muito MUITO`;
    const result = countWords(text);
    const expected = { eu: 1, gosto: 1, de: 1, comer: 1, muito: 4 };
    expect(result).toEqual(expected);
  });

  it("Retorna objeto vazio para string vazia", () => {
    const text = ``;
    const result = countWords(text);
    expect(result).toEqual({});
  });

  it("Retorna objeto vazio para parâmetro inválido", () => {
    const text = undefined;
    const result = countWords(text);
    expect(result).toEqual({});
  });
});

describe("Função fetchUserById", () => {
  it("Retorna objeto após promise resolvida", async () => {
    const id = 4565;
    await expect(fetchUserById(id)).resolves.toEqual({
      id,
      name: "Usuário Teste",
    });
  });

  it("Retorna error expection para id inválido", async () => {
    const id = undefined;
    await expect(fetchUserById(id)).rejects.toThrow("ID inválido");
  });
});

describe("Função validatePassword", () => {
  it("Retorna true para senha válida: Teste123", () => {
    const password = "Teste123";
    expect(validatePassword(password)).toBe(true);
  });

  it("Retorna false para senha inválida (sem número): Teste", () => {
    const password = "Teste";
    expect(validatePassword(password)).toBe(false);
  });

  it("Retorna false para senha inválida (sem letra maiúscula): teste123", () => {
    const password = "teste123";
    expect(validatePassword(password)).toBe(false);
  });

  it("Retorna false para senha diferente de string", () => {
    const password = {};
    expect(validatePassword(password)).toBe(false);
  });

  it("Retorna false para senha inválida", () => {
    const password = undefined;
    expect(validatePassword(password)).toBe(false);
  });
});
