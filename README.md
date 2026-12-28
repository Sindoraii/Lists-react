## List Rendering

This project is a portfolio demonstration of optimizing list rendering in React + TS. 
The goal is not just to display a list of tasks, but to show, through working implementations.

There are two core strategies for handling large lists, each as a self-contained example:
- **Pagination** — rendering data in discrete chunks, giving users explicit control over navigation.
- **Virtualization (WIP)** — rendering only the items currently visible in the viewport, keeping the DOM small even when the underlying dataset contains thousands of entries.

Each strategy is built as a reusable, isolated component, so the codebase serves as a reference for how to apply these techniques in a real React application.

---

### How to run dev server


#### Frontend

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

---

### Data source 
`frontend/src/data/localTasksListSource.ts`

Static generator-function, that synchronously returns a list of Task objects.

`Count` parameter is length of the returned list

---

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
