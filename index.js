const formatUser = require("mpackage");

const result = formatUser({
  name: "иван иванов",
  dateBirth: "1987-11-10",
  purpose: "карьерный рост",
});

console.log(result);