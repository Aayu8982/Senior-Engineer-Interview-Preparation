// Find Second Largest Element in Array

function findSecondLargest(arr) {
  // Edge Cases
  if (!Array.isArray(arr) || arr.length < 2) {
    return null;
  }

  let largest = -Infinity;
  let secondLargest = -Infinity;

  for (let i = 0; i < arr.length; i++) {
    if (arr[i] > largest) {
      secondLargest = largest;
      largest = arr[i];
    } else if (arr[i] < largest && arr[i] > secondLargest) {
      secondLargest = arr[i];
    }
  }

  return secondLargest === -Infinity ? null : secondLargest;
}

const arr = [7, 1, 5, 3, 6, 4];
console.log("second largest element in array: " + findSecondLargest(arr));

// Time Complexity -> o(n)
// Space Complexity -> O(1)
