// Rotate Array by K elements

/*
    Input -> [1, 2, 3, 4, 5, 6]
    output-> [5, 6, 1, 2, 3, 4]
*/

function rotateByK(arr, k) {
  if (!Array.isArray(arr)) return null;

  const n = arr.length;
  k = k % n;

  for (let step = 0; step < k; step++) {
    const last = arr[n - 1];

    for (let i = n - 1; i > 0; i--) {
      arr[i] = arr[i - 1];
    }

    arr[0] = last;
  }

  return arr;
}

const arr = [1, 2, 3, 4, 5, 6];
const k = 2;
console.log(rotateByK(arr, k));

// Time Complexity -> O(n * k)
// Space Complexity -> O(1)
