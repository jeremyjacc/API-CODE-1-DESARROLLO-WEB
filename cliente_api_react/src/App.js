import logo from './logo.svg';
import './App.css';
import Header from './components/layout/Header';
import Cliente from './components/Clientes/Cliente';
import Navegacion from './components/layout/navegacion.js';
import { Route, BrowserRouter as Router, Routes } from 'react-router-dom';
import Clientes from './components/Clientes/Clientes.js';
import Pedidos from './components/Pedidos/Pedidos.js';
import Productos from './components/Productos/Productos.js';
import NuevoProducto from './components/Productos/NuevoProducto.js';
import NuevoCliente from './components/Clientes/NuevoCliente.js';
import EditarCliente from './components/Clientes/Editar_Cliente.js';
import EditarProducto from './components/Productos/Editar_Producto.js';
function App() {
  return (
    <Router>
      <div>
        <Header />
        <div className='grid contenedor contenido-principal'>
          <Navegacion></Navegacion>
          <main className='caja-contenido col-9'>
            <Routes>
              <Route exact path='/' element={<Clientes />} />
              <Route exact path='/pedidos' element={<Pedidos />} />
              <Route exact path='/Pedidos' element={<Pedidos />} />
              <Route exact path='/productos' element={<Productos />} />
              <Route exact path='/Productos' element={<Productos />} />
              <Route exact path='/productos/nuevo' element={<NuevoProducto />} />
              <Route exact path='/clientes/nuevo' element={<NuevoCliente />} />
              <Route exact path='/clientes/editar/:id' element={<EditarCliente />} />
              <Route exact path='/productos/editar/:id' element={<EditarProducto />} />
            </Routes>
          </main>


        </div>

      </div>
    </Router >
  );
}
export default App;