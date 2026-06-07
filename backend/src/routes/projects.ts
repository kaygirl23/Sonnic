import express, { Router, Request, Response } from 'express'
import { v4 as uuidv4 } from 'uuid'

const router: Router = express.Router()

// Get all projects
router.get('/', (req: Request, res: Response) => {
  try {
    // TODO: Fetch from database
    res.json({
      projects: [
        {
          id: uuidv4(),
          name: 'Sample Project',
          description: 'A sample no-code app',
          createdAt: new Date(),
          updatedAt: new Date()
        }
      ]
    })
  } catch (error) {
    res.status(500).json({ error: 'Failed to fetch projects' })
  }
})

// Get single project
router.get('/:id', (req: Request, res: Response) => {
  try {
    const { id } = req.params
    // TODO: Fetch from database
    res.json({
      project: {
        id,
        name: 'Sample Project',
        description: 'A sample no-code app',
        components: [],
        createdAt: new Date(),
        updatedAt: new Date()
      }
    })
  } catch (error) {
    res.status(500).json({ error: 'Failed to fetch project' })
  }
})

// Create project
router.post('/', (req: Request, res: Response) => {
  try {
    const { name, description } = req.body
    const projectId = uuidv4()

    // TODO: Save to database

    res.status(201).json({
      message: 'Project created successfully',
      project: {
        id: projectId,
        name,
        description,
        components: [],
        createdAt: new Date(),
        updatedAt: new Date()
      }
    })
  } catch (error) {
    res.status(400).json({ error: 'Failed to create project' })
  }
})

// Update project
router.put('/:id', (req: Request, res: Response) => {
  try {
    const { id } = req.params
    const { name, description } = req.body

    // TODO: Update in database

    res.json({
      message: 'Project updated successfully',
      project: {
        id,
        name,
        description,
        updatedAt: new Date()
      }
    })
  } catch (error) {
    res.status(400).json({ error: 'Failed to update project' })
  }
})

// Delete project
router.delete('/:id', (req: Request, res: Response) => {
  try {
    const { id } = req.params

    // TODO: Delete from database

    res.json({ message: 'Project deleted successfully' })
  } catch (error) {
    res.status(400).json({ error: 'Failed to delete project' })
  }
})

export default router
