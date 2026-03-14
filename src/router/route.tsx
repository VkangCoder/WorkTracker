import ProtectedRoute from '@/components/auth/ProtectedRoute'
import MainLayout from '@/layout'
import DashboardPage from '@/pages/dashboard'
import ErrorPage from '@/pages/error/ErrorPage'
import LoginPage from '@/pages/login'
import ProjectsPage from '@/pages/project'
import ReportsPage from '@/pages/report'
import TasksPage from '@/pages/task'
import UsersPage from '@/pages/user'
import { createBrowserRouter, Navigate } from 'react-router-dom'

export const router = createBrowserRouter([
  // Public
  { path: '/login', element: <LoginPage /> },
  { path: '/403', element: <ErrorPage /> },

  // Protected
  {
    element: <ProtectedRoute />,
    children: [
      {
        element: <MainLayout />,
        children: [
          { index: true, element: <Navigate to="/dashboard" replace /> },
          { path: '/dashboard', element: <DashboardPage /> },
          { path: '/projects', element: <ProjectsPage /> },
          {
            path: '/tasks',
            children: [
              { index: true, element: <Navigate to="/tasks/board" replace /> },
              { path: 'board', element: <TasksPage view="board" /> },
              { path: 'list', element: <TasksPage view="list" /> },
              { path: 'my', element: <TasksPage view="my" /> }, // manager, user
              { path: 'assign', element: <TasksPage view="assign" /> }, // manager
            ],
          },
          { path: '/reports', element: <ReportsPage /> },
          {
            element: <ProtectedRoute roles={['super_admin', 'admin']} />,
            children: [{ path: '/users', element: <UsersPage /> }],
          },

          {
            element: <ProtectedRoute roles={['super_admin']} />,
            children: [{ path: '/reports', element: <ReportsPage /> }],
          },
        ],
      },
    ],
  },

  { path: '*', element: <Navigate to="/dashboard" replace /> },
])
