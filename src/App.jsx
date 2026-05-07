import { useState } from 'react'

export default function App() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    age: '',
    department: '',
    salary: '',
  })
  const [submitted, setSubmitted] = useState(false)

  const shellStyle = {
    minHeight: '100vh',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    padding: '24px',
    background: '#eef6f4',
  }

  const cardStyle = {
    width: '100%',
    maxWidth: '420px',
    padding: '40px 34px',
    background: '#ffffff',
    borderRadius: '28px',
    boxShadow: '0 20px 60px rgba(19, 62, 57, 0.08)',
  }

  const titleStyle = {
    margin: 0,
    marginBottom: '32px',
    fontSize: '2.4rem',
    lineHeight: 1.1,
    fontWeight: 700,
    textAlign: 'center',
    color: '#0f7f72',
  }

  const formStyle = {
    display: 'grid',
    gap: '18px',
  }

  const inputStyle = {
    width: '100%',
    padding: '16px 18px',
    border: '1px solid #d6e1e5',
    borderRadius: '18px',
    fontSize: '1rem',
    color: '#1d2933',
    background: '#fbfdfd',
    outline: 'none',
  }

  const buttonStyle = {
    width: '100%',
    padding: '16px 18px',
    border: 'none',
    borderRadius: '18px',
    backgroundColor: '#18b39d',
    color: '#ffffff',
    fontSize: '1.1rem',
    fontWeight: 600,
    cursor: 'pointer',
  }

  const overlayStyle = {
    position: 'fixed',
    inset: 0,
    background: 'rgba(0, 0, 0, 0.35)',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    padding: '24px',
    zIndex: 100,
  }

  const resultStyle = {
    width: '100%',
    maxWidth: '520px',
    background: '#ffffff',
    borderRadius: '22px',
    padding: '36px 36px 28px',
    boxShadow: '0 24px 80px rgba(0, 0, 0, 0.16)',
    textAlign: 'center',
  }

  const resultTitleStyle = {
    margin: 0,
    marginBottom: '20px',
    fontSize: '2rem',
    color: '#2f3b49',
  }

  const resultTextStyle = {
    color: '#4f5c6c',
    fontSize: '1rem',
    lineHeight: 1.7,
    textAlign: 'left',
    margin: '0 auto',
    maxWidth: '360px',
  }

  const closeButtonStyle = {
    marginTop: '28px',
    padding: '12px 24px',
    border: 'none',
    borderRadius: '14px',
    background: '#74c5f2',
    color: '#ffffff',
    fontSize: '1rem',
    cursor: 'pointer',
  }

  const iconCircleStyle = {
    width: '84px',
    height: '84px',
    borderRadius: '50%',
    border: '4px solid #d8f1e0',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    margin: '0 auto 24px',
  }

  const iconCheckStyle = {
    color: '#4bbf73',
    fontSize: '2.4rem',
    lineHeight: 1,
  }

  const handleChange = (event) => {
    const { name, value } = event.target
    setFormData((current) => ({ ...current, [name]: value }))
  }

  const handleSubmit = (event) => {
    event.preventDefault()
    setSubmitted(true)
  }

  const closeModal = () => {
    setSubmitted(false)
  }

  return (
    <div style={shellStyle}>
      <div style={cardStyle}>
        <h1 style={titleStyle}>Employee Form</h1>

        <form style={formStyle} onSubmit={handleSubmit}>
          <input
            name="name"
            value={formData.name}
            onChange={handleChange}
            type="text"
            placeholder="Enter Name"
            style={inputStyle}
          />
          <input
            name="email"
            value={formData.email}
            onChange={handleChange}
            type="email"
            placeholder="Enter Email"
            style={inputStyle}
          />
          <input
            name="phone"
            value={formData.phone}
            onChange={handleChange}
            type="text"
            placeholder="Enter Phone"
            style={inputStyle}
          />
          <input
            name="age"
            value={formData.age}
            onChange={handleChange}
            type="number"
            placeholder="Enter Age"
            style={inputStyle}
          />
          <input
            name="department"
            value={formData.department}
            onChange={handleChange}
            type="text"
            placeholder="Enter Department"
            style={inputStyle}
          />
          <input
            name="salary"
            value={formData.salary}
            onChange={handleChange}
            type="number"
            placeholder="Enter Salary"
            style={inputStyle}
          />
          <button type="submit" style={buttonStyle}>Submit</button>
        </form>
      </div>

      {submitted && (
        <div style={overlayStyle}>
          <div style={resultStyle}>
            <div style={iconCircleStyle}>
              <span style={iconCheckStyle}>✓</span>
            </div>
            <h2 style={resultTitleStyle}>Form Submitted!</h2>
            <div style={resultTextStyle}>
              <p>Name: {formData.name || '-'}</p>
              <p>Email: {formData.email || '-'}</p>
              <p>Phone: {formData.phone || '-'}</p>
              <p>Age: {formData.age || '-'}</p>
              <p>Department: {formData.department || '-'}</p>
              <p>Salary: {formData.salary || '-'}</p>
            </div>
            <button type="button" style={closeButtonStyle} onClick={closeModal}>
              OK
            </button>
          </div>
        </div>
      )}
    </div>
  )
}