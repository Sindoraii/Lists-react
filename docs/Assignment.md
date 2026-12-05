## Meta

### Technical description
Render static list of items

### Set of FP
- DataSource
- ListContainer
- ListItem
- ListItemView
- ActiveWindowManager (Intersection Observer based)

### Set of FP implementations
// TODO

### Environment Modules
- no modules

## Prerequisites
### Programming
- TBD
### JS
- Arrays
- Callback functions
### Web API
- View manipulation (DOM, React, Vue, Angular, other)
- Intersection Observer API
- CSS colors, borders, layouts

## Business Domain
Task Management

## Assignment
Implement tasks list with different task views from static data source that should load and scroll smoothly without any glitch / pause

## Requirements
- render list of tasks, returned by `createTasksList` function
- 10000 of tasks should be rendered
- list container should take all available vertical space and be adaptive by height
- list container should scroll by vertical axis
- tasks with passed deadline should have different view
- action panel with "To top" and "To last" buttons should be available for user
- if a user click button "To last", list should be scrolled to the last element
- if a user click button "To top", list should be scrolled to the first element
- (optional) scrollTo with animated scrolling should be used for "To top" / "To button" functionality implementation

## API
`createTasksList` function (frontend)

## Data model
### createTasksList result
```typescript
type Result = Task[];
```

### Task
```typescript
type Task = {  
  id: string  
  title: string  
  description?: string  
  assignee: Assignee  
  createTime: DateString  
  deadlineDate: DateString  
}
