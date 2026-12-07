const { sendResults } = require("./helpers.js");

const handleArtistRoutes = (app, artists) => {

    app.get("/api/artists", (req, resp) => {
        resp.json(artists);
    });

    app.get("/api/artists/:country", (req, resp) => {
        const country = req.params.country.toLowerCase();

        const matches = artists.filter(a =>
            a.Nationality.toLowerCase() === country
        );

        sendResults(resp, matches, `No artists found from ${country}`);
    });

    app.get("/api/artists/year/:country/:min/:max", (req, resp) => {
        const country = req.params.country.toLowerCase();
        const min = Number(req.params.min);
        const max = Number(req.params.max);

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



