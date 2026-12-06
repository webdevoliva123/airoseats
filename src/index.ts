const { ServerConfig, DBConnection } = require("./configs");
const express = require('express');
const httpStatus = require('http-status-codes');
const appRoutes = require("./routes");
const app = express();

app.use(express.json());
app.use(express.urlencoded({ extended: true }));

const server = app.listen(ServerConfig.PORT);

app.use('/api', appRoutes);


server.on("error", (error: Error) => {
  console.error("Server error:", error);
});

server.on("listening", async () => {
  console.log(`Server is listening on port ${ServerConfig.PORT}`);
  await DBConnection.connectDB()
});