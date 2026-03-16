import { useParams } from "react-router-dom";

function ArtisanPage() {

  const { id } = useParams();

  return (

    <div className="container artisan-page">

      <div className="row">

        <div className="col-md-6">

          <img
            src="https://via.placeholder.com/150"
            alt="artisan"
          />

          <h2 className="mt-3">
            Artisan {id}
          </h2>

          <p>⭐⭐⭐⭐⭐</p>

          <p>
            Spécialité : Chauffage
          </p>

          <p>
            Localisation : France
          </p>

          <h5>A propos</h5>

          <p>
            Lorem ipsum dolor sit amet, consectetur
            adipiscing elit.
          </p>

        </div>

        <div className="col-md-4 offset-md-2 contact">

          <h4>Nous contacter</h4>

          <input className="form-control mb-2" placeholder="Votre nom"/>
          <input className="form-control mb-2" placeholder="Votre email"/>
          <input className="form-control mb-2" placeholder="Objet"/>
          <textarea className="form-control mb-2" rows="4" placeholder="Message"/>

          <button className="btn btn-primary">
            Envoyer
          </button>

        </div>

      </div>

    </div>

  );
}

export default ArtisanPage;