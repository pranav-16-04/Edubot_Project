import { create } from 'zustand';
import { persist } from 'zustand/middleware';

type Student = {
  id: string;
  name: string;
  email: string;
  mentor: string;
  organization: string;
  program: string;
  status: 'Active' | 'Inactive';
};

type StudentStore = {
  students: Student[];
  addStudent: (student: Student) => void;
  updateStudent: (student: Student) => void; // ✅ Added here
};

export const useStudentStore = create<StudentStore>()(
  persist(
    (set) => ({
      students: [
        {
          id: '1',
          name: 'Scarlett Johansson',
          email: 'scarlettjohansson@gmail.com',
          mentor: 'Chloe',
          organization: 'ABC organization',
          program: 'Programming fundamentals',
          status: 'Active',
        },
        {
          id: '2',
          name: 'Rahul kumar',
          email: 'rahul@gmail.com',
          mentor: 'Diana',
          organization: 'XYZ organization',
          program: 'Python for beginners',
          status: 'Inactive',
        },
        {
          id: '3',
          name: 'Tony Stark',
          email: 'stark@gmail.com',
          mentor: 'Chloe',
          organization: 'XYZ organization',
          program: 'Web Development',
          status: 'Active',
        },
        {
          id: '4',
          name: 'Bruce Wayne',
          email: 'iambatman@gmail.com',
          mentor: 'Diana',
          organization: 'ABC organization',
          program: 'Data Science',
          status: 'Active',
        },
        {
          id: '5',
          name: 'Natasha Romanoff',
          email: 'blackwidow@gmail.com',
          mentor: 'Chloe',
          organization: 'XYZ organization',
          program: 'Machine Learning',
          status: 'Inactive',
        },
      ],
      addStudent: (student) =>
        set((state) => ({
          students: [...state.students, student],
        })),
      updateStudent: (updated) => // ✅ Update function
        set((state) => ({
          students: state.students.map((s) =>
            s.id === updated.id ? updated : s
          ),
        })),
    }),
    {
      name: 'student-storage', // key in localStorage
    }
  )
);
