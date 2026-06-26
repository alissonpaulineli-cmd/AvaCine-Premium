import BannerCarousel from '../../components/BannerCarousel/BannerCarousel.jsx'
import MovieCard from '../../components/MovieCard/MovieCard.jsx'
import { featuredMovies, movies } from '../../data/movies.js'

export default function Home() {
  return <>
    <BannerCarousel movies={featuredMovies} />
    <section className="container">
      <div className="sectionTitle"><div><h2>Em destaque no AvaCine</h2><p>Filmes, estreias e pré-vendas em uma experiência premium.</p></div><span className="pill">🎟️ Sessões Normal • 3D • XD</span></div>
      <div className="grid">{movies.slice(0, 8).map((movie) => <MovieCard key={movie.id} movie={movie} />)}</div>
    </section>
  </>
}
