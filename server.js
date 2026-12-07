const express = require("express");
const app = express();

const {artists, galleries, paintings} = require("./scripts/data-provider.js");

const artistRouter = require("./scripts/artist-router.js");
artistRouter.handleArtistRoutes(app, artists);

const galleryRouter = require("./scripts/gallery-router.js");
galleryRouter.handleGalleryRoutes(app, galleries);

const paintingRouter = require("./scripts/painting-router.js");
paintingRouter.handlePaintingRoutes(app, paintings);

app.listen(8080, () => {
    console.log("Server is running at port= 8080");
});