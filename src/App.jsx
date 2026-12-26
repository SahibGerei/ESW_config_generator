import { useState } from 'react'
import SwitchForm from './components/SwitchForm'
import Confirm from './components/Confirm'
import ConfigResult from './components/ConfigResult'

export default function App() {
  const [form, setForm] = useState(null)
  const [confirmed, setConfirmed] = useState(false)

  return (
    <main className="app-shell">
      <div className="app-panel">
        {!form && <SwitchForm onSubmit={setForm} />}
        {form && !confirmed && <Confirm data={form} onBack={() => setForm(null)} onConfirm={() => setConfirmed(true)} />}
        {form && confirmed && <ConfigResult data={form} onReset={() => { setForm(null); setConfirmed(false) }} />}
      </div>
    </main>
  )
}
