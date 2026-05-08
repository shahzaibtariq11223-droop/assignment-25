const numbers = [5, 12, 8, 20, 3, 15];

function showOriginal() {
  document.getElementById("output").innerHTML =
    "Original Array:\n" + numbers.join(", ");
}

function useMap() {
  const doubled = numbers.map(num => num * 2);

  document.getElementById("output").innerHTML =
    "Using map() - Double Values:\n" + doubled.join(", ");
}

function useFilter() {
  const greaterThan10 = numbers.filter(num => num > 10);

  document.getElementById("output").innerHTML =
    "Using filter() - Numbers > 10:\n" + greaterThan10.join(", ");
}

function useReduce() {
  const sum = numbers.reduce((total, num) => total + num, 0);

  document.getElementById("output").innerHTML =
    "Using reduce() - Sum of Array:\n" + sum;
}

function useSort() {
  const sorted = [...numbers].sort((a, b) => a - b);

  document.getElementById("output").innerHTML =
    "Using sort() - Ascending Order:\n" + sorted.join(", ");
}