import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import '../styles.css'
import { Maker } from './Maker'
import './maker.css'

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <Maker />
  </StrictMode>,
)
