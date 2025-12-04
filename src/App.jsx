
// import './App.css'
// import HelloWorld from './assets/HelloWorld'
// import FooterComponent from './Component/FooterComponent'
// import HeaderComponent from './Component/HeaderComponent'
// import ListEmployeeComponent from './Component/ListEmployeeComponent'

// import { BrowserRouter } from 'react-router-dom'  
// function App() {
  

//   return (
//     <>
//     <BrowserRouter>
    
//     <HeaderComponent/>
//     <Routes>
//        // http://localhost:3000
//         <Route path = '/' element = {<ListEmployeeComponent/>}></Route>

//         // http://localhost:3000/employees
//         <Route path = '/employees' element = {<ListEmployeeComponent/>}></Route>
//           </Routes>
//       <FooterComponent/>
//       </BrowserRouter>
//     </>
//   )
// }

// export default App

import './App.css'
import FooterComponent from './Component/FooterComponent'
import HeaderComponent from './Component/HeaderComponent'
import ListEmployeeComponent from './Component/ListEmployeeComponent'
import EmployeeComponent from './Component/EmployeeComponent'

import { BrowserRouter, Routes, Route } from 'react-router-dom'

function App() {
  return (
    <>
      <BrowserRouter>
        <HeaderComponent />
        <Routes>
          {/* http://localhost:3000 */}
          <Route path="/" element={<ListEmployeeComponent />} />

          {/* http://localhost:3000/employees */}
          <Route path="/employees" element={<ListEmployeeComponent />} />
          {/* // http://localhost:3000/add-employee */}
          <Route path="/add-employee" element={<EmployeeComponent />} />
          {/* // http://localhost:3000/update-employee/:id */}
          <Route path="/update-employee/:id" element={<EmployeeComponent />} />
        </Routes>
        <FooterComponent />
      </BrowserRouter>
    </>
  )
}

export default App
