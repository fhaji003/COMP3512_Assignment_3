const { sendResults } = require("./helpers.js");

// Set up all the artist routes
const handleArtistRoutes = (app, artists) => {

    app.get("/api/artists", (req, resp) => {
        resp.json(artists);
    });

    // return artists from the given country, or an error message if no matches
    app.get("/api/artists/:country", (req, resp) => {
        const country = req.params.country.toLowerCase();

        const matches = artists.filter(a =>
            a.Nationality.toLowerCase() === country
        );

        sendResults(resp, matches, `No artists found from ${country}`);
    });

        // return artists from the given country who were born after min and died before max
    app.get("/api/artists/year/:country/:min/:max", (req, resp) => {
        const country = req.params.country.toLowerCase();
        const min = Number(req.params.min);
        const max = Number(req.params.max);

        // convert years to numbers for comparison
        const matches = artists.filter(a =>
            a.Nationality.toLowerCase() === country &&
            Number(a.YearOfBirth) >= min &&
            Number(a.YearOfDeath) <= max
        );
        sendResults(resp, matches, `No artists found from ${country} between ${min} and ${max}`);
    });
};

module.exports = {
    handleArtistRoutes
};



