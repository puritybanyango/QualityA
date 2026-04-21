function isValidPassword(password) {
return password.length >= 6;
}
test('returns true for valid password length', () => {
// Arrange
const password = "purity123";
// Act
const result =isValidPassword(password);
// Assert
expect(result).toBe(true);
});

// Checking the password length: Positive test case
function isValidPassword(password) {
  return password.length >= 6;
}
test('returns true for valid password length', () => {
  // Arrange
  const password = "anyango125";
  // Act
  const result = isValidPassword(password);
  // Assert
  expect(result).toBe(true);
});
// Checking the password length: Negative test case
function isValidPassword(password) {
  return password.length >= 6;
}
test('returns false for invalid password length', () => {
  // Arrange
  const password = "pure";
  // Act
  const result = isValidPassword(password);
  // Assert
  expect(result).toBe(false);
});

//function for edge cases test cases
function isValidPassword(password) {
  return password.length >= 6;
}
test('returns false for empty password', () => {
  // Arrange
  const password = "";
  // Act
  const result = isValidPassword("");
  // Assert
  expect(result).toBe(false);
});
function isValidPassword(password) {
  return password.length >= 6;
}
test('returns true for special characters and numbers', () => {
  // Arrange
  const password = "@!#%$*^";
  // Act
  const result = isValidPassword(password);
  // Assert
  expect(result).toBe(true);
});
//function for Boundary test cases
function isValidPassword(password) {
  return password.length >= 6;
}
test('returns false for password below  the minimum value', () => {
  // Arrange
  const password = "pur 2";
  // Act
  const result = isValidPassword(password);
  // Assert
  expect(result).toBe(false);
}) ;

//Test cases for containsWord function : Positive case
function containsWord(sentence, word) {
  return sentence.includes(word);
}
test('returns true for word that exists in sentence', () => {
  // Arrange
  const  sentence= "Welcome Home";
  const word = "Welcome";
  // Act
  const result = containsWord(sentence, word);
  // Assert
  expect(result).toBe(true);
}) ;
// Negative test case
function containsWord(sentence,word) {
  return sentence.includes(word);
}
test('returns false for word that does not exist in sentence', () => {
  // Arrange
  const sentence = "I Love fruits";
  const word = "vegetables";
  // Act
  const result = containsWord(sentence, word);
  // Assert
  expect(result).toBe(false);
}) ;

// Edge cases for containsWord function
function containsWord(sentence,word) {
  return sentence.includes(word);
}
test('returns true for word that is the entire sentence', () => {
  // Arrange
  const sentence = "Thanks";
  const word = "Thanks";
  // Act
  const result = containsWord(sentence, word);
  // Assert
  expect(result).toBe(true);
}) ;

function containsWord(sentence,word) {
  return sentence.includes(word);
}
test('returns false for an empty sentence', () => {
  // Arrange
  const sentence = "";
  const word = "school";
  // Act
  const result = containsWord(sentence, word);
  // Assert
  expect(result).toBe(false);
}) ;
function containsWord(sentence,word) {
  return sentence.includes(word);
}
test('returns true for an empty search word', () => {
  // Arrange
  const sentence = "Hello world";
  const word = "";
  // Act
  const result = containsWord(sentence, word);
  // Assert
  expect(result).toBe(true);
}) ;
// Test case for containsWord function: Boundary case
function containsWord(sentence,word) {
  return sentence.includes(word);
}
test('returns false for a word that is case sensitive', () => {
  // Arrange
  const sentence = "Education is Key";
  const word = "education";
  // Act
  const result = containsWord(sentence, word);
  // Assert
  expect(result).toBe(false);
}) ;

//test cases for addItem function: Positive case
function addItem(arr, item) {
  arr.push(item);
  return arr;
}
test ('adds string to array', () => {
  // Arrange
  let arr = ["a"];
  // Act
  const result = addItem(arr, "b");
  //Assert
  expect(result).toEqual(["a", "b"]);
});


// Boundary Case(nesting)
function addItem(arr, item) {
  arr.push(item);
  return arr;
}
test('add list inside an array', () => {
  // Arrange
  const arr= [1,2,3];
  //Act
  const result = addItem(arr, [4,5]);
  // Assert
  expect(result).toEqual([1,2,3,[4,5]]);

});
// boundary: Duplication 
function addItem(arr, item) {
  arr.push(item);
  return arr;

}
test('duplicates an item that exists', () => {
  // Arrange
  const arr = [1,2];
  // Act
  const result = addItem(arr, 1);
  // Assert
  expect(result).toEqual([1,2,1]);

});
// Edge Case(empty array)
function addItem(arr, item) {
  arr.push(item);
  return arr;
}
test('add string to empty array', () => {
  // Arrange
  const arr = [];
  // Act
  const result = addItem(arr, "a");
  // Assert
  expect(result).toEqual(["a"]);
});


