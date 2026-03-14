import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { Form, Input, Button, message, Checkbox } from 'antd'
import { Eye, EyeOff, Kanban, Loader2, ShieldCheck } from 'lucide-react'
import { useAuthStore } from '@/store/auth.store'

// ─── Mock data ────────────────────────────────────────────────────────────────
const MOCK_USERS = [
  {
    id: 1,
    username: 'superadmin',
    password: '123456',
    email: 'superadmin@work.dev',
    role: 'super_admin',
    displayName: 'Super Admin',
  },
  {
    id: 2,
    username: 'admin',
    password: '123456',
    email: 'admin@work.dev',
    role: 'admin',
    displayName: 'Admin User',
  },
  {
    id: 3,
    username: 'manager',
    password: '123456',
    email: 'manager@work.dev',
    role: 'manager',
    displayName: 'Manager',
  },
  {
    id: 4,
    username: 'user',
    password: '123456',
    email: 'user@work.dev',
    role: 'user',
    displayName: 'Regular User',
  },
]

const ROLE_META: Record<
  string,
  { label: string; color: string; redirect: string }
> = {
  super_admin: {
    label: 'Super Admin',
    color: '#ef4444',
    redirect: '/dashboard',
  },
  admin: { label: 'Admin', color: '#f97316', redirect: '/dashboard' },
  manager: { label: 'Manager', color: '#8b5cf6', redirect: '/dashboard' },
  user: { label: 'User', color: '#3b82f6', redirect: '/dashboard' },
}

// ─── Types ────────────────────────────────────────────────────────────────────
interface LoginFormValues {
  username: string
  password: string
  remember: boolean
}

// ─── Component ────────────────────────────────────────────────────────────────
export default function ProjectsPageLoginPage() {
  const [form] = Form.useForm<LoginFormValues>()
  const [loading, setLoading] = useState(false)
  const [showPassword, setShowPassword] = useState(false)
  const { setAuth } = useAuthStore()
  const navigate = useNavigate()
  const [messageApi, contextHolder] = message.useMessage()

  // Quick fill form when clicking quick-login
  const handleQuickFill = (username: string) => {
    form.setFieldsValue({ username, password: '123456' })
  }

  const handleSubmit = async (values: LoginFormValues) => {
    setLoading(true)

    // Simulate network delay
    await new Promise(r => setTimeout(r, 2000))

    const found = MOCK_USERS.find(
      u => u.username === values.username && u.password === values.password,
    )

    if (!found) {
      setLoading(false)
      messageApi.error('Invalid username or password')
      form.setFields([
        { name: 'username', errors: [''] },
        { name: 'password', errors: ['Invalid login credentials'] },
      ])
      return
    }

    // Mock JWT token
    const mockToken = btoa(
      JSON.stringify({
        sub: found.id,
        role: found.role,
        exp: Date.now() + 86400000,
      }),
    )

    setAuth(
      { id: found.id, username: found.username, role: found.role },
      mockToken,
    )

    messageApi.success(`Welcome, ${found.displayName}!`)
    await new Promise(r => setTimeout(r, 500))
    navigate(ROLE_META[found.role].redirect, { replace: true })
    setLoading(false)
  }

  return (
    <>
      {contextHolder}

      <div className="relative min-h-screen flex overflow-hidden bg-[#0a0a0f]">
        {/* Background grid */}
        <div
          className="absolute inset-0 opacity-[0.04]"
          style={{
            backgroundImage: `
              linear-gradient(rgba(255,255,255,0.6) 1px, transparent 1px),
              linear-gradient(90deg, rgba(255,255,255,0.6) 1px, transparent 1px)
            `,
            backgroundSize: '40px 40px',
          }}
        />

        {/* Glow blobs */}
        <div
          className="absolute top-[-20%] left-[-10%] w-150 h-150 rounded-full opacity-20 pointer-events-none"
          style={{
            background: 'radial-gradient(circle, #f97316 0%, transparent 70%)',
          }}
        />
        <div
          className="absolute bottom-[-20%] right-[-10%] w-125 h-125 rounded-full opacity-10 pointer-events-none"
          style={{
            background: 'radial-gradient(circle, #3b82f6 0%, transparent 70%)',
          }}
        />

        {/* Left panel */}
        <div className="hidden lg:flex lg:w-[52%] relative flex-col justify-between p-14">
          {/* Logo */}
          <div className="flex items-center gap-3">
            <div className="w-9 h-9 border border-white/20 flex items-center justify-center">
              <Kanban size={18} color="#f97316" />
            </div>
            <span
              className="text-white font-bold tracking-tight text-lg"
              style={{ fontFamily: "'DM Mono', monospace" }}>
              WorkTracker
            </span>
          </div>

          {/* Center content */}
          <div>
            <div className="text-[11px] font-semibold tracking-[3px] text-orange-500 uppercase mb-6">
              Project Management System
            </div>
            <h1
              className="text-white leading-[1.1] mb-8"
              style={{
                fontFamily: "'DM Mono', monospace",
                fontSize: 'clamp(36px, 4vw, 52px)',
                fontWeight: 700,
              }}>
              Manage projects
              <br />
              <span className="text-white/30">based on</span>
              <br />
              user roles.
            </h1>
            <p className="text-white/40 text-sm leading-relaxed max-w-sm">
              RBAC-driven workflow. Clear role hierarchy from Super Admin to
              User. Track tasks, projects and teams in one place.
            </p>
          </div>

          {/* Role badges */}
          <div>
            <p className="text-white/25 text-xs mb-3 tracking-widest uppercase">
              Roles
            </p>
            <div className="flex gap-2 flex-wrap">
              {Object.entries(ROLE_META).map(([role, meta]) => (
                <span
                  key={role}
                  className="text-[11px] font-mono px-3 py-1 border"
                  style={{
                    color: meta.color,
                    borderColor: meta.color + '40',
                    background: meta.color + '10',
                  }}>
                  {meta.label}
                </span>
              ))}
            </div>
          </div>
        </div>

        {/* Right panel */}
        <div className="flex-1 flex items-center justify-center p-6 lg:p-12">
          <div className="w-full max-w-105">
            <div
              className="relative rounded-2xl overflow-hidden p-8"
              style={{
                background: 'rgba(255,255,255,0.03)',
                border: '1px solid rgba(255,255,255,0.08)',
                backdropFilter: 'blur(20px)',
              }}>
              <div
                className="absolute top-0 left-0 right-0 h-0.5"
                style={{
                  background: 'linear-gradient(90deg, #f97316, #ef4444)',
                }}
              />

              {/* Header */}
              <div className="mb-8">
                <div className="flex items-center gap-2 mb-1">
                  <ShieldCheck size={14} color="#f97316" />
                  <span className="text-[11px] text-orange-500 font-mono tracking-widest uppercase">
                    Authentication
                  </span>
                </div>
                <h2
                  className="text-white text-2xl font-bold"
                  style={{ fontFamily: "'DM Mono', monospace" }}>
                  Sign In
                </h2>
                <p className="text-white/40 text-sm mt-1">
                  Enter your account credentials
                </p>
              </div>

              <Form
                form={form}
                layout="vertical"
                onFinish={handleSubmit}
                requiredMark={false}
                initialValues={{ remember: true }}>
                <Form.Item
                  name="username"
                  label={
                    <span className="text-white/60 text-xs font-mono tracking-wider uppercase">
                      Username
                    </span>
                  }
                  rules={[
                    { required: true, message: 'Please enter your username' },
                  ]}>
                  <Input
                    size="large"
                    placeholder="username"
                    autoComplete="username"
                    className="font-mono"
                    style={{
                      background: 'rgba(255,255,255,0.05)',
                      border: '1px solid rgba(255,255,255,0.1)',
                      borderRadius: 8,
                      color: 'white',
                    }}
                  />
                </Form.Item>

                <Form.Item
                  name="password"
                  label={
                    <span className="text-white/60 text-xs font-mono tracking-wider uppercase">
                      Password
                    </span>
                  }
                  rules={[
                    { required: true, message: 'Please enter your password' },
                  ]}>
                  <Input
                    size="large"
                    type={showPassword ? 'text' : 'password'}
                    placeholder="••••••••"
                    autoComplete="current-password"
                    className="font-mono"
                    suffix={
                      <button
                        type="button"
                        onClick={() => setShowPassword(v => !v)}
                        className="flex items-center opacity-40 hover:opacity-80 transition-opacity">
                        {showPassword ? (
                          <EyeOff size={14} color="white" />
                        ) : (
                          <Eye size={14} color="white" />
                        )}
                      </button>
                    }
                    style={{
                      background: 'rgba(255,255,255,0.05)',
                      border: '1px solid rgba(255,255,255,0.1)',
                      borderRadius: 8,
                      color: 'white',
                    }}
                  />
                </Form.Item>

                <div className="flex justify-between items-center mb-6">
                  <Form.Item name="remember" valuePropName="checked" noStyle>
                    <Checkbox>
                      <span className="text-white/40 text-xs">Remember me</span>
                    </Checkbox>
                  </Form.Item>
                  <button
                    type="button"
                    className="text-xs text-orange-500/70 hover:text-orange-400 transition-colors">
                    Forgot password?
                  </button>
                </div>

                <Form.Item noStyle>
                  <Button
                    type="primary"
                    htmlType="submit"
                    size="large"
                    block
                    disabled={loading}
                    icon={
                      loading ? (
                        <Loader2 size={15} className="animate-spin" />
                      ) : null
                    }
                    style={{
                      background: loading
                        ? 'rgba(249,115,22,0.5)'
                        : 'linear-gradient(135deg, #f97316, #ef4444)',
                      border: 'none',
                      borderRadius: 8,
                      fontWeight: 600,
                      letterSpacing: '0.5px',
                      height: 46,
                    }}>
                    {loading ? 'Signing in...' : 'Sign In'}
                  </Button>
                </Form.Item>
              </Form>

              <div className="flex items-center gap-3 my-6">
                <div className="flex-1 h-px bg-white/10" />
                <span className="text-white/20 text-xs font-mono">
                  MOCK ACCOUNTS
                </span>
                <div className="flex-1 h-px bg-white/10" />
              </div>

              <div className="grid grid-cols-2 gap-2">
                {MOCK_USERS.map(u => (
                  <button
                    key={u.username}
                    type="button"
                    onClick={() => handleQuickFill(u.username)}
                    className="flex items-center gap-2 px-3 py-2 rounded-lg transition-all text-left hover:scale-[1.02] active:scale-[0.98]"
                    style={{
                      background: 'rgba(255,255,255,0.03)',
                      border: `1px solid ${ROLE_META[u.role].color}30`,
                    }}>
                    <span
                      className="w-2 h-2 rounded-full shrink-0"
                      style={{ background: ROLE_META[u.role].color }}
                    />
                    <div>
                      <div
                        className="text-[11px] font-semibold font-mono"
                        style={{ color: ROLE_META[u.role].color }}>
                        {ROLE_META[u.role].label}
                      </div>
                      <div className="text-[10px] text-white/30 font-mono">
                        {u.username}
                      </div>
                    </div>
                  </button>
                ))}
              </div>

              <p className="text-center text-white/20 text-[10px] font-mono mt-4">
                Password: <span className="text-white/40">123456</span> — click
                to autofill
              </p>
            </div>

            <p className="text-center text-white/15 text-xs mt-6 font-mono">
              WorkTracker v1.0 · RBAC System
            </p>
          </div>
        </div>
      </div>
    </>
  )
}
