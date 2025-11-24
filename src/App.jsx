/**
 * Redux is use for send data from one component to another component in complex or big project
 * Redux main components:
 * 1:Action
 * 2:Reducer
 * 3:Store
 * 4:Dispatcher, Selected
 * 
 * dialgram:-> View/UI--dispatch-->Action->Reducer->Store--subscribe-->View/UI
 *Slice: slice is combination of Action and Reducer


 App Set Up:
 Store: Store data in Store
 Provider: Provide data from Store to react
 Slice: Slice is data or action and recuder for update data in store
 */
import { useDispatch } from 'react-redux'
import './App.css'
import Header from "./Header"
import Product from './Product'
import { clearItem } from "./redux/slice";
import Products from './Products';
import { BrowserRouter, Route, Routes } from 'react-router';
import CartList from './CartList';


function App() {
  const dispatch = useDispatch()

  return (
    <>
      <BrowserRouter>
        <Header />
        <h1>React Redux toolkit tutorial</h1>
        <button onClick={() => { dispatch(clearItem()) }} className='btn'>Clear Cart</button>
        {/* <Product /> */}
        <Routes>
          <Route path='/' element={<Products />} />
          <Route path='/cartItem' element={<CartList />}/>
        </Routes>

      </BrowserRouter>
    </>
  )
}

export default App
