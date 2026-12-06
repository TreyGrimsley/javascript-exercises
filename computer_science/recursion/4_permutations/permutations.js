const permutations = function(arr) {
    if(arr.length === 0){
        return [[]];
    }

    const results = [];

    for(const [index, num] of arr.entries()){
        const remaining = arr.filter((_, i) => i !== index);
        const subperms = permutations(remaining);

        for(const subperm of subperms){
            results.push([num, ...subperm]);
        }
    }
    return results;

};
  
// Do not edit below this line
module.exports = permutations;
