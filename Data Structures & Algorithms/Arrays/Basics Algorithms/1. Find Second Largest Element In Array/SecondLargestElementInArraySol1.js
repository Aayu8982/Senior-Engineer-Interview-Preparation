// Find Second Largest Element in Array

/*
using two pass

The approach is to traverse the array twice. In the first traversal, 
find the maximum element. In the second traversal, 
find the maximum element ignoring the one we found in the first traversal.
*/


function findSecondLargest(arr) {
  // Edge Cases
  if (!Array.isArray(arr) || arr.length < 2) {
    return null;
  }

  // Use infinity to handle negative numbers
  let largest = -Infinity;
  let secondLargest = -Infinity;

  // Find First Largest Element
  for (let i = 0; i < arr.length; i++) {
    if (arr[i] > largest) {
      largest = arr[i];
    }
  }

  // find second Largest Element
  for (let i = 0; i < arr.length; i++) {
    if (arr[i] < largest && arr[i] > secondLargest) {
      secondLargest = arr[i];
    }
  }

  // If second largest doesn't exist
  return secondLargest === -Infinity ? null : secondLargest;
}

const arr = [7, 1, 5, 3, 6, 4];
console.log("second largest element in array: " + findSecondLargest(arr));

// Time Complexity -> o(n)
// Space Complexity -> O(1)
