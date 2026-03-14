// src/pages/task/components/TaskFilter.tsx
import { Button, Input, Select } from 'antd'
import { ListFilter, RotateCcw, Search } from 'lucide-react'
import { useCallback, useState } from 'react'
import { usePermission } from '@/hooks/usePermission'

// ─── Types ────────────────────────────────────────────────────────────────────
export interface TaskFilterValues {
  search: string
  status: string | undefined
  priority: string | undefined
  assignee: string | undefined
}

interface TaskFilterProps {
  onChange?: (filters: TaskFilterValues) => void
}

// ─── Constants ────────────────────────────────────────────────────────────────
const STATUS_OPTIONS = [
  { value: 'todo', label: 'To Do' },
  { value: 'in_progress', label: 'In Progress' },
  { value: 'review', label: 'Review' },
  { value: 'blocked', label: 'Blocked' },
  { value: 'done', label: 'Done' },
]

const PRIORITY_OPTIONS = [
  { value: 'low', label: '🟢 Low' },
  { value: 'medium', label: '🔵 Medium' },
  { value: 'high', label: '🟠 High' },
  { value: 'urgent', label: '🔴 Urgent' },
]

// Mock assignees — replace bằng API users sau
const MOCK_ASSIGNEES = [
  { value: 'nam', label: 'Nam' },
  { value: 'lan', label: 'Lan' },
  { value: 'minh', label: 'Minh' },
]

const DEFAULT_FILTERS: TaskFilterValues = {
  search: '',
  status: undefined,
  priority: undefined,
  assignee: undefined,
}

// ─── Component ────────────────────────────────────────────────────────────────
export default function TaskFilter({ onChange }: TaskFilterProps) {
  const [filters, setFilters] = useState<TaskFilterValues>(DEFAULT_FILTERS)
  const { isAdmin, isSuperAdmin, isManager } = usePermission()

  // Admin+ thấy filter assignee, manager/user không cần
  const canFilterAssignee = isAdmin() || isSuperAdmin() || isManager()

  const hasActiveFilter =
    !!filters.search ||
    !!filters.status ||
    !!filters.priority ||
    !!filters.assignee

  const update = useCallback(
    (patch: Partial<TaskFilterValues>) => {
      const next = { ...filters, ...patch }
      setFilters(next)
      onChange?.(next)
    },
    [filters, onChange],
  )

  const reset = () => {
    setFilters(DEFAULT_FILTERS)
    onChange?.(DEFAULT_FILTERS)
  }

  return (
    <div
      className="flex items-center gap-2 flex-wrap p-3 rounded-xl"
      style={{
        background: 'white',
        border: '1px solid #f0f0f0',
      }}>
      {/* Icon */}
      <ListFilter size={15} className="text-gray-400 shrink-0" />

      {/* Search */}
      <Input
        allowClear
        prefix={<Search size={13} className="text-gray-400" />}
        placeholder="Search tasks..."
        value={filters.search}
        onChange={e => update({ search: e.target.value })}
        style={{ width: 200 }}
        size="small"
      />

      {/* Status */}
      <Select
        allowClear
        placeholder="Status"
        value={filters.status}
        onChange={v => update({ status: v })}
        options={STATUS_OPTIONS}
        style={{ width: 140 }}
        size="small"
      />

      {/* Priority */}
      <Select
        allowClear
        placeholder="Priority"
        value={filters.priority}
        onChange={v => update({ priority: v })}
        options={PRIORITY_OPTIONS}
        style={{ width: 130 }}
        size="small"
      />

      {/* Assignee — admin / manager only */}
      {canFilterAssignee && (
        <Select
          allowClear
          placeholder="Assignee"
          value={filters.assignee}
          onChange={v => update({ assignee: v })}
          options={MOCK_ASSIGNEES}
          style={{ width: 130 }}
          size="small"
        />
      )}

      {/* Reset */}
      {hasActiveFilter && (
        <Button
          size="small"
          type="text"
          icon={<RotateCcw size={12} />}
          onClick={reset}
          className="text-gray-400 hover:text-gray-600">
          Reset
        </Button>
      )}

      {/* Active filter count badge */}
      {hasActiveFilter && (
        <span
          className="text-[11px] font-semibold px-2 py-0.5 rounded-full ml-auto"
          style={{ background: '#eff6ff', color: '#3b82f6' }}>
          {
            [
              filters.search,
              filters.status,
              filters.priority,
              filters.assignee,
            ].filter(Boolean).length
          }{' '}
          active
        </span>
      )}
    </div>
  )
}
