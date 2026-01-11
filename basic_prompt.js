/**
 * Converts a given string to camelCase.
 * 
 * @param {string} str - The input string to be converted.
 * @returns {string} - The camelCased version of the input string.
 * 
 * @example
 * 
 * const result = toCamelCase('hello world'); // 'helloWorld'
 * const result2 = toCamelCase('convert to camel case'); // 'convertToCamelCase'
 */
function toCamelCase(str) {
    return str
        .toLowerCase() // Convert to lowercase
        .split(/[^a-zA-Z0-9]+/) // Split by non-alphanumeric characters
        .map((word, index) => 
            index === 0 ? word : word.charAt(0).toUpperCase() + word.slice(1) // Capitalize first letter of each word except the first
        )
        .join(''); // Join the words back together
}

// Example usage:
console.log(toCamelCase('first name')); // firstName
console.log(toCamelCase('user_id')); // userId
console.log(toCamelCase('SCREEN_NAME')); // screenName
console.log(toCamelCase('mobile-number')); // mobileNumber