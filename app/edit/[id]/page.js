'use client';

import { useState, useEffect } from 'react';
import { useParams, useRouter } from 'next/navigation';
import Link from 'next/link';
import Navbar from '@/app/components/Navbar';
import { apiService } from '@/app/lib/apiService';

export default function EditPage() {
  const params = useParams();
  const router = useRouter();
  const id = params.id;
  
  const [formData, setFormData] = useState({
    judul: '',
    tahun_rilis: '',
    sutradara: '',
    sinopsis: '',
    rating: '',
    bahasa: '',
    cover: '',
  });
  const [loading, setLoading] = useState(true);
  const [submitting, setSubmitting] = useState(false);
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
      setFormData(data);
      setError(null);
    } catch (err) {
      setError(err.message || 'Gagal memuat data film');
      console.error('Error fetching movie:', err);
    } finally {
      setLoading(false);
    }
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value,
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError(null);

    // Validation
    if (!formData.judul.trim()) {
      setError('Judul film harus diisi');
      return;
    }
    if (!formData.sutradara.trim()) {
      setError('Sutradara harus diisi');
      return;
    }
    if (!formData.sinopsis.trim()) {
      setError('Sinopsis harus diisi');
      return;
    }

    try {
      setSubmitting(true);
      await apiService.updateMovie(id, formData);
      alert('Film berhasil diperbarui!');
      router.push(`/detail/${id}`);
    } catch (err) {
      setError(err.message || 'Gagal memperbarui film');
      console.error('Error updating movie:', err);
    } finally {
      setSubmitting(false);
    }
  };

  if (loading) {
    return (
      <>
        <Navbar />
        <div className="container py-5 text-center">
          <div className="spinner-border" role="status">
            <span className="visually-hidden">Loading...</span>
          </div>
          <p className="mt-3">Memuat data film...</p>
        </div>
      </>
    );
  }

  return (
    <>
      <Navbar />
      <div className="container py-5" style={{ minHeight: '100vh', backgroundColor: '#f8f9fa' }}>
        <Link href={`/detail/${id}`} className="btn btn-outline-secondary mb-4">
          ← Kembali ke Detail
        </Link>

        <div className="row justify-content-center">
          <div className="col-md-8">
            <div className="card shadow-lg">
              <div className="card-header bg-warning text-dark">
                <h3 className="mb-0">Edit Film: {formData.judul}</h3>
              </div>
              <div className="card-body">
                {error && (
                  <div className="alert alert-danger alert-dismissible fade show" role="alert">
                    {error}
                    <button
                      type="button"
                      className="btn-close"
                      onClick={() => setError(null)}
                    ></button>
                  </div>
                )}

                <form onSubmit={handleSubmit}>
                  <div className="mb-3">
                    <label htmlFor="judul" className="form-label fw-bold">
                      Judul Film *
                    </label>
                    <input
                      type="text"
                      className="form-control"
                      id="judul"
                      name="judul"
                      value={formData.judul}
                      onChange={handleChange}
                      placeholder="Masukkan judul film"
                      required
                    />
                  </div>

                  <div className="row">
                    <div className="col-md-6 mb-3">
                      <label htmlFor="tahun_rilis" className="form-label fw-bold">
                        Tahun Rilis
                      </label>
                      <input
                        type="number"
                        className="form-control"
                        id="tahun_rilis"
                        name="tahun_rilis"
                        value={formData.tahun_rilis}
                        onChange={handleChange}
                        min="1800"
                        max={new Date().getFullYear() + 10}
                      />
                    </div>
                    <div className="col-md-6 mb-3">
                      <label htmlFor="rating" className="form-label fw-bold">
                        Rating (1-10)
                      </label>
                      <input
                        type="number"
                        className="form-control"
                        id="rating"
                        name="rating"
                        value={formData.rating}
                        onChange={handleChange}
                        min="1"
                        max="10"
                        step="0.1"
                      />
                    </div>
                  </div>

                  <div className="row">
                    <div className="col-md-6 mb-3">
                      <label htmlFor="sutradara" className="form-label fw-bold">
                        Sutradara *
                      </label>
                      <input
                        type="text"
                        className="form-control"
                        id="sutradara"
                        name="sutradara"
                        value={formData.sutradara}
                        onChange={handleChange}
                        placeholder="Nama sutradara"
                        required
                      />
                    </div>
                    <div className="col-md-6 mb-3">
                      <label htmlFor="bahasa" className="form-label fw-bold">
                        Bahasa
                      </label>
                      <input
                        type="text"
                        className="form-control"
                        id="bahasa"
                        name="bahasa"
                        value={formData.bahasa}
                        onChange={handleChange}
                        placeholder="Bahasa film"
                      />
                    </div>
                  </div>

                  <div className="mb-3">
                    <label htmlFor="cover" className="form-label fw-bold">
                      URL Poster/Cover Film
                    </label>
                    <input
                      type="url"
                      className="form-control"
                      id="cover"
                      name="cover"
                      value={formData.cover}
                      onChange={handleChange}
                      placeholder="https://example.com/poster.jpg"
                    />
                    {formData.cover && (
                      <div className="mt-2">
                        <img
                          src={formData.cover}
                          alt="Preview"
                          style={{ maxHeight: '200px', objectFit: 'cover' }}
                          onError={(e) => {
                            e.target.src = '/placeholder.jpg';
                          }}
                        />
                      </div>
                    )}
                  </div>

                  <div className="mb-3">
                    <label htmlFor="sinopsis" className="form-label fw-bold">
                      Sinopsis *
                    </label>
                    <textarea
                      className="form-control"
                      id="sinopsis"
                      name="sinopsis"
                      value={formData.sinopsis}
                      onChange={handleChange}
                      rows="5"
                      placeholder="Tuliskan sinopsis film"
                      required
                    ></textarea>
                  </div>

                  <div className="d-flex gap-2 mt-4">
                    <button
                      type="submit"
                      className="btn btn-success btn-lg"
                      disabled={submitting}
                    >
                      {submitting ? 'Menyimpan...' : 'Simpan Perubahan'}
                    </button>
                    <Link href={`/detail/${id}`} className="btn btn-secondary btn-lg">
                      Batal
                    </Link>
                  </div>
                </form>
              </div>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}
