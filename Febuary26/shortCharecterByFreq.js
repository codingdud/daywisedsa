function sortfreq(str){
    let map=new Map();
    str.split("").forEach(e => {
        map.set(e,(map.get(e)??0)+1)
    });
    return [...map.entries()].sort((a,b)=>b[1]-a[1]).map(a=>a[0].repeat(a[1])).join("");
}

console.log(sortfreq("hello"));