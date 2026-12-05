## How to run dev server

### Frontend

Navigate to the `frontend` directory and install dependencies:

```bash
cd frontend
npm install
```

Start the Vite development server:

```bash
npm run dev
```

The app will be available at `http://localhost:5173`.

## Data Source and Data Model

### Data source 
`frontend/src/data/localTasksListSource.ts`

Static generator-function, that synchronously returns a list of Task objects.

`Count` parameter is length of the returned list

### Data Model
#### createTasksList result
```typescript
type Result = Task[];
```

#### Task
```typescript
type Task = {  
  id: string  
  title: string  
  description?: string  
  assignee: Assignee  
  createTime: DateString  
  deadlineDate: DateString  
}
