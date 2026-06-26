import { Route, Routes } from 'react-router-dom'
import Navbar from './components/Navbar/Navbar.jsx'
import Footer from './components/Footer/Footer.jsx'
import Home from './pages/Home/Home.jsx'
import Movies from './pages/Movies/Movies.jsx'
import MovieDetails from './pages/MovieDetails/MovieDetails.jsx'
import Sessions from './pages/Sessions/Sessions.jsx'
import SnackBar from './pages/SnackBar/SnackBar.jsx'
import Payment from './pages/Payment/Payment.jsx'
import Ticket from './pages/Ticket/Ticket.jsx'
import About from './pages/About/About.jsx'
import NotFound from './pages/NotFound/NotFound.jsx'

export default function App() {
  return (
    <div className="app-shell">
      <Navbar />
      <main>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/filmes" element={<Movies />} />
          <Route path="/filmes/:id" element={<MovieDetails />} />
          <Route path="/sessoes/:id" element={<Sessions />} />
          <Route path="/snack" element={<SnackBar />} />
          <Route path="/pagamento" element={<Payment />} />
          <Route path="/ingresso" element={<Ticket />} />
          <Route path="/sobre" element={<About />} />
          <Route path="*" element={<NotFound />} />
        </Routes>
      </main>
      <Footer />
    </div>
  )
}
