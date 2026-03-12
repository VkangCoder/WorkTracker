export const PERMISSIONS = {
  // User
  CREATE_USER: 'CREATE_USER',
  DELETE_USER: 'DELETE_USER',

  // Task
  CREATE_TASK: 'CREATE_TASK',
  DELETE_TASK: 'DELETE_TASK',
  ASSIGN_TASK: 'ASSIGN_TASK',
  UPDATE_TASK: 'UPDATE_TASK',

  // Report
  HANDLE_REPORT: 'HANDLE_REPORT',
  CREATE_REPORT: 'CREATE_REPORT',
} as const

export type Permission = keyof typeof PERMISSIONS

// Map role → permissions (mirror với DB)
export const ROLE_PERMISSIONS: Record<string, Permission[]> = {
  super_admin: Object.keys(PERMISSIONS) as Permission[],
  admin: [
    'CREATE_USER',
    'DELETE_USER',
    'CREATE_TASK',
    'DELETE_TASK',
    'ASSIGN_TASK',
    'UPDATE_TASK',
    'CREATE_REPORT',
  ],
  manager: ['CREATE_TASK', 'ASSIGN_TASK', 'UPDATE_TASK', 'CREATE_REPORT'],
  user: ['UPDATE_TASK', 'CREATE_REPORT'],
}
