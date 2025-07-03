import { createFileRoute } from '@tanstack/react-router'
import Student from '../../pages/Student/Student'

export const Route = createFileRoute('/students/')({
  component: Student,
})
