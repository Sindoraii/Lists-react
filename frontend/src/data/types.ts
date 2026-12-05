export type Assignee = {
  id: string
  name: string
}

/** Date rendered as 'dd-mm-yyyy', e.g. '07-03-2026' */
export type DateString = string

export type Task = {
  id: string
  title: string
  description?: string
  assignee: Assignee
  createTime: DateString
  deadlineDate: DateString
}
