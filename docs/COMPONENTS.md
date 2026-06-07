# Component Library

Sonnic comes with a comprehensive library of pre-built components for creating web and mobile applications.

## Available Components

### Display Components

#### Text
Display text content with customizable styling.

**Properties:**
- `content` - The text to display
- `fontSize` - Size of the text (px or em)
- `color` - Text color
- `alignment` - Left, center, or right alignment
- `fontWeight` - Bold, normal, or light

#### Image
Display images from URLs or uploaded files.

**Properties:**
- `src` - Image URL or file path
- `alt` - Alternative text
- `width` - Image width
- `height` - Image height
- `objectFit` - Cover, contain, or fill

### Input Components

#### Button
Clickable button that triggers actions.

**Properties:**
- `label` - Button text
- `variant` - Primary, secondary, danger, success
- `size` - Small, medium, large
- `disabled` - Enable/disable state
- `onClick` - Action to trigger on click

#### Input Field
Text input for user data entry.

**Properties:**
- `placeholder` - Placeholder text
- `type` - Text, email, password, number
- `required` - Mark as required
- `validation` - Validation rules

### Layout Components

#### Container
Basic layout container for grouping components.

**Properties:**
- `padding` - Internal spacing
- `background` - Background color
- `border` - Border style and color
- `borderRadius` - Corner roundness

#### Grid
Responsive grid layout.

**Properties:**
- `columns` - Number of columns
- `gap` - Space between items
- `items` - Grid items

#### Flex
Flexible box layout.

**Properties:**
- `direction` - Row or column
- `justifyContent` - Justify content alignment
- `alignItems` - Items alignment
- `gap` - Space between items

### Data Components

#### List
Display lists of items.

**Properties:**
- `items` - Array of items
- `itemComponent` - Component to render each item
- `onItemClick` - Action on item click
- `virtualized` - Enable for large lists

#### Table
Display data in tabular format.

**Properties:**
- `columns` - Column definitions
- `data` - Table data
- `sortable` - Enable sorting
- `pagination` - Enable pagination

#### Card
Container for grouped content.

**Properties:**
- `title` - Card title
- `description` - Card description
- `image` - Card image
- `footer` - Card footer content

## Using Components

### Basic Usage

1. **Drag component** from the library onto the canvas
2. **Configure properties** in the properties panel
3. **Set up actions** like onClick, onChange, etc.
4. **Connect to data** sources or integrate APIs

### Example: Creating a Contact Form

1. Drag a **Container**
2. Add a **Text** component for the title
3. Add **Input Fields** for name, email, message
4. Add a **Button** to submit
5. Configure button action to call an API endpoint

## Advanced Features

### Data Binding
Connect component properties to data sources:
- API endpoints
- Database queries
- Component state
- URL parameters

### Conditional Rendering
Show/hide components based on conditions:
- Component state
- User authentication
- Data values
- User permissions

### Animations
Add animations to components:
- Fade in/out
- Slide up/down
- Zoom
- Rotate

## Creating Custom Components

You can create custom components by extending the base component library.

```javascript
export const CustomComponent = {
  id: 'custom-component',
  name: 'My Custom Component',
  icon: 'icon-name',
  properties: [
    { name: 'label', type: 'string', default: 'Label' },
    { name: 'color', type: 'color', default: '#000000' }
  ],
  render: (props) => {
    return <div className="custom">{props.label}</div>
  }
}
```

## Best Practices

1. **Use semantic components** - Choose the right component for the job
2. **Keep it simple** - Don't overcomplicate layouts
3. **Responsive design** - Test on mobile and desktop
4. **Performance** - Use virtualization for large lists
5. **Accessibility** - Add proper labels and alt text

## Troubleshooting

**Component not rendering:**
- Check component properties
- Verify data binding
- Check browser console for errors

**Styling issues:**
- Review CSS classes
- Check for conflicts
- Use inspector tool

**Performance issues:**
- Use virtualization for large lists
- Lazy load images
- Optimize data queries

## More Resources

- [API Documentation](./API.md)
- [Integration Guide](./INTEGRATIONS.md)
- [Deployment Guide](./DEPLOYMENT.md)
