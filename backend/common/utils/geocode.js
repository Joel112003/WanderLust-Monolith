const axios = require('axios');

const geocodeLocation = async (location, country) => {
  try {
    const token = process.env.MAPBOX_TOKEN;
    if (!token) return null;
    const query = encodeURIComponent(`${location}, ${country}`);
    const url = `https://api.mapbox.com/geocoding/v5/mapbox.places/${query}.json?access_token=${token}&limit=1`;
    const { data } = await axios.get(url);
    if (data?.features?.length > 0) {
      const [longitude, latitude] = data.features[0].center;
      return { type: 'Point', coordinates: [longitude, latitude] };
    }
    return null;
  } catch {
    return null;
  }
};

module.exports = { geocodeLocation };
