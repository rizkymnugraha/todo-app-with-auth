import { z } from 'zod'

export const createTodoSchema = z.object({
  text: z.string().min(1, 'Todo text is required').max(500, 'Todo text is too long'),
})

export const updateTodoSchema = z.object({
  text: z.string().min(1).max(500).optional(),
  completed: z.boolean().optional(),
})

export const paramsSchema = z.object({
  id: z.string().min(1),
})

export type CreateTodoInput = z.infer<typeof createTodoSchema>
export type UpdateTodoInput = z.infer<typeof updateTodoSchema>
