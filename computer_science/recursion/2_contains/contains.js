const contains = function(object, searchValue) {
 
    const values = Object.values(object)
    console.log(values)
    for(const value of values){
        if (Object.is(value, searchValue)){
            return true;
        }
    


    if (typeof value === "object" && value !== null){
        if (contains(value, searchValue)){
            return true;
        }
    }
 }
 return false;
};
  
// Do not edit below this line
module.exports = contains;
