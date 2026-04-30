'use client';

import { useState, useEffect } from 'react';
import { useParams } from 'next/navigation';
import Link from 'next/link';
import Navbar from '@/app/components/Navbar';
import { apiService } from '@/app/lib/apiService';

export default function DetailPage() {
  const params = useParams();
  const id = params.id;
  const [movie, setMovie] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    if (id) {
      fetchMovie();
    }
  }, [id]);

  const fetchMovie = async () => {
    try {
      setLoading(true);
      const data = await apiService.getMovieById(id);
      setMovie(data);
      setError(null);
    } catch (err) {
      setError(err.message);
      console.error('Error fetching movie:', err);
    } finally {
      setLoading(false);
    }
  };

  return (
    <>
      <Navbar />
      <div className="container py-5" style={{ minHeight: '100vh', backgroundColor: '#f8f9fa' }}>
        <Link href="/" className="btn btn-outline-secondary mb-4">
          ← Kembali ke List
        </Link>

        {loading && (
          <div className="text-center py-5">
            <div className="spinner-border" role="status">
              <span className="visually-hidden">Loading...</span>
            </div>
          </div>
        )}

        {error && (
          <div className="alert alert-danger" role="alert">
            Gagal memuat detail film: {error}
          </div>
        )}

        {!loading && movie && (
          <div className="row">
            <div className="col-md-4 mb-4">
              <div className="card shadow-lg">
                <img
                  src={movie.cover || '/placeholder.jpg'}
                  alt={movie.judul}
                  className="card-img-top"
                  style={{ height: '450px', objectFit: 'cover' }}
                />
              </div>
            </div>

            <div className="col-md-8">
              <div className="card shadow-lg">
                <div className="card-body">
                  <h1 className="card-title mb-3">{movie.judul}</h1>

                  <div className="row mb-3">
                    <div className="col-md-6">
                      <p className="mb-2">
                        <strong>Tahun Rilis:</strong> {movie.tahun_rilis}
                      </p>
                      <p className="mb-2">
                        <strong>Sutradara:</strong> {movie.sutradara}
                      </p>
                      <p className="mb-2">
                        <strong>Bahasa:</strong> {movie.bahasa}
                      </p>
                    </div>
                    <div className="col-md-6">
                      <p className="mb-2">
                        <strong>Rating:</strong>{' '}
                        <span className="badge bg-warning text-dark fs-5">{movie.rating}</span>
                      </p>
                    </div>
                  </div>

                  <hr />

                  <h5 className="mb-3">Sinopsis</h5>
                  <p className="lead" style={{ lineHeight: '1.8', fontSize: '1.1rem' }}>
                    {movie.sinopsis}
                  </p>

                  <hr />

                  <div className="d-flex gap-2 mt-4">
                    <Link href={`/edit/${movie.id_film}`} className="btn btn-warning btn-lg">
                      Edit Film
                    </Link>
                    <Link href="/" className="btn btn-secondary btn-lg">
                      Kembali ke List
                    </Link>
                  </div>
                </div>
              </div>
            </div>
          </div>
        )}

        {!loading && !movie && !error && (
          <div className="alert alert-info" role="alert">
            Film tidak ditemukan.
          </div>
        )}
      </div>
    </>
  );
}
