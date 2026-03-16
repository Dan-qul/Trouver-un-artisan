import ArtisanCard from "../components/ArtisanCard";

const artisans = [

  {
    id:1,
    name:"Orville Salmons",
    job:"Chauffagiste",
    city:"Evian, France"
  },

  {
    id:2,
    name:"Ernest Carignan",
    job:"Ferronnier",
    city:"Le Puy-en-Velay, France"
  },

  {
    id:3,
    name:"Chocolaterie Labbé",
    job:"Chocolatier",
    city:"Lyon, France"
  }

];

function Artisans() {

  return (

    <div className="container artisans-page">

      <h2 className="text-center my-5">
        Nos artisans affiliés
      </h2>

      <div className="row">

        {artisans.map((artisan) => (
          <ArtisanCard key={artisan.id} artisan={artisan}/>
        ))}

      </div>

    </div>

  );
}

export default Artisans;