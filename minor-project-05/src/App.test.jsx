import { render, screen } from '@testing-library/react'
import { describe, it, expect } from 'vitest'
import App from './App'

describe('App Component', () => {
  it('renders the project heading', () => {
    render(<App />)

    expect(
      screen.getByText('CI/CD Pipeline Project')
    ).toBeInTheDocument()
  })

  it('renders the project description', () => {
    render(<App />)

    expect(
      screen.getByText('React application is running successfully.')
    ).toBeInTheDocument()
  })
})