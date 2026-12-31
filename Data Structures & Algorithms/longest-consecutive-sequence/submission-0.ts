class Solution {
    /**
     * @param {number[]} nums
     * @return {number}
     */
    longestConsecutive(nums: number[]): number {
    const numVsLength: Record<number, number> = {};
    let longest: number = 0;
    for(let num of new Set(nums)) {
    const leftValue: number = numVsLength[num - 1] ?? 0;
    const rightValue: number = numVsLength[num + 1] ?? 0;
    const length = leftValue + 1 + rightValue;

    numVsLength[num] = length;
    numVsLength[num - leftValue] = length;
    numVsLength[num + rightValue] = length;

    longest = Math.max(length, longest)
    }

    return longest;
}
}
