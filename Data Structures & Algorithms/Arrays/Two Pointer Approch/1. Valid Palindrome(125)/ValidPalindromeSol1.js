// https://leetcode.com/problems/valid-palindrome/description/


function cleanup(str){
    let char ="abcdefghijklmnopqrstuvwxyz0123456789";
    let newS= ""
    
    for(let i=0; i<str.length;i++){
        let lcase = str[i].toLowerCase();

        if(char.indexOf(lcase) !== -1){
            newS+=lcase;
        }
    }

    return newS;
}



function checkValidPalindrome(str){
    // str = str.replace(/[^a-zA-Z0-9]/g, '').toLowerCase(); (using regex )

    str = cleanup(str) // create seprate function for cleanup string

    let left = 0;
    let right = str.length-1;

    while(left<right){
        if(str[left] === str[right]){
            left++;
            right--;
        } else {
            return false;
        }
    }

    return true;
}

console.log(checkValidPalindrome("A man, a plan, a canal: Panama")); // true
console.log(checkValidPalindrome("race a car"));// false