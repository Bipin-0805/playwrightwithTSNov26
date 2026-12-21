/*
 * 60 JavaScript interview programs for SDET and Senior SDET preparation
 * 30 Array questions + 30 String questions
 * Difficulty: Easy or Medium
 *
 * Run all examples:
 * node jscode/_023_array_string_interview_questions.js
 */

// Array questions

function array01FindMaximum(arr) {
    if (arr.length === 0) return undefined;
    return Math.max(...arr);
}

function array02FindMinimum(arr) {
    if (arr.length === 0) return undefined;
    return Math.min(...arr);
}

function array03Sum(arr) {
    return arr.reduce((sum, value) => sum + value, 0);
}

function array04Average(arr) {
    return arr.length === 0 ? undefined : array03Sum(arr) / arr.length;
}

function array05Reverse(arr) {
    return [...arr].reverse();
}

function array06RemoveDuplicates(arr) {
    return [...new Set(arr)];
}

function array07CountFrequency(arr) {
    return arr.reduce((frequency, value) => {
        frequency[value] = (frequency[value] || 0) + 1;
        return frequency;
    }, {});
}

function array08SecondLargest(arr) {
    const unique = [...new Set(arr)].sort((a, b) => b - a);
    return unique.length > 1 ? unique[1] : undefined;
}

function array09SecondSmallest(arr) {
    const unique = [...new Set(arr)].sort((a, b) => a - b);
    return unique.length > 1 ? unique[1] : undefined;
}

function array10MoveZerosToEnd(arr) {
    const nonZeros = arr.filter(value => value !== 0);
    return [...nonZeros, ...Array(arr.length - nonZeros.length).fill(0)];
}

function array11PairSum(arr, target) {
    const seen = new Set();
    for (const value of arr) {
        const required = target - value;
        if (seen.has(required)) return [required, value];
        seen.add(value);
    }
    return null;
}

function array12MergeSortedArrays(left, right) {
    return [...left, ...right].sort((a, b) => a - b);
}

function array13Intersection(arr1, arr2) {
    const set2 = new Set(arr2);
    return [...new Set(arr1.filter(value => set2.has(value)))];
}

function array14Union(arr1, arr2) {
    return [...new Set([...arr1, ...arr2])];
}

function array15FlattenNestedArray(arr) {
    return arr.flat(Infinity);
}

function array16RotateRight(arr, positions) {
    if (arr.length === 0) return [];
    const count = positions % arr.length;
    if (count === 0) return [...arr];
    return [...arr.slice(-count), ...arr.slice(0, -count)];
}

function array17MissingNumber(arr, n) {
    const sum = (n * (n + 1)) / 2;
    return sum - arr.reduce((total, value) => total + value, 0);
}

function array18FindDuplicates(arr) {
    const seen = new Set();
    return [...new Set(arr.filter(value => {
        if (seen.has(value)) return true;
        seen.add(value);
        return false;
    }))];
}

function array19FirstNonRepeating(arr) {
    const frequency = array07CountFrequency(arr);
    return arr.find(value => frequency[value] === 1);
}

function array20ChunkArray(arr, size) {
    if (size <= 0) return [];
    const chunks = [];
    for (let i = 0; i < arr.length; i += size) {
        chunks.push(arr.slice(i, i + size));
    }
    return chunks;
}

function array21LongestConsecutiveSequence(arr) {
    const numbers = new Set(arr);
    let longest = 0;
    for (const number of numbers) {
        if (!numbers.has(number - 1)) {
            let length = 1;
            let current = number;
            while (numbers.has(current + 1)) {
                length++;
                current++;
            }
            longest = Math.max(longest, length);
        }
    }
    return longest;
}

function array22SortByLength(words) {
    return [...words].sort((a, b) => a.length - b.length);
}

function array23ProductExceptSelf(arr) {
    const result = Array(arr.length).fill(1);
    let prefix = 1;
    for (let i = 0; i < arr.length; i++) {
        result[i] = prefix;
        prefix *= arr[i];
    }
    let suffix = 1;
    for (let i = arr.length - 1; i >= 0; i--) {
        result[i] *= suffix;
        suffix *= arr[i];
    }
    return result;
}

function array24IsSorted(arr) {
    for (let i = 1; i < arr.length; i++) {
        if (arr[i] < arr[i - 1]) return false;
    }
    return true;
}

function array25RemoveFalsyValues(arr) {
    return arr.filter(Boolean);
}

function array26Difference(arr1, arr2) {
    const set2 = new Set(arr2);
    return arr1.filter(value => !set2.has(value));
}

function array27PartitionByCondition(arr, isMatch) {
    const matching = [];
    const notMatching = [];
    arr.forEach(value => (isMatch(value) ? matching : notMatching).push(value));
    return [matching, notMatching];
}

function array28TransposeMatrix(matrix) {
    if (matrix.length === 0) return [];
    return matrix[0].map((_, columnIndex) =>
        matrix.map(row => row[columnIndex])
    );
}

function array29FindSubarrayWithMaxSum(arr) {
    if (arr.length === 0) return { sum: 0, subarray: [] };
    let currentSum = arr[0];
    let maxSum = arr[0];
    let start = 0;
    let end = 0;
    let tempStart = 0;
    for (let i = 1; i < arr.length; i++) {
        if (currentSum + arr[i] < arr[i]) {
            currentSum = arr[i];
            tempStart = i;
        } else {
            currentSum += arr[i];
        }
        if (currentSum > maxSum) {
            maxSum = currentSum;
            start = tempStart;
            end = i;
        }
    }
    return { sum: maxSum, subarray: arr.slice(start, end + 1) };
}

function array30MostFrequent(arr) {
    if (arr.length === 0) return undefined;
    const frequency = array07CountFrequency(arr);
    return arr.reduce((best, value) =>
        frequency[value] > frequency[best] ? value : best
    );
}

// String questions

function string01Reverse(text) {
    return [...text].reverse().join("");
}

function string02IsPalindrome(text) {
    const normalized = text.toLowerCase().replace(/[^a-z0-9]/g, "");
    return normalized === [...normalized].reverse().join("");
}

function string03CountVowels(text) {
    return (text.match(/[aeiou]/gi) || []).length;
}

function string04CountWords(text) {
    const words = text.trim().match(/\S+/g);
    return words ? words.length : 0;
}

function string05CountCharacters(text) {
    return [...text].reduce((count, character) => {
        count[character] = (count[character] || 0) + 1;
        return count;
    }, {});
}

function string06RemoveDuplicates(text) {
    return [...new Set(text)].join("");
}

function string07ReverseWords(text) {
    return text.trim().split(/\s+/).reverse().join(" ");
}

function string08TitleCase(text) {
    return text.toLowerCase().replace(/\b[a-z]/g, character => character.toUpperCase());
}

function string09Anagrams(first, second) {
    const normalize = text => text.toLowerCase().replace(/[^a-z0-9]/g, "").split("").sort().join("");
    return normalize(first) === normalize(second);
}

function string10FirstNonRepeatingCharacter(text) {
    const frequency = string05CountCharacters(text);
    return [...text].find(character => frequency[character] === 1);
}

function string11LongestWord(text) {
    const words = text.match(/[A-Za-z0-9]+/g) || [];
    return words.reduce((longest, word) => word.length > longest.length ? word : longest, "");
}

function string12AreRotations(first, second) {
    return first.length === second.length && (first + first).includes(second);
}

function string13RemoveSpaces(text) {
    return text.replace(/\s/g, "");
}

function string14IsAlphaNumeric(text) {
    return /^[a-z0-9]+$/i.test(text);
}

function string15ToUpperSnakeCase(text) {
    return text.trim().toLowerCase().replace(/[^a-z0-9]+/g, "_").replace(/^_|_$/g, "").toUpperCase();
}

function string16CountSubstring(text, substring) {
    if (substring.length === 0) return 0;
    let count = 0;
    let index = text.indexOf(substring);
    while (index !== -1) {
        count++;
        index = text.indexOf(substring, index + substring.length);
    }
    return count;
}

function string17Compress(text) {
    if (!text) return "";
    let result = "";
    let count = 1;
    for (let i = 1; i <= text.length; i++) {
        if (text[i] === text[i - 1]) {
            count++;
        } else {
            result += text[i - 1] + (count > 1 ? count : "");
            count = 1;
        }
    }
    return result;
}

function string18Decompress(text) {
    let result = "";
    for (let i = 0; i < text.length;) {
        const character = text[i++];
        let number = "";
        while (i < text.length && /\d/.test(text[i])) number += text[i++];
        result += character.repeat(Number(number || 1));
    }
    return result;
}

function string19IsBalanced(text) {
    const pairs = { ")": "(", "]": "[", "}": "{" };
    const stack = [];
    for (const character of text) {
        if ("([{".includes(character)) stack.push(character);
        if (")]}".includes(character)) {
            if (stack.pop() !== pairs[character]) return false;
        }
    }
    return stack.length === 0;
}

function string20LongestSubstringWithoutRepeats(text) {
    let left = 0;
    let longest = 0;
    const seen = new Map();
    for (let right = 0; right < text.length; right++) {
        if (seen.has(text[right]) && seen.get(text[right]) >= left) {
            left = seen.get(text[right]) + 1;
        }
        seen.set(text[right], right);
        longest = Math.max(longest, right - left + 1);
    }
    return longest;
}

function string21ExtractNumbers(text) {
    return (text.match(/-?\d+(?:\.\d+)?/g) || []).map(Number);
}

function string22MaskDigits(text) {
    return text.replace(/\d/g, "*");
}

function string23ToCamelCase(text) {
    const words = text.toLowerCase().split(/[^a-z0-9]+/).filter(Boolean);
    return words.map((word, index) =>
        index === 0 ? word : word[0].toUpperCase() + word.slice(1)
    ).join("");
}

function string24LongestPalindrome(text) {
    let start = 0;
    let longestLength = 1;
    const expand = (left, right) => {
        while (left >= 0 && right < text.length && text[left] === text[right]) {
            if (right - left + 1 > longestLength) {
                start = left;
                longestLength = right - left + 1;
            }
            left--;
            right++;
        }
    };
    for (let i = 0; i < text.length; i++) {
        expand(i, i);
        expand(i, i + 1);
    }
    return text.slice(start, start + longestLength);
}

function string25CapitalizeAlternating(text) {
    return [...text].map((character, index) =>
        index % 2 === 0 ? character.toUpperCase() : character.toLowerCase()
    ).join("");
}

function string26RemoveVowels(text) {
    return text.replace(/[aeiou]/gi, "");
}

function string27WordFrequency(text) {
    const words = text.toLowerCase().match(/[a-z0-9]+/g) || [];
    return words.reduce((frequency, word) => {
        frequency[word] = (frequency[word] || 0) + 1;
        return frequency;
    }, {});
}

function string28MostFrequentCharacter(text) {
    const normalized = text.replace(/\s/g, "").toLowerCase();
    if (!normalized) return undefined;
    const frequency = string05CountCharacters(normalized);
    return [...normalized].reduce((best, character) =>
        frequency[character] > frequency[best] ? character : best
    );
}

function string29CommonPrefix(words) {
    if (words.length === 0) return "";
    let prefix = words[0];
    for (const word of words.slice(1)) {
        while (!word.startsWith(prefix)) {
            prefix = prefix.slice(0, -1);
            if (!prefix) return "";
        }
    }
    return prefix;
}

function string30AtbashCipher(text) {
    return [...text].map(character => {
        const code = character.charCodeAt(0);
        if (code >= 65 && code <= 90) return String.fromCharCode(90 - (code - 65));
        if (code >= 97 && code <= 122) return String.fromCharCode(122 - (code - 97));
        return character;
    }).join("");
}

const arrayQuestions = [
    ["01 Find maximum", "Easy", array01FindMaximum, [[3, 9, 1, 7], 9]],
    ["02 Find minimum", "Easy", array02FindMinimum, [[3, 9, 1, 7], 1]],
    ["03 Sum", "Easy", array03Sum, [[1, 2, 3, 4], 10]],
    ["04 Average", "Easy", array04Average, [[10, 20, 30], 20]],
    ["05 Reverse", "Easy", array05Reverse, [[1, 2, 3], [3, 2, 1]]],
    ["06 Remove duplicates", "Easy", array06RemoveDuplicates, [[1, 2, 2, 3], [1, 2, 3]]],
    ["07 Count frequency", "Easy", array07CountFrequency, [[1, 2, 1], { 1: 2, 2: 1 }]],
    ["08 Second largest", "Easy", array08SecondLargest, [[10, 20, 30, 20], 20]],
    ["09 Second smallest", "Easy", array09SecondSmallest, [[10, 20, 30, 10], 20]],
    ["10 Move zeros to end", "Easy", array10MoveZerosToEnd, [[0, 1, 0, 3], [1, 3, 0, 0]]],
    ["11 Pair sum", "Easy", array11PairSum, [[2, 7, 11, 15], 9, [2, 7]]],
    ["12 Merge sorted arrays", "Easy", array12MergeSortedArrays, [[1, 3, 5], [2, 4, 6], [1, 2, 3, 4, 5, 6]]],
    ["13 Intersection", "Easy", array13Intersection, [[1, 2, 2, 3], [2, 3, 4], [2, 3]]],
    ["14 Union", "Easy", array14Union, [[1, 2], [2, 3], [1, 2, 3]]],
    ["15 Flatten nested array", "Easy", array15FlattenNestedArray, [[[1, [2]], [3, 4]], [1, 2, 3, 4]]],
    ["16 Rotate right", "Medium", array16RotateRight, [[1, 2, 3, 4], 1, [4, 1, 2, 3]]],
    ["17 Missing number", "Easy", array17MissingNumber, [[3, 0, 1], 3, 2]],
    ["18 Find duplicates", "Easy", array18FindDuplicates, [[1, 2, 2, 3, 3], [2, 3]]],
    ["19 First non-repeating", "Easy", array19FirstNonRepeating, [[2, 2, 3, 4, 3], 4]],
    ["20 Chunk array", "Easy", array20ChunkArray, [[1, 2, 3, 4, 5], 2, [[1, 2], [3, 4], [5]]]],
    ["21 Longest consecutive sequence", "Medium", array21LongestConsecutiveSequence, [[100, 4, 200, 1, 3, 2], 4]],
    ["22 Sort by length", "Easy", array22SortByLength, [["Java", "JS", "Python"], ["JS", "Java", "Python"]]],
    ["23 Product except self", "Medium", array23ProductExceptSelf, [[1, 2, 3, 4], [24, 12, 8, 6]]],
    ["24 Is sorted", "Easy", array24IsSorted, [[1, 2, 3, 4], true]],
    ["25 Remove falsy values", "Easy", array25RemoveFalsyValues, [[0, 1, false, "", "JS", null], [1, "JS"]]],
    ["26 Array difference", "Easy", array26Difference, [[1, 2, 3], [2, 4], [1, 3]]],
    ["27 Partition by condition", "Medium", array27PartitionByCondition, [[1, 2, 3, 4], value => value % 2 === 0, [[2, 4], [1, 3]]]],
    ["28 Transpose matrix", "Medium", array28TransposeMatrix, [[[1, 2, 3], [4, 5, 6]], [[1, 4], [2, 5], [3, 6]]]],
    ["29 Maximum subarray sum", "Medium", array29FindSubarrayWithMaxSum, [[-2, 1, -3, 4, -1, 2, 1], { sum: 6, subarray: [4, -1, 2, 1] }]],
    ["30 Most frequent element", "Easy", array30MostFrequent, [[1, 3, 2, 3, 3, 2], 3]]
];

const stringQuestions = [
    ["01 Reverse string", "Easy", string01Reverse, ["SDET", "TEDS"]],
    ["02 Palindrome", "Easy", string02IsPalindrome, ["A man a plan a canal Panama", true]],
    ["03 Count vowels", "Easy", string03CountVowels, ["SDET interview", 5]],
    ["04 Count words", "Easy", string04CountWords, ["Senior SDET interview", 3]],
    ["05 Character frequency", "Easy", string05CountCharacters, ["aab", { a: 2, b: 1 }]],
    ["06 Remove duplicate characters", "Easy", string06RemoveDuplicates, ["programming", "progamin"]],
    ["07 Reverse words", "Easy", string07ReverseWords, ["I love JavaScript", "JavaScript love I"]],
    ["08 Title case", "Easy", string08TitleCase, ["i love js", "I Love Js"]],
    ["09 Anagram", "Easy", string09Anagrams, ["listen", "silent", true]],
    ["10 First non-repeating character", "Easy", string10FirstNonRepeatingCharacter, ["swiss", "w"]],
    ["11 Longest word", "Easy", string11LongestWord, ["Playwright and Selenium", "Playwright"]],
    ["12 String rotation", "Easy", string12AreRotations, ["abcd", "cdab", true]],
    ["13 Remove spaces", "Easy", string13RemoveSpaces, ["Java Script", "JavaScript"]],
    ["14 AlphaNumeric", "Easy", string14IsAlphaNumeric, ["Test123", true]],
    ["15 Upper snake case", "Easy", string15ToUpperSnakeCase, ["Senior SDET Interview", "SENIOR_SDET_INTERVIEW"]],
    ["16 Count substring", "Easy", string16CountSubstring, ["banana", "ana", 1]],
    ["17 Run-length encode", "Easy", string17Compress, ["aaabbc", "a3b2c"]],
    ["18 Run-length decode", "Easy", string18Decompress, ["a3b2c", "aaabbc"]],
    ["19 Balanced brackets", "Easy", string19IsBalanced, ["{[()]}", true]],
    ["20 Longest unique substring", "Medium", string20LongestSubstringWithoutRepeats, ["abcabcbb", 3]],
    ["21 Extract numbers", "Easy", string21ExtractNumbers, ["Test 10.5 took 20 sec", [10.5, 20]]],
    ["22 Mask digits", "Easy", string22MaskDigits, ["Card 1234", "Card ****"]],
    ["23 Camel case", "Easy", string23ToCamelCase, ["senior sdet interview", "seniorSdetInterview"]],
    ["24 Longest palindrome", "Medium", string24LongestPalindrome, ["babad", "bab"]],
    ["25 Alternating case", "Medium", string25CapitalizeAlternating, ["testing", "TeStInG"]],
    ["26 Remove vowels", "Easy", string26RemoveVowels, ["Selenium", "Slnm"]],
    ["27 Word frequency", "Easy", string27WordFrequency, ["test test pass", { test: 2, pass: 1 }]],
    ["28 Most frequent character", "Medium", string28MostFrequentCharacter, ["automation", "a"]],
    ["29 Longest common prefix", "Medium", string29CommonPrefix, [["flower", "flow", "flight"], "fl"]],
    ["30 Atbash cipher", "Medium", string30AtbashCipher, ["Abcz", "Zyxa"]]
];

function deepEqual(actual, expected) {
    return JSON.stringify(actual) === JSON.stringify(expected);
}

function runExamples() {
    console.log("60 JavaScript Array and String Interview Questions");
    console.log("=================================================");
    let passed = 0;
    const allQuestions = [
        ...arrayQuestions.map(item => ["Array", ...item]),
        ...stringQuestions.map(item => ["String", ...item])
    ];

    allQuestions.forEach(([category, title, difficulty, implementation, testCase]) => {
        const args = testCase.slice(0, -1);
        const expected = testCase[testCase.length - 1];
        const actual = implementation(...args);
        const result = deepEqual(actual, expected);
        passed += result ? 1 : 0;
        console.log(`${result ? "PASS" : "FAIL"} | ${category} ${title} | ${difficulty}`);
        if (!result) console.log(`  Expected: ${JSON.stringify(expected)}, Received: ${JSON.stringify(actual)}`);
    });

    console.log(`=================================================`);
    console.log(`Result: ${passed}/${allQuestions.length} passed`);
}

module.exports = {
    arrayQuestions,
    stringQuestions,
    runExamples,
    array01FindMaximum,
    array02FindMinimum,
    array03Sum,
    array04Average,
    array05Reverse,
    array06RemoveDuplicates,
    array07CountFrequency,
    array08SecondLargest,
    array09SecondSmallest,
    array10MoveZerosToEnd,
    array11PairSum,
    array12MergeSortedArrays,
    array13Intersection,
    array14Union,
    array15FlattenNestedArray,
    array16RotateRight,
    array17MissingNumber,
    array18FindDuplicates,
    array19FirstNonRepeating,
    array20ChunkArray,
    array21LongestConsecutiveSequence,
    array22SortByLength,
    array23ProductExceptSelf,
    array24IsSorted,
    array25RemoveFalsyValues,
    array26Difference,
    array27PartitionByCondition,
    array28TransposeMatrix,
    array29FindSubarrayWithMaxSum,
    array30MostFrequent,
    string01Reverse,
    string02IsPalindrome,
    string03CountVowels,
    string04CountWords,
    string05CountCharacters,
    string06RemoveDuplicates,
    string07ReverseWords,
    string08TitleCase,
    string09Anagrams,
    string10FirstNonRepeatingCharacter,
    string11LongestWord,
    string12AreRotations,
    string13RemoveSpaces,
    string14IsAlphaNumeric,
    string15ToUpperSnakeCase,
    string16CountSubstring,
    string17Compress,
    string18Decompress,
    string19IsBalanced,
    string20LongestSubstringWithoutRepeats,
    string21ExtractNumbers,
    string22MaskDigits,
    string23ToCamelCase,
    string24LongestPalindrome,
    string25CapitalizeAlternating,
    string26RemoveVowels,
    string27WordFrequency,
    string28MostFrequentCharacter,
    string29CommonPrefix,
    string30AtbashCipher
};

if (require.main === module) {
    runExamples();
}
