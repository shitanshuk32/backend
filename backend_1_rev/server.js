//This is the file where server is started

const app = require("./src/app");

app.listen(3000, () => {
  console.log("Server is running on the port 3000");
});
