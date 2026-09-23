import path from "path";
import express, { type Express } from "express";
import cors from "cors";
import pinoHttp from "pino-http";
import router from "./routes";
import { logger } from "./lib/logger";

const app: Express = express();

app.use(
  pinoHttp({
    logger,
    serializers: {
      req(req) {
        return {
          id: req.id,
          method: req.method,
          url: req.url?.split("?")[0],
        };
      },
      res(res) {
        return {
          statusCode: res.statusCode,
        };
      },
    },
  }),
);
app.use(cors());
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

app.use("/api", router);

// Serve sponsor images directly from Replit's attached_assets directory
app.use(
  express.static(
    path.resolve(process.cwd(), "assets/attached_assets/generated_images/sponsors")
  )
);

// Serve built frontend static files (if your API server also hosts the client dist)
app.use(
  express.static(
    path.resolve(process.cwd(), "artifacts/prec-landing/dist")
  )
);

export default app;