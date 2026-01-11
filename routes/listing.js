const express = require("express");
const router = express.Router();
const wrapAsync = require("../utils/wrapAsync.js");
const Listing = require("../models/listing.js");
const { isLoggedIn, isOwner, validateListing } = require("../middleware.js");
const listingController = require("../controllers/listing.js");
const multer = require("multer");
const { storage } = require("../cloudConfig.js");
const upload = multer({ storage });

// "/" route
router
  .route("/")
  .get(wrapAsync(listingController.index))
  .post(
    isLoggedIn,
    upload.single("avatar"),
    validateListing,
    wrapAsync(listingController.createListing)
  );

// new route
router.get("/new", isLoggedIn, listingController.renderNewForm);

// ✅ Search route must come BEFORE any dynamic :id routes
router.get("/search", async (req, res) => {
  const query = (req.query.q || "").trim();
  if (!query) {
    return res.render("listings/searchResults", { results: [], query });
  }

  try {
    const results = await Listing.find({ $text: { $search: query } }).limit(50);
    res.render("listings/searchResults", { results, query });
  } catch (err) {
    console.error("Search error:", err);
    res.render("listings/searchResults", { results: [], query });
  }
});

// "/:id" route
router
  .route("/:id")
  .get(wrapAsync(listingController.showListing))
  .put(
    isLoggedIn,
    isOwner,
    upload.single("avatar"),
    validateListing,
    wrapAsync(listingController.updateListing)
  )
  .delete(isLoggedIn, isOwner, wrapAsync(listingController.destroyListing));

// Edit route
router.get("/:id/edit", isLoggedIn, isOwner, wrapAsync(listingController.renderEditForm));

module.exports = router;
