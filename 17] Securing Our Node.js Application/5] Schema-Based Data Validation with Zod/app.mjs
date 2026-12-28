import * as z from "zod";

// const schema = z.string();
// const schema = z
//   .string("Please enter a valid string.")
//   .min(3, "Please enter minimum 3 characters.")
//   .max(6)
//   .startsWith("aa", 'Should start with "aa".');

// const schema = z
//   .string("Please enter a valid string.")
//   .regex(/^\d{4}$/, "Please enter a valid 4 digit number.");

const schema = z.object({
  name: z
    .string("Please enter a valid string.")
    .min(3, "Please enter minimum 3 characters.")
    .max(100, "Max 100 characters are allowed."),
  age: z.number().lte(120, "Age cannot be greater than 120."),
  email: z.email().optional(),
});

const rawData = { name: "Sharvil", age: 40 };

// try {
//   const validatedData = schema.parse(rawData);
//   console.log(validatedData);
// } catch (error) {
//   console.log(error.issues);
// }

// console.log("object");

const result = schema.safeParse(rawData);
if (result.success) {
  console.log(result.data);
} else {
  console.log(result.error.issues);
}

console.log("object");
