
import { RouterProvider } from 'react-router-dom'
import './App.css'
import Routing from './routes/Routing'
import { Provider } from 'react-redux'
import {store} from "./store/store"
  import { ToastContainer } from 'react-toastify';
function App() {


  return (
     
    <>
    <Provider store={store}>
      <ToastContainer/>
      <RouterProvider router={Routing}/>
    </Provider>
    </>
  )
}

export default App
