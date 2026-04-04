const axios = require("axios");

exports.getRoutes = async (req, res) => {

  try {

    const { from, to } = req.query;

    const [lat, lng] = from.split(",");

    // OpenRouteService API
    const response = await axios.get(
      `https://api.openrouteservice.org/v2/directions/driving-car`,
      {
        params: {
          start: `${lng},${lat}`,
          end: to
        },
        headers: {
          Authorization: process.env.ORS_API_KEY
        }
      }
    );

    res.json(response.data);

  } catch (error) {

    console.error(error);
    res.status(500).json({ error: "Route fetch failed" });

  }

};