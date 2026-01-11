const mongoose = require("mongoose");
const data = require("./data.js");   // make sure data.js exports { data: [...] }
const Listing = require("../models/listing.js");

main()
  .then(() => {
    console.log("working perfectly");
  })
  .catch((err) => console.log(err));

async function main() {
  await mongoose.connect("mongodb://127.0.0.1:27017/wanderList");
}

const initDB = async () => {
  await Listing.deleteMany({});

  // Fix: use data instead of initData
  const listingsWithOwner = data.data.map((obj) => ({
    ...obj,
    owner: "652d0081ae547c5d37e56b5f"
  }));

  await Listing.insertMany(listingsWithOwner);

  console.log("data successfully inserted");
};

initDB();
