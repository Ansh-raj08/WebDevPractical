import './App.css'
import FetchDataApi from '../components/FetchDataApi.jsx'
import LikeToggle from '../components/Liketoggle.jsx'

const App = () => {
  return (
    <main className="app">
      <LikeToggle />
      <FetchDataApi />
    </main>
  )
}

export default App