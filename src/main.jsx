import { createRoot } from 'react-dom/client'
import './index.css'
import Routerlar from './Routes'
import { BrowserRouter } from 'react-router-dom'
import { CardProvider } from './CardContext'  

createRoot(document.getElementById('root')).render(
 <div className='container mx-auto'>
  <BrowserRouter>
    <CardProvider>  
      <Routerlar/>
    </CardProvider>
  </BrowserRouter>
 </div>
)