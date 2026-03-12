import { createRoot } from 'react-dom/client'
import './index.css'
import Navbar from './Navbar'
import CliconApp from './Hero'
import Routerlar from './Routes'
import Mahsulot from './Product'
import { BrowserRouter } from 'react-router-dom'


createRoot(document.getElementById('root')).render(
 <div className='container mx-auto'>
<BrowserRouter>
 <Routerlar/>
</BrowserRouter>
 </div>
  
)
