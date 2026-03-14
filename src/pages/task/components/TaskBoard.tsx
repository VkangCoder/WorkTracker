// src/pages/task/components/TaskBoard.tsx

import TaskCard, { type Task } from './TaskCard'

const COLUMNS = [
  { key: 'todo', label: 'To Do', color: '#94a3b8' },
  { key: 'in_progress', label: 'In Progress', color: '#f59e0b' },
  { key: 'review', label: 'Review', color: '#8b5cf6' },
  { key: 'blocked', label: 'Blocked', color: '#ef4444' },
  { key: 'done', label: 'Done', color: '#22c55e' },
]

const MOCK_TASKS: Task[] = [
  {
    id: 1,
    title: 'Setup DB schema',
    status: 'done',
    priority: 'high',
    assignee: 'Nam',
    due_date: '2024-03-10',
  },
  {
    id: 2,
    title: 'Build login page',
    status: 'in_progress',
    priority: 'urgent',
    assignee: 'Lan',
    due_date: '2024-03-12',
  },
  {
    id: 3,
    title: 'Write API auth',
    status: 'todo',
    priority: 'high',
    assignee: 'Minh',
    due_date: '2024-03-15',
  },
  {
    id: 4,
    title: 'Deploy staging',
    status: 'blocked',
    priority: 'medium',
    assignee: 'Nam',
    due_date: '2024-03-08',
  },
  {
    id: 5,
    title: 'Code review PR#12',
    status: 'review',
    priority: 'low',
    assignee: 'Lan',
    due_date: '2024-03-20',
  },
]

export default function TaskBoard() {
  return (
    <div className="flex gap-3 overflow-x-auto pb-4">
      {COLUMNS.map(col => {
        const tasks = MOCK_TASKS.filter(t => t.status === col.key)
        return (
          <div
            key={col.key}
            className="shrink-0 w-65 rounded-xl p-3"
            style={{
              background: 'rgba(0,0,0,0.02)',
              border: '1px solid #f0f0f0',
            }}>
            {/* Column header */}
            <div className="flex items-center justify-between mb-3">
              <div className="flex items-center gap-2">
                <span
                  className="w-2 h-2 rounded-full"
                  style={{ background: col.color }}
                />
                <span className="text-xs font-semibold text-gray-600">
                  {col.label}
                </span>
              </div>
              <span
                className="text-[11px] font-mono px-2 py-0.5 rounded-full"
                style={{ background: col.color + '20', color: col.color }}>
                {tasks.length}
              </span>
            </div>

            {/* Cards */}
            <div className="flex flex-col gap-2">
              {tasks.map(task => (
                <TaskCard key={task.id} task={task} />
              ))}
            </div>
          </div>
        )
      })}
    </div>
  )
}
