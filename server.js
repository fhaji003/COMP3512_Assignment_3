const express = require("express");
const app = express();

// load data from the json files 
const {artists, galleries, paintings} = require("./scripts/data-provider.js");

// set up the routes for each api
const artistRouter = require("./scripts/artist-router.js");
artistRouter.handleArtistRoutes(app, artists);

const galleryRouter = require("./scripts/gallery-router.js");
galleryRouter.handleGalleryRoutes(app, galleries);

const paintingRouter = require("./scripts/painting-router.js");
paintingRouter.handlePaintingRoutes(app, paintings);

// use the host's port if there is one, otherwise use 8080
const port = process.env.PORT || 8080;

app.listen(port, () => {
    console.log("Server is running at port= " + port);
});