export async function searchPlaces(query) {

  if (!query || query.length < 3) return [];

  try {

    const res = await fetch(
      `https://photon.komoot.io/api/?q=${encodeURIComponent(query)}&limit=5`
    );

    const data = await res.json();

    return data.features.map(place => ({
      name: place.properties.name + ", " + place.properties.city,
      lat: place.geometry.coordinates[1],
      lng: place.geometry.coordinates[0]
    }));

  } catch (err) {
    console.log("Geocode error:", err);
    return [];
  }

}