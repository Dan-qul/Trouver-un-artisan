import { useEffect, useState } from "react";
import ArtisanCard from "../components/ArtisanCard";
import SearchBar from "./components/SearchBar"




function Home() {

  const [artisans, setArtisans] = useState([]);

  useEffect(() => {
    fetch("http://localhost:5000/api/artisans")
      .then(res => res.json())
      .then(data => setArtisans(data))
      .catch(err => console.log(err));
  }, []);

  return (
    <div className="home">

      <SearchBar />

      <div className="artisan-list">

        {artisans.map((artisan) => (
          <ArtisanCard key={artisan.id} artisan={artisan} />
        ))}

      </div>

    </div>
  );
}

export default Home;