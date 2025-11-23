import { BrowserRouter as Router, Routes, Route, Link } from 'react-router-dom'
import Productos from './Productos'
import Ofertas from './Ofertas'
import Perfil from './Perfil'
import Contacto from './Contacto'
import Carrito from './Carrito'


function App() {
return (
<Router>
<nav className="navbar navbar-expand-lg navbar-dark bg-primary">
<div className="container-fluid">
<a className="navbar-brand" href="#">Supermercado</a>
<button className="navbar-toggler" type="button" data-bs-toggle="collapse" data-bs-target="#navbarNav">
<span className="navbar-toggler-icon"></span>
</button>
<div className="collapse navbar-collapse" id="navbarNav">
<ul className="navbar-nav">
<li className="nav-item"><Link className="nav-link" to="/productos">Productos</Link></li>
<li className="nav-item"><Link className="nav-link" to="/ofertas">Ofertas</Link></li>
<li className="nav-item"><Link className="nav-link" to="/perfil">Mi Perfil</Link></li>
<li className="nav-item"><Link className="nav-link" to="/contacto">Contáctanos</Link></li>
<li className="nav-item"><Link className="nav-link" to="/carrito">Carrito</Link></li>
</ul>
</div>
</div>
</nav>


<div className="container mt-4">
<Routes>
<Route path="/productos" element={<Productos />} />
<Route path="/ofertas" element={<Ofertas />} />
<Route path="/perfil" element={<Perfil />} />
<Route path="/contacto" element={<Contacto />} />
<Route path="/carrito" element={<Carrito />} />
</Routes>
</div>
</Router>
)
}


export default App
