// src/pages/task/components/TaskList.tsx
import { Table, Tag, Avatar } from 'antd'
import type { ColumnsType } from 'antd/es/table'

interface Task {
  id: number
  title: string
  status: string
  priority: string
  assignee: string
  due_date: string
}

const STATUS_COLOR: Record<string, string> = {
  todo: 'default',
  in_progress: 'warning',
  review: 'purple',
  blocked: 'error',
  done: 'success',
}
const PRIORITY_COLOR: Record<string, string> = {
  low: 'cyan',
  medium: 'blue',
  high: 'orange',
  urgent: 'red',
}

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
]

// interface Props {
//   filterByMe?: boolean
//   showAssignActions?: boolean
// }

export default function TaskList() {
  const columns: ColumnsType<Task> = [
    {
      title: 'Title',
      dataIndex: 'title',
      key: 'title',
      render: v => <span className="font-medium">{v}</span>,
    },
    {
      title: 'Status',
      dataIndex: 'status',
      key: 'status',
      render: v => <Tag color={STATUS_COLOR[v]}>{v.replace('_', ' ')}</Tag>,
    },
    {
      title: 'Priority',
      dataIndex: 'priority',
      key: 'priority',
      render: v => <Tag color={PRIORITY_COLOR[v]}>{v}</Tag>,
    },
    {
      title: 'Assignee',
      dataIndex: 'assignee',
      key: 'assignee',
      render: v => (
        <div className="flex items-center gap-2">
          <Avatar size={20} style={{ background: '#f97316', fontSize: 11 }}>
            {v[0]}
          </Avatar>
          <span className="text-sm">{v}</span>
        </div>
      ),
    },
    { title: 'Due Date', dataIndex: 'due_date', key: 'due_date' },
  ]

  return (
    <Table
      rowKey="id"
      columns={columns}
      dataSource={MOCK_TASKS}
      size="small"
      pagination={{ pageSize: 10 }}
    />
  )
}
