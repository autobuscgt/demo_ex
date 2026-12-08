const { Cars } = require("./Cars");
const { User } = require("./User");

User.hasMany(Cars)
Cars.belongsTo(User)