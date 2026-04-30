'use client';

import { useState, useEffect } from 'react';
import Navbar from './components/Navbar';
import MovieCard from './components/MovieCard';
import { apiService } from './lib/apiService';

export default function Home() {
  const [movies, setMovies] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [searchTerm, setSearchTerm] = useState('');

  useEffect(() => {
    fetchMovies();
  }, []);

  const fetchMovies = async () => {
    try {
      setLoading(true);
      const data = await apiService.getAllMovies();
      setMovies(Array.isArray(data) ? data : [data]);
      setError(null);
    } catch (err) {
      setError(err.message);
      console.error('Error fetching movies:', err);
    } finally {
      setLoading(false);
    }
  };

  const handleDelete = async (id) => {
    try {
      await apiService.deleteMovie(id);
      setMovies(movies.filter(movie => movie.id_film !== id));
      alert('Film berhasil dihapus!');
    } catch (err) {
      alert('Gagal menghapus film: ' + err.message);
    }
  };

  const filteredMovies = movies.filter(movie =>
    movie.judul.toLowerCase().includes(searchTerm.toLowerCase())
  );

  return (
    <>
      <Navbar />
      <div className="container-fluid py-5" style={{ minHeight: '100vh' }}>
        <div className="row mb-4">
          <div className="col-md-8">
            <h1 className="mb-0" style={{ color: '#333' }}>
              Daftar Film Terbaru
            </h1>
          </div>
          <div className="col-md-4">
            <input
              type="text"
              className="form-control"
              placeholder="Cari film..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
            />
          </div>
        </div>

        {loading && (
          <div className="text-center py-5">
            <div className="spinner-border" role="status">
              <span className="visually-hidden">Loading...</span>
            </div>
            <p className="mt-3">Memuat data film...</p>
          </div>
        )}

        {error && (
          <div className="alert alert-danger" role="alert">
            Gagal memuat data film: {error}
          </div>
        )}

        {!loading && movies.length === 0 && (
          <div className="alert alert-info" role="alert">
            Tidak ada film yang tersedia.
          </div>
        )}

        {!loading && filteredMovies.length > 0 && (
          <div className="row">
            {filteredMovies.map(movie => (
              <MovieCard
                key={movie.id_film}
                movie={movie}
                onDelete={handleDelete}
              />
            ))}
          </div>
        )}

        {!loading && searchTerm && filteredMovies.length === 0 && (
          <div className="alert alert-warning" role="alert">
            Tidak ada film yang sesuai dengan pencarian "{searchTerm}".
          </div>
        )}
      </div>
    </>
  );
}
