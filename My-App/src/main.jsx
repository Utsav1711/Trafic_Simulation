import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'


import Hero from './Hero'
import Footer from './Footer'
import Button from './Button'
createRoot(document.getElementById('root')).render(
  <StrictMode>


<Hero />
<Button />


<Footer />


  

  </StrictMode>,
)
