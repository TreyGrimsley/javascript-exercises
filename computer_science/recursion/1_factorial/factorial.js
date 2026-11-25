
const factorial = function(num) {
    
    if (!Number.isInteger(num)) return undefined
    if (num < 0 ) return undefined;
    if (num === 0) return 1;
        

    let prev = num - 1
    let result = factorial(prev) * num 
    return result
    
    
};

// Do not edit below this line
module.exports = factorial;