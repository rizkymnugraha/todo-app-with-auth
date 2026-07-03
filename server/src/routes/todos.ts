import { Router } from 'express'
import { prisma } from '../lib/prisma.js'
import { authenticate } from '../middleware/auth.js'
import { validate } from '../middleware/validate.js'
import { createTodoSchema, updateTodoSchema } from '../schemas/todoSchema.js'
import { createError } from '../middleware/errorHandler.js'

const router = Router()

// All todo routes require authentication
router.use(authenticate)

// GET /api/todos — list current user's todos
router.get('/', async (req, res, next) => {
  try {
    const todos = await prisma.todo.findMany({
      where: { userId: req.user!.userId },
      orderBy: { createdAt: 'desc' },
    })
    res.json({ data: todos })
  } catch (err) {
    next(err)
  }
})

// POST /api/todos — create a new todo
router.post('/', validate(createTodoSchema), async (req, res, next) => {
  try {
    const todo = await prisma.todo.create({
      data: {
        text: req.body.text,
        userId: req.user!.userId,
      },
    })
    res.status(201).json({ data: todo })
  } catch (err) {
    next(err)
  }
})

// PATCH /api/todos/mark-all — mark all active todos as complete
// MUST be before /:id to avoid "mark-all" being captured as an id param
router.patch('/mark-all', async (req, res, next) => {
  try {
    const result = await prisma.todo.updateMany({
      where: { userId: req.user!.userId, completed: false },
      data: { completed: true },
    })
    res.json({ data: { updated: result.count } })
  } catch (err) {
    next(err)
  }
})

// DELETE /api/todos/completed — clear all completed todos
// MUST be before /:id to avoid "completed" being captured as an id param
router.delete('/completed', async (req, res, next) => {
  try {
    await prisma.todo.deleteMany({
      where: { userId: req.user!.userId, completed: true },
    })
    res.status(204).end()
  } catch (err) {
    next(err)
  }
})

// PATCH /api/todos/:id — update a todo (toggle complete, edit text)
router.patch('/:id', validate(updateTodoSchema), async (req, res, next) => {
  try {
    const id = req.params.id as string

    // Verify ownership
    const existing = await prisma.todo.findUnique({ where: { id } })
    if (!existing) {
      throw createError(404, 'Todo not found')
    }
    if (existing.userId !== req.user!.userId) {
      throw createError(403, 'Not authorized to update this todo')
    }

    const todo = await prisma.todo.update({
      where: { id },
      data: req.body,
    })
    res.json({ data: todo })
  } catch (err) {
    next(err)
  }
})

// DELETE /api/todos/:id — delete a single todo
router.delete('/:id', async (req, res, next) => {
  try {
    const id = req.params.id as string

    const existing = await prisma.todo.findUnique({ where: { id } })
    if (!existing) {
      throw createError(404, 'Todo not found')
    }
    if (existing.userId !== req.user!.userId) {
      throw createError(403, 'Not authorized to delete this todo')
    }

    await prisma.todo.delete({ where: { id } })
    res.status(204).end()
  } catch (err) {
    next(err)
  }
})

export default router
