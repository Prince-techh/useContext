import './App.css'
import UserContextProvider from './Context/USerContextProvider.jsx'
import Login from './Components/Login.jsx'
import Profile from './Components/Profile.jsx'

function App() {

  return (
    <>
     <UserContextProvider> 
     <h1>React and Prince Singh</h1>
     <Login />
     <Profile />
    </UserContextProvider>
    </>
  )
}

export default App
