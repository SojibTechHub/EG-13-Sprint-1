/**
 * @param {number} year
 * @return {boolean}
 */
function isLeapYear(year){
    return (year % 4 === 0 && year % 100 !== 0) || (year % 400 === 0);
}

/**
 * @param {number} n
 * @return {number[]}
 */
function generateFibonacci(n){
    if (n <= 0) return [];
    if (n === 1) return [0];
    const fib = [0, 1];
    for (let i = 2; i < n; i++) {
        fib.push(fib[i - 1] + fib[i - 2]);
    }
    return fib;
}

/**
 * @param {number} a
 * @param {number} b
 * @return {number}
 */
function findGCD(a, b){
    while (b !== 0) {
        const temp = b;
        b = a % b;
        a = temp;
    }
    return a;
}

/**
 * @param {number} a
 * @param {number} b
 * @return {number}
 */
function findLCM(a, b){
    return (a * b) / findGCD(a, b);
}

/**
 * @param {number} num
 * @return {boolean}
 */
function isPrime(num){
    if (num < 2) return false;
    if (num === 2) return true;
    if (num % 2 === 0) return false;
    for (let i = 3; i * i <= num; i += 2) {
        if (num % i === 0) return false;
    }
    return true;
}

/**
 * @param {number[]} arr1
 * @param {number[]} arr2
 * @return {number[]}
 */
function mergeSortedArrays(arr1, arr2){
    const merged = [];
    let i = 0, j = 0;
    while (i < arr1.length && j < arr2.length) {
        if (arr1[i] <= arr2[j]) {
            merged.push(arr1[i]);
            i++;
        } else {
            merged.push(arr2[j]);
            j++;
        }
    }
    while (i < arr1.length) {
        merged.push(arr1[i]);
        i++;
    }
    while (j < arr2.length) {
        merged.push(arr2[j]);
        j++;
    }
    return merged;
}

/**
 * @param {number[]} nums
 * @return {number}
 */
function findMedian(nums){
    const sorted = nums.slice().sort((a, b) => a - b);
    const mid = Math.floor(sorted.length / 2);
    if (sorted.length % 2 === 0) {
        return (sorted[mid - 1] + sorted[mid]) / 2;
    }
    return sorted[mid];
}

/**
 * @param {number[]} nums
 * @return {number|null}
 */
function findSecondLargest(nums){
    if (nums.length < 2) return null;
    let largest = -Infinity;
    let second = -Infinity;
    for (const num of nums) {
        if (num > largest) {
            second = largest;
            largest = num;
        } else if (num > second && num !== largest) {
            second = num;
        }
    }
    return second === -Infinity ? null : second;
}

/**
 * @param {Array} arr
 * @return {*}
 */
function findMode(arr){
    const frequency = new Map();
    let maxCount = 0;
    let mode = null;
    for (const item of arr) {
        const count = (frequency.get(item) || 0) + 1;
        frequency.set(item, count);
        if (count > maxCount) {
            maxCount = count;
            mode = item;
        }
    }
    return mode;
}

/**
 * @param {string[]} arr
 * @return {string[]}
 */
function naturalSort(arr){
    return arr.slice().sort((a, b) => a.localeCompare(b, undefined, { numeric: true, sensitivity: 'base' }));
}
