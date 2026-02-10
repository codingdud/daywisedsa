/**
 * @param {number[]} nums
 * @return {number}
 */
var longestBalanced = function(nums) {
    let len=0;
    for(let i=0;i<nums.length;i++){
        let ev=new Map();
        let od=new Map();
        for(let j=i;j<nums.length;j++){
            if(nums[j]&1) od.set(nums[j],(od.get(nums[j]??0)+1));
            else ev.set(nums[j],(ev.get(nums[j]??0)+1));
            if(od.size===ev.size) len=Math.max(len,j-i+1)
        }
    }
    return len;
};