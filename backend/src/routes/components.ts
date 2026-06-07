import express, { Router, Request, Response } from 'express'
import { v4 as uuidv4 } from 'uuid'

const router: Router = express.Router()

// Get component library
router.get('/library', (req: Request, res: Response) => {
  res.json({
    components: [
      {
        id: 'button',
        name: 'Button',
        category: 'Input',
        description: 'Clickable button component',
        properties: ['label', 'onClick', 'disabled', 'variant']
      },
      {
        id: 'text',
        name: 'Text',
        category: 'Display',
        description: 'Text display component',
        properties: ['content', 'fontSize', 'color', 'alignment']
      },
      {
        id: 'image',
        name: 'Image',
        category: 'Display',
        description: 'Image display component',
        properties: ['src', 'alt', 'width', 'height']
      },
      {
        id: 'container',
        name: 'Container',
        category: 'Layout',
        description: 'Container component',
        properties: ['padding', 'background', 'border', 'layout']
      },
      {
        id: 'grid',
        name: 'Grid',
        category: 'Layout',
        description: 'Grid layout component',
        properties: ['columns', 'gap', 'items']
      },
      {
        id: 'list',
        name: 'List',
        category: 'Display',
        description: 'List component',
        properties: ['items', 'itemComponent', 'onItemClick']
      }
    ]
  })
})

// Add component to project
router.post('/:projectId/add', (req: Request, res: Response) => {
  try {
    const { projectId } = req.params
    const { componentType, properties } = req.body
    const componentId = uuidv4()

    // TODO: Save to database

    res.status(201).json({
      message: 'Component added successfully',
      component: {
        id: componentId,
        projectId,
        type: componentType,
        properties,
        createdAt: new Date()
      }
    })
  } catch (error) {
    res.status(400).json({ error: 'Failed to add component' })
  }
})

// Update component
router.put('/:projectId/:componentId', (req: Request, res: Response) => {
  try {
    const { projectId, componentId } = req.params
    const { properties } = req.body

    // TODO: Update in database

    res.json({
      message: 'Component updated successfully',
      component: {
        id: componentId,
        projectId,
        properties,
        updatedAt: new Date()
      }
    })
  } catch (error) {
    res.status(400).json({ error: 'Failed to update component' })
  }
})

export default router
