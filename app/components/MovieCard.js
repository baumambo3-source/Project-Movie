'use client';

import Link from 'next/link';

export default function MovieCard({ movie, onDelete }) {
  const handleDelete = async () => {
    if (window.confirm('Apakah Anda yakin ingin menghapus film ini?')) {
      onDelete(movie.id_film);
    }
  };

  return (
    <div className="col-md-4 col-lg-3 mb-4">
      <div className="card h-100 shadow-sm hover-effect">
        <div className="card-img-top position-relative" style={{ height: '300px', overflow: 'hidden' }}>
          <img
            src={movie.cover || '/placeholder.jpg'}
            alt={movie.judul}
            className="w-100 h-100"
            style={{ objectFit: 'cover' }}
          />
        </div>
        <div className="card-body">
          <h5 className="card-title">{movie.judul}</h5>
          <p className="card-text small text-muted">
            <strong>{movie.tahun_rilis}</strong> | Rating: <span className="badge bg-warning text-dark">{movie.rating}</span>
          </p>
          <p className="card-text small">
            <strong>Sutradara:</strong> {movie.sutradara}
          </p>
          <p className="card-text small">
            <strong>Bahasa:</strong> {movie.bahasa}
          </p>
          <div className="d-flex gap-2 mt-3">
            <Link href={`/detail/${movie.id_film}`} className="btn btn-sm btn-info text-white flex-grow-1">
              Detail
            </Link>
            <Link href={`/edit/${movie.id_film}`} className="btn btn-sm btn-warning flex-grow-1">
              Edit
            </Link>
            <button onClick={handleDelete} className="btn btn-sm btn-danger flex-grow-1">
              Delete
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
