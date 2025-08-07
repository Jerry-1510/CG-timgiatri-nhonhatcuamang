function minIndexArray(arr) {
  if (arr.length === 0) return -1;

  let minIndex = 0;

  for (let i = 1; i < arr.length; i++) {
    if (arr[i] < arr[minIndex]) {
      minIndex = i;
    }
  }

  return minIndex;
}

let arr1 = [];
let arr2 = [5, 3, -1, 7, 0];

let index1 = minIndexArray(arr1);
let index2 = minIndexArray(arr2);

alert("Vị trí nhỏ nhất arr1: " + index1);
alert("Vị trí nhỏ nhất arr2: " + index2 + ", giá trị: " + arr2[index2]);
