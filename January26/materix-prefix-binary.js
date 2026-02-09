/**
 * @param {number[][]} mat
 * @param {number} threshold
 * @return {number}
 */
var maxSideLength = function(mat, threshold) {
    let m=mat.length,n=mat[0].length;
    let prefix=Array.from({length:m+1},()=>Array(n+1).fill(0));
    for(let i=1;i<=m;i++){
        for(let j=1;j<=n;j++){
            prefix[i][j]=mat[i-1][j-1]+prefix[i-1][j]+prefix[i][j-1]- prefix[i-1][j-1];;
        }
    }
    let l=1;
    let r=Math.min(n,m);
    let ans=0;
    while(l<=r){
        let mid=Math.floor((l+r)/2);
        let found=false;
        for(let i=1;i<=m-mid+1;i++){
            for(let j=1;j<=n-mid+1;j++){
                const sum=prefix[i+mid-1][j+mid-1]-prefix[i-1][j+mid-1]-prefix[i+mid-1][j-1]+prefix[i-1][j-1];
                if(sum<=threshold){
                    found=true;
                    break;
                }
            }
            if(found){
                break;
            }
        }
        if(found){
            ans=mid;
            l=mid+1;
        }else{
            r=mid-1;
        }
    }
    //console.log(prefix);
    return ans;
};

//[[1,1,3,2,4,3,2],[1,1,3,2,4,3,2],[1,1,3,2,4,3,2]]
