import type { Assignee, DateString, Task } from './types'

export const ASSIGNEES: Assignee[] = [
  { id: 'a-01', name: 'Anna Petrova' },
  { id: 'a-02', name: 'Boris Kuznetsov' },
  { id: 'a-03', name: 'Carla Mendes' },
  { id: 'a-04', name: 'Daniel Osei' },
  { id: 'a-05', name: 'Elena Rossi' },
  { id: 'a-06', name: 'Farid Haddad' },
  { id: 'a-07', name: 'Grace Lin' },
  { id: 'a-08', name: 'Hugo Bernard' },
  { id: 'a-09', name: 'Irina Volkova' },
  { id: 'a-10', name: 'Jonas Weber' },
  { id: 'a-11', name: 'Karin Nilsson' },
  { id: 'a-12', name: 'Liam O’Connor' },
  { id: 'a-13', name: 'Marta Kowalska' },
  { id: 'a-14', name: 'Nikolai Orlov' },
  { id: 'a-15', name: 'Olivia Bennett' },
  { id: 'a-16', name: 'Pavel Novak' },
  { id: 'a-17', name: 'Quentin Dubois' },
  { id: 'a-18', name: 'Rina Tanaka' },
  { id: 'a-19', name: 'Sofia Marquez' },
  { id: 'a-20', name: 'Tomas Silva' },
  { id: 'a-21', name: 'Ulla Virtanen' },
  { id: 'a-22', name: 'Viktor Ivanov' },
]

const TASK_TEMPLATES: { title: string; description: string }[] = [
  { title: 'Update onboarding flow', description: 'Rework the first-run screens so new users reach the dashboard in three steps.' },
  { title: 'Fix pagination on orders page', description: 'The last page renders an empty list when the total count is a multiple of the page size.' },
  { title: 'Migrate legacy auth tokens', description: 'Move remaining users from the old token format to the refreshable one.' },
  { title: 'Write API integration tests', description: 'Cover the reporting endpoints, including error and timeout paths.' },
  { title: 'Redesign task card', description: 'Show assignee, deadline and status without truncating long titles.' },
  { title: 'Reduce bundle size', description: 'Split vendor chunks and drop the unused date library.' },
  { title: 'Add CSV export', description: 'Let users export the current filtered list with the columns they see.' },
  { title: 'Investigate slow search', description: 'Search over large workspaces takes more than two seconds.' },
  { title: 'Set up error monitoring', description: 'Report unhandled exceptions with release and user context attached.' },
  { title: 'Refactor list state management', description: 'Extract filtering and sorting into a single reusable hook.' },
  { title: 'Localize notification emails', description: 'Support English, German and Spanish templates.' },
  { title: 'Document deployment process', description: 'Describe environments, required secrets and the rollback procedure.' },
  { title: 'Improve mobile layout', description: 'Fix horizontal scrolling on screens narrower than 380px.' },
  { title: 'Audit third-party licenses', description: 'List dependencies with copyleft licenses and propose replacements.' },
  { title: 'Add keyboard navigation', description: 'Support arrow keys and Enter in the task list.' },
  { title: 'Clean up feature flags', description: 'Remove flags that have been fully rolled out for over a quarter.' },
  { title: 'Prepare quarterly report', description: 'Collect delivery metrics and summarize the main risks.' },
  { title: 'Upgrade build toolchain', description: 'Move to the latest bundler version and verify the production build.' },
  { title: 'Handle offline mode', description: 'Queue changes locally and sync them once the connection is back.' },
  { title: 'Review access permissions', description: 'Check who still has admin rights in staging and revoke stale accounts.' },
]

const MS_IN_DAY = 24 * 60 * 60 * 1000

/** Share of tasks whose deadline is already in the past */
const OVERDUE_SHARE = 0.25

/** Random integer in [min, max], both inclusive */
function randomInt(min: number, max: number): number {
  return min + Math.floor(Math.random() * (max - min + 1))
}

function pickRandom<T>(items: T[]): T {
  return items[randomInt(0, items.length - 1)]
}

function startOfToday(): Date {
  const now = new Date()
  return new Date(now.getFullYear(), now.getMonth(), now.getDate())
}

function addDays(date: Date, days: number): Date {
  return new Date(date.getTime() + days * MS_IN_DAY)
}

export function formatDate(date: Date): DateString {
  const day = String(date.getDate()).padStart(2, '0')
  const month = String(date.getMonth() + 1).padStart(2, '0')
  return `${day}-${month}-${date.getFullYear()}`
}

/** Indexes of the tasks that should be overdue, spread randomly over the list */
function pickOverdueIndexes(count: number): Set<number> {
  const indexes = new Set<number>()
  const overdueCount = Math.round(count * OVERDUE_SHARE)

  while (indexes.size < overdueCount) {
    indexes.add(randomInt(0, count - 1))
  }

  return indexes
}

function createTask(today: Date, overdue: boolean): Task {
  const template = pickRandom(TASK_TEMPLATES)

  let createTime: Date
  let deadlineDate: Date

  if (overdue) {
    // Deadline somewhere in the last two months, created at least two days before it
    deadlineDate = addDays(today, -randomInt(1, 60))
    createTime = addDays(deadlineDate, -randomInt(2, 30))
  } else {
    createTime = addDays(today, -randomInt(1, 90))
    const earliestDeadline = addDays(createTime, 2)
    const plannedDeadline = addDays(today, randomInt(0, 60))
    deadlineDate = plannedDeadline > earliestDeadline ? plannedDeadline : earliestDeadline
  }

  const task: Task = {
    id: crypto.randomUUID(),
    title: template.title,
    assignee: pickRandom(ASSIGNEES),
    createTime: formatDate(createTime),
    deadlineDate: formatDate(deadlineDate),
  }

  // description is optional, so a part of the tasks goes without it
  if (Math.random() > 0.25) {
    task.description = template.description
  }

  return task
}

/**
 * Creates `count` mock tasks.
 *
 * Every task is created in the past and has a deadline at least two days after
 * its creates date; about 25% of them are already overdue.
 */
export function createTasksList(count: number): Task[] {
  if (count <= 0) {
    return []
  }

  const today = startOfToday()
  const overdueIndexes = pickOverdueIndexes(count)

  return Array.from({ length: count }, (_, index) =>
    createTask(today, overdueIndexes.has(index)),
  )
}

export default createTasksList
