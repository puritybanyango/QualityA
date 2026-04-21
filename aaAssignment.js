
function greet(name) {
  return name || "Guest";
}
test('returns Guest when name is empty', () => {
// Arrange
const name = "";
// Act
const result = greet(name);
// Assert                                             
expect(result).toBe("Guest");
});

// Boolean function
function toggle(value) {
return !value;
}
test('toggles boolean value', () => {
// Arrange
const input = true;
// Act
const result =toggle(input);
// Assert
expect(result).toBe(false);
});

// Adding items to array
function addItem(arr, item) {
arr.push(item);
return arr;
}
test('adds item to array', () => {
// Arrange
const arr = [1,2,3,4,5];
// Act
const result =addItem(arr, 6);
// Assert
expect(result).toEqual([1,,2,3,4,5,6]);
});

//Removing items from an array
function removeItem(arr, item) {
return arr.filter(i => i !== item);
}
test('removes item from array', () => {
// Arrange
const arr = [1,2,3,4,5];

// Act
const result =removeItem(arr, 2);
// Assert
expect(result).toEqual([1,3,4,5]);
});


