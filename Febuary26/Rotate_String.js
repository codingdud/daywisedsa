function rotatestr(str,shfit){
    let temp=str.split("");
    let len=temp.length;
    let res=Array(len).fill("");
    for(let i=0;i<temp.length;i++){
        res[((shfit+i)%len+len)%len]=temp[i];
    }
    return res.join("");
}


var rotateString = function(s, goal) {
    if(s.length!==goal.length) return false;
    for(let i=0;i<s.length;i++){
        if(rotatestr(s,i)===goal) return true;
    }
    return false;
};
console.log(rotatestr("hello",3))