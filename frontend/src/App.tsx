import { RouterProvider } from 'react-router-dom'
import { router } from './router'
import createTasksList from "./data/localTasksListSource.ts";

function App() {
    const tasks = createTasksList(100);
    console.log(JSON.stringify(tasks, null, 2));

  return <RouterProvider router={router} />
}

export default App
