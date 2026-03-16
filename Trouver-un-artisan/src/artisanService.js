export const getArtisans = async () => {
    const res = await fetch("http://localhost:5000/api/artisans");
    if (!res.ok) throw new Error("Erreur lors de la récupération des artisans");
    return res.json();
};