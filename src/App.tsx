import { Sidebar } from './components/layout/Sidebar'
import { MainScene } from './components/layout/MainScene'

function App() {


  return (
    <div className="grid grid-cols-[10%_90%]">
      <Sidebar />
      <MainScene />
    </div>
  )
}

export default App