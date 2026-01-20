import app from "./app/app.js";
import { connect } from "./app/config/mongoose.js";
import config from "./app/config/env.js";
import Logger from "./app/utils/logger.js";

const port = config.server.port;

app.listen(port, () => {
  Logger.info(`Server is running on port ${port}`);
  connect();
});
