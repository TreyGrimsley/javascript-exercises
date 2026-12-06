const pascal = function(n) {
  if(n === 1) return [1];

  const prevRow = pascal(n - 1);

  const padded = [0, ...prevRow, 0];
  const currentRow = [];

  for(let i = 0; i < padded.length - 1; i++){
    currentRow.push(padded[i] + padded[i + 1]);
  }
return currentRow;


};
  
// Do not edit below this line
module.exports = pascal;
