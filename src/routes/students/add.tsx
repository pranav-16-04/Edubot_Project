import { createFileRoute } from '@tanstack/react-router';
import AddStudent from '../../pages/Student/AddStudent';

export const Route = createFileRoute('/students/add')({
  component: AddStudent,
});
