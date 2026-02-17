import { ModeToggle } from './ModeToggle'

function App() {
  return (
    <div className="flex h-screen">
      <div className="w-64">SideBar</div>
      <div className="flex-1">
        <ModeToggle />
      </div>
    </div>
  )
}

export default App
