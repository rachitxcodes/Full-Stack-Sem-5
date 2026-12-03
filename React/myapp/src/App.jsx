import { BrowserRouter, Routes, Route, Link } from 'react-router-dom'
import Home from './pages/Home'
import Posts from './pages/Posts'
import './App.css'

const imageConfig = {
  componentText: "ABCD",
  componentImage: "https://picsum.photos/id/237/200/300"
}

function App() {
  return (
    <BrowserRouter>
      <div className="App">

        <nav>
          <Link to="/">Home</Link>
          <Link to="/posts">Posts</Link>
        </nav>

        <Routes>
          <Route
            path="/"
            element={
              <Home
                componentText={imageConfig.componentText}
                componentImage={imageConfig.componentImage}
              />
            }
          />
          <Route path="/posts" element={<Posts />} />
        </Routes>

      </div>
    </BrowserRouter>
  )
}

export default App