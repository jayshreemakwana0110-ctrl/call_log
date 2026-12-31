
const mongoose = require("mongoose");
const seedTechnicians = require("./technicianSeeder");

mongoose.connect("mongodb://127.0.0.1:27017/CallLogsDB")
  .then(async () => {
    console.log("MongoDB Connected");

    await seedTechnicians();

    await mongoose.disconnect();
    console.log("Seeder completed");
  })
  .catch((error) => console.log(error));
