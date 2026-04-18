const xlsx = require('xlsx');
const workbook = xlsx.readFile('TS-PS5.csv');
const sheetName = workbook.SheetNames[0];
const worksheet = workbook.Sheets[sheetName];
const data = xlsx.utils.sheet_to_json(worksheet);
console.log(JSON.stringify(data.slice(0, 5), null, 2));
