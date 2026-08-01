



var longestCommonPrefix = function (strs) {
    let index = "";
    for (let i = 0; i < strs[0].length; i++) {
        let fil = strs[0][i]
        let later = strs.filter((item) => item[i] === (fil))
        if (later.length == strs.length) {
            index += fil
        }
        else{
            break
        }


    }
    return index;

};
console.log(longestCommonPrefix(["cir","car"]));
