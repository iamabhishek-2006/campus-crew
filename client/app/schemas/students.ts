import z from "zod";

const currentYear=new Date().getFullYear();

const admissionYearRangeRefine = [
  (val: string) => {
    const year = Number(val);
    return year >= 2000 && year <= currentYear + 1;
  },
  {
    message: `Admission year must be between 2000 and ${currentYear + 1}`,
  },
] as const

export const addStudentSchema=z.object({
    studentName:z.string().trim().min(1,{message:"Student name is required"}).min(3,{message:"Student name is too sort"}),
    studentEmail:z.string().trim().email({message:"Invalid email"}),
    studentRollNo:z.string().trim().min(2,{message:"Roll no is required"}).min(3,{message:"roll no is too sort"}),
    department:z.string().trim().min(1,{message:"department is required"}).min(2,{message:"department name is too sort"}).max(30,{message:"Department name is too long"}),
    admissionYear:z.string().trim().min(1,{message:"Admission year is requried"}).regex(/^d{4}$/,{message:"Admission year must be 4 digits year"}).refine(...admissionYearRangeRefine)
})