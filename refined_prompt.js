/**
 * Converts a given string to camel case format.
 *
 * @param {string} input - The input string to be converted to camel case.
 * @throws {Error} Throws an error if the input is not a string.
 * @returns {string} The camel case version of the input string.
 *
 * @example
 * // Returns: "helloWorld"
 * camelCaseConverter("  hello world!  ");
 */

/**
 * Converts a given string to dot case format.
 *
 * @param {string} str - The input string to be converted to dot case.
 * @returns {string} The dot case version of the input string.
 *
 * @example
 * // Returns: "first.name"
 * toDotCase('first name');
 *
 * @example
 * // Returns: "user.id"
 * toDotCase('user_id');
 *
 * @example
 * // Returns: "screen.name"
 * toDotCase('SCREEN_NAME');
 *
 * @example
 * // Returns: "mobile.number"
 * toDotCase('mobile-number');
 */

/**
 * Converts a given string to kebab case format.
 *
 * @param {string} str - The input string to be converted to kebab case.
 * @returns {string} The kebab case version of the input string.
 *
 * @example
 * // Returns: "first-name"
 * toKebabCase('first name');
 *
 * @example
 * // Returns: "user-id"
 * toKebabCase('user_id');
 *
 * @example
 * // Returns: "screen-name"
 * toKebabCase('SCREEN_NAME');
 *
 * @example
 * // Returns: "mobile-number"
 * toKebabCase('mobile-number');
 */
function camelCaseConverter(input) {
    if (typeof input !== 'string') {
        throw new Error('Input must be a string');
    }

    return input
        .trim() // Remove leading and trailing spaces
        .replace(/[^a-zA-Z0-9\s]/g, '') // Remove special characters
        .replace(/\s+/g, ' ') // Replace multiple spaces with a single space
        .split(' ') // Split the string into words
        .map((word, index) => {
            if (index === 0) {
                return word.toLowerCase(); // First word in lowercase
            }
            return word.charAt(0).toUpperCase() + word.slice(1).toLowerCase(); // Capitalize first letter of subsequent words
        })
        .join(''); // Join the words back together
}

// Example usage:
// console.log(camelCaseConverter("  hello world!  ")); // Output: "helloWorld"

function toDotCase(str) {
    return str
        .toLowerCase() // Convert to lowercase
        .split(/[^a-zA-Z0-9]+/) // Split by non-alphanumeric characters
        .join('.'); // Join the words with a dot
}

// Example usage:
console.log(toDotCase('first name')); // first.name
console.log(toDotCase('user_id')); // user.id
console.log(toDotCase('SCREEN_NAME')); // screen.name
console.log(toDotCase('mobile-number')); // mobile.number

function toKebabCase(str) {
    return str
        .toLowerCase() // Convert to lowercase
        .split(/[^a-zA-Z0-9]+/) // Split by non-alphanumeric characters
        .join('-'); // Join the words with a dash
}

// Example usage:
console.log(toKebabCase('first name')); // first-name
console.log(toKebabCase('user_id')); // user-id
console.log(toKebabCase('SCREEN_NAME')); // screen-name
console.log(toKebabCase('mobile-number')); // mobile-number
