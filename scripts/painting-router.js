const { sendResults } = require("./helpers.js");

// set up all the painting routes
const handlePaintingRoutes = (app, paintings) => {
    app.get("/api/paintings", (req, resp) => {
        resp.json(paintings);
    });

    // return te painting with the given id, first convert them to numbers
    app.get("/api/painting/:id", (req, resp) => {
        const id = Number(req.params.id);

        const matches = paintings.filter(p => p.paintingID === id);

        sendResults(resp, matches, `Painting ${id} not found`);
    });

    // return paintings from the given gallery
    app.get("/api/painting/gallery/:id", (req, resp) => {
        const id = Number(req.params.id);

        const matches = paintings.filter(p =>
            p.gallery.galleryID === id
        );

        sendResults(resp, matches, `No paintings found for gallery ${id}`);
    });

    // return paintings by the given artist
    app.get("/api/painting/artist/:id", (req, resp) => {
        const id = Number(req.params.id);

        const matches = paintings.filter(p => p.artist.artistID === id);

        sendResults(resp, matches, `No paintings found for artist ${id}`);
    });

    // return paintings from the given year range
    app.get("/api/painting/year/:min/:max", (req, resp) => {
        const min = Number(req.params.min);
        const max = Number(req.params.max);

        const matches = paintings.filter(p => 
            p.yearOfWork >= min && 
            p.yearOfWork <= max
        );
        sendResults(resp, matches, `No paintings found between ${min} and ${max}`);
    });

    // return paintings whose title contains the given text
    app.get("/api/painting/title/:text", (req, resp) => {
        const text = req.params.text.toLowerCase();

        const matches = paintings.filter(p => 
            p.title.toLowerCase().includes(text)
        );
        sendResults(resp, matches, `No paintings found with title containing ${text}`);
    });
};

module.exports = {
    handlePaintingRoutes
};


