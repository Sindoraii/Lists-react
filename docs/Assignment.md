## Assignment
Implement tasks list with different task views from static data source that should load and scroll smoothly without any glitch / pause

## Requirements for pagination
- render list of tasks, returned by `createTasksList` function
- 10000 of tasks should be rendered
- list container should take all available vertical space and be adaptive by height
- list container should scroll by vertical axis
- tasks with passed deadline should have different view
- pagination panel should be available for users
- user should have opportunity to change number of items per page
- user should see number of pages and the number of the current page
- user should be available to go to random page in random order (no order prerequisites)

## Requirements for virtualized list
- render list of tasks, returned by `createTasksList` function
- 10000 of tasks should be rendered
- list container should take all available vertical space and be adaptive by height
- list container should scroll by vertical axis
- tasks with passed deadline should have different view
- action panel with "To top" and "To last" buttons should be available for user
- if a user click button "To back", list should be scrolled to the last viewed element
- if a user click button "To top", list should be scrolled to the first element
- (optional) scrollTo with animated scrolling should be used for "To top" / "To back" functionality implementation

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
