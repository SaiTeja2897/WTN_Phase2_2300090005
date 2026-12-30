// Day 24 - TypeScript Fundamentals: Variables, Data Types, Arrays, Functions, Loops, Conditions

// 1. Primitive Data Types & Variables
const academyName: string = "Wipro TalentNext Phase 2";
let batchYear: number = 2026;
let isActiveBatch: boolean = true;
let optionalNote: string | null = null;

console.log(`=== ${academyName} (${batchYear}) | Active: ${isActiveBatch} ===`);

// 2. Tuples & Union Types
const studentTuple: [number, string, number] = [101, "Basava Sai Teja", 92.5];
let gradeOrScore: string | number = "A+";
console.log("Tuple:", studentTuple, "| Grade/Score:", gradeOrScore);

// 3. Arrays
const departments: string[] = ["CSE", "ECE", "IT", "AI & DS"];
const marksList: number[] = [88, 92, 76, 95, 64, 81];

// 4. Functions (Typed parameters, return types, optional/default params)
function calculateAverage(scores: number[]): number {
  if (scores.length === 0) return 0;
  let total = 0;
  for (const score of scores) {
    total += score;
  }
  return Number((total / scores.length).toFixed(2));
}

const getGrade = (marks: number): string => {
  if (marks >= 90) return "A+";
  if (marks >= 80) return "A";
  if (marks >= 70) return "B";
  if (marks >= 60) return "C";
  return "F";
};

function formatStudentSummary(name: string, department: string, marks: number = 75): string {
  return `${name} (${department}) -> Marks: ${marks}, Grade: ${getGrade(marks)}`;
}

// 5. Loops & Conditions
console.log("\n--- Departments (for loop) ---");
for (let i = 0; i < departments.length; i++) {
  console.log(`${i + 1}. ${departments[i]}`);
}

console.log("\n--- Marks Evaluation (for..of & if-else) ---");
for (const mark of marksList) {
  const status = mark >= 70 ? "Distinction/Pass" : "Needs Improvement";
  console.log(`Score: ${mark} | Grade: ${getGrade(mark)} | Status: ${status}`);
}

console.log("\n--- Average & Summary ---");
console.log("Class Average:", calculateAverage(marksList));
console.log(formatStudentSummary("Ananya Sharma", "CSE", 91));
console.log(formatStudentSummary("Rahul Verma", "IT"));
