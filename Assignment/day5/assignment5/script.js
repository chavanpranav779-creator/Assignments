const students = [
  {
    id: 1,
    name: "Rahul Patil",
    email: "rahul@gmail.com",
    course: "MERN Stack",
    marks: 85,
    city: "Pune",
    isActive: true,
  },
  {
    id: 2,
    name: "Priya Sharma",
    email: "priya@gmail.com",
    course: "Java",
    marks: 92,
    city: "Mumbai",
    isActive: true,
  },
  {
    id: 3,
    name: "Amit Deshmukh",
    email: "amit@gmail.com",
    course: "Python",
    marks: 68,
    city: "Pune",
    isActive: false,
  },
  {
    id: 4,
    name: "Sneha Joshi",
    email: "sneha@gmail.com",
    course: "MERN Stack",
    marks: 75,
    city: "Nashik",
    isActive: true,
  },
  {
    id: 5,
    name: "Rohan Shinde",
    email: "rohan@gmail.com",
    course: "Java",
    marks: 55,
    city: "Mumbai",
    isActive: true,
  },
  {
    id: 6,
    name: "Neha Pawar",
    email: "neha@gmail.com",
    course: "Python",
    marks: 88,
    city: "Pune",
    isActive: true,
  },
];

console.log("1. All Student Records:");
students.forEach((student) => {
  console.log(student);
}); 

const studentDetails = students.map((student) => ({
  name: student.name,
  email: student.email,
  course: student.course,
}));
console.log("\n2. Student Name, Email, and Course:");
console.log(studentDetails);

const mernStudents = students.filter(
  (student) => student.course === "MERN Stack"
);
console.log("\n3. Students Enrolled in MERN Stack:");
console.log(mernStudents);

const topScorers = students.filter((student) => student.marks > 75);
console.log("\n4. Students with Marks > 75:");
console.log(topScorers);

const studentId3 = students.find((student) => student.id === 3);
console.log("\n5. Student with ID 3:");
console.log(studentId3);


const sortedByMarks = [...students].sort((a, b) => b.marks - a.marks);
console.log("\n6. Students Sorted by Marks (Descending):");
console.log(sortedByMarks);

const upperCaseNames = students.map((student) => student.name.toUpperCase());
console.log("\n7. Student Names in Uppercase:");
console.log(upperCaseNames);