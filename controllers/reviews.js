const Listing = require("../models/listing");
const Review = require("../models/reviews")




module.exports.createReview = async (req, res) => {
    const listing = await Listing.findById(req.params.id);

    const review = new Review(req.body.review); // OBJECT
    review.author = req.user._id;

    listing.reviews.push(review);

    await review.save();
    await listing.save();

    res.redirect(`/listings/${listing._id}`);
};

module.exports.destroyReview = async (req, res) => {
  let { id, reviewId }=req.params;
  // Remove the review reference from the listing's reviews array
  await Listing.findByIdAndUpdate(id, { $pull:{reviews: reviewId }});
  // Delete the actual review document
  await Review.findByIdAndDelete(reviewId);
   req.flash("success","Review Deleted");
  res.redirect(`/listings/${id}`);
}
