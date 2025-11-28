import { useState } from 'react'

function App() {
  const [step, setStep] = useState(1)
  const [name, setName] = useState('')
  const [email, setEmail] = useState('')

  if (step === 1) {
    return (
      <div className="container">
        <h2>Student Registration</h2>
        <div className="field">
          <label htmlFor="name">Name</label>
          <input
            id="name"
            type="text"
            value={name}
            onChange={(e) => setName(e.target.value)}
          />
        </div>
        <div className="field">
          <label htmlFor="email">Email</label>
          <input
            id="email"
            type="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
          />
        </div>
        <div className="actions">
          <button onClick={() => setStep(2)}>Next</button>
        </div>
      </div>
    )
  }

  return (
    <div className="container">
      <h2>Summary</h2>
      <p>Name: {name || '(empty)'}</p>
      <p>Email: {email || '(empty)'}</p>
      <div className="actions">
        <button onClick={() => setStep(1)}>Back</button>
      </div>
    </div>
  )
}

export default App
