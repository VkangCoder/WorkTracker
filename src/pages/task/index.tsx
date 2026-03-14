// src/pages/task/index.tsx
import { Button, Space } from 'antd'
import { LayoutGrid, List } from 'lucide-react'
import { useNavigate } from 'react-router-dom'

import { usePermission } from '@/hooks/usePermission'
import TaskBoard from './components/TaskBoard'
import TaskList from './components/TaskList'
import TaskFilter from './components/TaskFilter'

interface Props {
  view?: 'board' | 'list' | 'my' | 'assign'
}

export default function TasksPage({ view = 'board' }: Props) {
  const navigate = useNavigate()
  const { isAdmin, isSuperAdmin } = usePermission()
  const canSwitchView = isAdmin() || isSuperAdmin()

  return (
    <div className="flex flex-col gap-4">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-lg font-semibold m-0">Tasks</h2>
          <p className="text-xs text-gray-400 mt-0.5">
            {view === 'my' ? 'Assigned to me' : 'All tasks in project'}
          </p>
        </div>

        {canSwitchView && (
          <Space.Compact>
            <Button
              icon={<LayoutGrid size={14} />}
              type={view === 'board' ? 'primary' : 'default'}
              onClick={() => navigate('/tasks/board')}>
              Board
            </Button>
            <Button
              icon={<List size={14} />}
              type={view === 'list' ? 'primary' : 'default'}
              onClick={() => navigate('/tasks/list')}>
              List
            </Button>
          </Space.Compact>
        )}
      </div>

      {/* Filter bar — dùng chung cả 2 view */}
      <TaskFilter />

      {/* View content */}
      {view === 'board' && <TaskBoard />}
      {view === 'list' && <TaskList />}
      {view === 'my' && <TaskList />}
      {view === 'assign' && <TaskList />}
    </div>
  )
}
