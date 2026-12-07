const { sendResults } = require("./helpers.js");

// set up all the gallery routes
const handleGalleryRoutes = (app, galleries) => {
    app.get("/api/galleries", (req, resp) => {
        resp.json(galleries);
    });

    app.get("/api/galleries/:country", (req, resp) => {
        const country = req.params.country.toLowerCase();

        const matches = galleries.filter(g => g.GalleryCountry.toLowerCase() === country);

        sendResults(resp, matches, `No galleries found in ${country}`);

    });
};

module.exports = { handleGalleryRoutes };


