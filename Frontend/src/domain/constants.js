export const MOCK_RESPONSE = {
  problem: "Write a factorial function in JavaScript.",
  solution_1: `Here's a simple factorial function in JavaScript using both iterative and recursive approaches:\n\n### 1. **Iterative Approach (using a loop)**\n\`\`\`javascript\nfunction factorial(n) {\n    if (n < 0) return NaN; // Factorial of negative numbers is undefined\n    if (n === 0 || n === 1) return 1;\n\n    let result = 1;\n    for (let i = 2; i <= n; i++) {\n        result *= i;\n    }\n    return result;\n}\n\n// Example usage:\nconsole.log(factorial(5)); // Output: 120 (5! = 5 × 4 × 3 × 2 × 1 = 120)\n\`\`\`\n\n### 2. **Recursive Approach**\n\`\`\`javascript\nfunction factorial(n) {\n    if (n < 0) return NaN; // Factorial of negative numbers is undefined\n    if (n === 0 || n === 1) return 1;\n    return n * factorial(n - 1);\n}\n\n// Example usage:\nconsole.log(factorial(5)); // Output: 120\n\`\`\`\n\n### Key Notes:\n- **Edge Cases**:\n  - \`0! = 1\` (by definition).\n  - Negative numbers return \`NaN\` (factorial is not defined for negatives).\n- **Performance**:\n  - The **iterative** approach is generally more efficient for large numbers (avoids stack overflow).\n  - The **recursive** approach is elegant but may hit stack limits for very large \`n\` (e.g., \`n > 10000\` in most JS engines).\n\n### Bonus: **One-Liner (Recursive)**\n\`\`\`javascript\nconst factorial = n => n < 0 ? NaN : n <= 1 ? 1 : n * factorial(n - 1);\n\`\`\``,
  solution_2: `Certainly! Below is a simple implementation of a factorial function in JavaScript. This function calculates the factorial of a given non-negative integer using recursion.\n\n\`\`\`javascript\nfunction factorial(n) {\n    // Base case: factorial of 0 or 1 is 1\n    if (n === 0 || n === 1) {\n        return 1;\n    }\n    // Recursive case: n * factorial of (n-1)\n    return n * factorial(n - 1);\n}\n\n// Example usage:\nconsole.log(factorial(5)); // Output: 120\n\`\`\`\n\n### Explanation:\n- **Base Case**: If \`n\` is 0 or 1, the function returns 1, since the factorial of 0 and 1 is defined as 1.\n- **Recursive Case**: For any other positive integer \`n\`, the function calls itself with \`n-1\` and multiplies the result by \`n\`.\n\n### Iterative Version:\nIf you prefer an iterative approach, here's how you can implement it:\n\n\`\`\`javascript\nfunction factorialIterative(n) {\n    let result = 1;\n    for (let i = 2; i <= n; i++) {\n        result *= i;\n    }\n    return result;\n}\n\n// Example usage:\nconsole.log(factorialIterative(5)); // Output: 120\n\`\`\`\n\n### Explanation:\n- **Initialization**: Start with \`result\` set to 1.\n- **Loop**: Multiply \`result\` by each integer from 2 to \`n\`.\n- **Return**: The final value of \`result\` is the factorial of \`n\`.\n\nBoth versions will correctly compute the factorial of a given non-negative integer. Choose the one that best fits your needs or preferences!`,
  judge_recommendation: {
    solution_1_score: 100,
    solution_2_score: 88,
  },
};

export const SUGGESTIONS = [
  'Write a factorial function in JavaScript',
  'Implement a binary search algorithm',
  'Create a debounce function in TypeScript',
  'Explain merge sort with code',
];
