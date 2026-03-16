function ArtisanCard({ artisan }) {
  return (
    <div className="artisan-card">

      <img src={artisan.image} alt={artisan.nom} />

      <div className="artisan-info">
        <h3>{artisan.nom}</h3>
        <p>{artisan.specialite}</p>
        <p>{artisan.ville}</p>

        <div className="rating">
          ⭐ {artisan.note}/5
        </div>

        <button className="contact-btn">
          Contacter
        </button>

      </div>

    </div>
  );
}

export default ArtisanCard;