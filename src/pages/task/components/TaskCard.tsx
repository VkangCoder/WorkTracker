// src/pages/task/components/TaskCard.tsx
import { Avatar, Tooltip } from 'antd'
import { Calendar, Flag, MessageSquare, Paperclip } from 'lucide-react'
// import { usePermission } from '@/hooks/usePermission'

// ─── Types ────────────────────────────────────────────────────────────────────
export interface Task {
  id: number
  title: string
  description?: string
  status: 'todo' | 'in_progress' | 'review' | 'blocked' | 'done'
  priority: 'low' | 'medium' | 'high' | 'urgent'
  assignee: string
  due_date: string
  comment_count?: number
  attachment_count?: number
}

interface TaskCardProps {
  task: Task
  onClick?: (task: Task) => void
}

// ─── Constants ────────────────────────────────────────────────────────────────
const PRIORITY_META: Record<
  Task['priority'],
  { color: string; bg: string; label: string }
> = {
  low: { color: '#22c55e', bg: '#f0fdf4', label: 'Low' },
  medium: { color: '#f59e0b', bg: '#fffbeb', label: 'Medium' },
  high: { color: '#f97316', bg: '#fff7ed', label: 'High' },
  urgent: { color: '#ef4444', bg: '#fef2f2', label: 'Urgent' },
}

const AVATAR_COLORS = [
  '#f97316',
  '#3b82f6',
  '#8b5cf6',
  '#22c55e',
  '#ef4444',
  '#06b6d4',
]

function getAvatarColor(name: string) {
  const idx = name.charCodeAt(0) % AVATAR_COLORS.length
  return AVATAR_COLORS[idx]
}

function isDueSoon(dateStr: string) {
  const due = new Date(dateStr)
  const now = new Date()
  const diffDays = Math.ceil(
    (due.getTime() - now.getTime()) / (1000 * 60 * 60 * 24),
  )
  return diffDays <= 2 && diffDays >= 0
}

function isOverdue(dateStr: string) {
  return new Date(dateStr) < new Date()
}

// ─── Component ────────────────────────────────────────────────────────────────
export default function TaskCard({ task, onClick }: TaskCardProps) {
  //   const { can } = usePermission()
  const priority = PRIORITY_META[task.priority]
  const overdue = isOverdue(task.due_date) && task.status !== 'done'
  const dueSoon = isDueSoon(task.due_date) && !overdue && task.status !== 'done'

  return (
    <div
      onClick={() => onClick?.(task)}
      className="group rounded-lg p-3 cursor-pointer transition-all duration-150"
      style={{
        background: 'white',
        border: '1px solid #f0f0f0',
        boxShadow: '0 1px 2px rgba(0,0,0,0.04)',
      }}
      onMouseEnter={e => {
        ;(e.currentTarget as HTMLDivElement).style.boxShadow =
          '0 4px 12px rgba(0,0,0,0.08)'
        ;(e.currentTarget as HTMLDivElement).style.borderColor = '#d9d9d9'
      }}
      onMouseLeave={e => {
        ;(e.currentTarget as HTMLDivElement).style.boxShadow =
          '0 1px 2px rgba(0,0,0,0.04)'
        ;(e.currentTarget as HTMLDivElement).style.borderColor = '#f0f0f0'
      }}>
      {/* Priority indicator + Title */}
      <div className="flex items-start gap-2 mb-2">
        <Tooltip title={`Priority: ${priority.label}`}>
          <Flag
            size={12}
            color={priority.color}
            fill={priority.color}
            className="mt-0.5 shrink-0"
          />
        </Tooltip>
        <span className="text-[13px] font-medium text-gray-800 leading-snug line-clamp-2">
          {task.title}
        </span>
      </div>

      {/* Description */}
      {task.description && (
        <p className="text-[11px] text-gray-400 mb-2 line-clamp-2 leading-relaxed pl-5">
          {task.description}
        </p>
      )}

      {/* Priority tag */}
      <div className="pl-5 mb-3">
        <span
          className="text-[10px] font-semibold px-2 py-0.5 rounded"
          style={{ color: priority.color, background: priority.bg }}>
          {priority.label}
        </span>
      </div>

      {/* Footer */}
      <div className="flex items-center justify-between pl-5">
        {/* Due date */}
        <div
          className="flex items-center gap-1"
          style={{
            color: overdue ? '#ef4444' : dueSoon ? '#f59e0b' : '#94a3b8',
          }}>
          <Calendar size={11} />
          <span className="text-[11px] font-mono">
            {new Date(task.due_date).toLocaleDateString('en-GB', {
              day: '2-digit',
              month: 'short',
            })}
            {overdue && ' · Overdue'}
            {dueSoon && ' · Soon'}
          </span>
        </div>

        {/* Right side: attachments, comments, avatar */}
        <div className="flex items-center gap-2">
          {!!task.attachment_count && (
            <div className="flex items-center gap-0.5 text-gray-400">
              <Paperclip size={11} />
              <span className="text-[10px]">{task.attachment_count}</span>
            </div>
          )}
          {!!task.comment_count && (
            <div className="flex items-center gap-0.5 text-gray-400">
              <MessageSquare size={11} />
              <span className="text-[10px]">{task.comment_count}</span>
            </div>
          )}
          <Tooltip title={task.assignee}>
            <Avatar
              size={22}
              style={{
                background: getAvatarColor(task.assignee),
                fontSize: 10,
                fontWeight: 600,
              }}>
              {task.assignee[0].toUpperCase()}
            </Avatar>
          </Tooltip>
        </div>
      </div>
    </div>
  )
}
