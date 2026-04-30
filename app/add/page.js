'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import Link from 'next/link';
import Navbar from '@/app/components/Navbar';
import { apiService } from '@/app/lib/apiService';

export default function AddPage() {
  const router = useRouter();
  const [formData, setFormData] = useState({
    judul: '',
    tahun_rilis: new Date().getFullYear().toString(),
    sutradara: '',
    sinopsis: '',
    rating: '7.0',
    bahasa: 'Indonesia',
    cover: '',
  });
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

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
      setLoading(true);
      await apiService.createMovie(formData);
      alert('Film berhasil ditambahkan!');
      router.push('/');
    } catch (err) {
      setError(err.message || 'Gagal menambah film');
      console.error('Error creating movie:', err);
    } finally {
      setLoading(false);
    }
  };

  return (
    <>
      <Navbar />
      <div className="container py-5" style={{ minHeight: '100vh' }}>
        <Link href="/" className="btn btn-outline-secondary mb-4">
          ← Kembali ke List
        </Link>

        <div className="row justify-content-center">
          <div className="col-md-8">
            <div className="card shadow-lg">
              <div className="card-header bg-primary text-white">
                <h3 className="mb-0">Tambah Film Baru</h3>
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
                      disabled={loading}
                    >
                      {loading ? 'Menyimpan...' : 'Simpan Film'}
                    </button>
                    <Link href="/" className="btn btn-secondary btn-lg">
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
