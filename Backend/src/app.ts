import bodyParser from "body-parser";
import cookieParser from "cookie-parser";
import cors from "cors";
import { createServer } from "http";
import express, { Application, Request, Response } from "express";
import UserRoute from "./routes/usersRoutes";
import status from "express-status-monitor";
import fs from "node:fs";
import logger from "./utility/logger";
import helmet from "helmet";
import { rateLimit } from "express-rate-limit";
import { number } from "zod";
import { loggers } from "winston";

// import "./job/scedule_one"
// import "./job/scedule_two"

// let count = 0
//  cron.schedule("*/ * * * * *",()=>{
//   console.log(`task done in ${count++} sec`)
// })
const port = process.env.PORT || 4000;

const createApplication = (): Application => {
  const app = express();

  const limiter = rateLimit({
    windowMs: Number(process.env.RATE_LIMIT_WINDOW),
    max: Number(process.env.RATE_LIMIT_MAX_REQUESTS),
    message: "Too many requests, please try again later.",
  });

  app.use(express.json({ limit: "10mb" }));

  app.use("/api", limiter);

  // app.use(status({
  //   path: '/status'
  // }))

  app.use(express.urlencoded({ extended: true }));
  app.use(helmet());
  app.use(
    cors({
      origin: [
        "https://cab-attendance-frontend.survevijay986.workers.dev",
        "http://localhost:5173"
      ],
      credentials: true,
    }),
  );
  app.use(cookieParser());

  return app;
};

const serverStart = (app: Application): void => {
  try {
    const server = app.listen(4000, () => {
      console.log(` $$$$$$$$$ server running ...`);
      console.log(`on Port : http://localhost:${port}/`);
      console.log(` $$$$$$$$$ server running ...`);
      console.log(` $$$$$$$$$ server running ...`);
      console.log(` $$$$$$$$$ server running ...`);
    });
  } catch (error) {
    logger.error("failed to start server");
  }
};

const configRoute = (app: Application) => {
  // app.get("/", (req, res) => {
  //   const stream = fs.createReadStream("./src/files/sample.txt");

  //   stream.on("data", (chunk) => {
  //     console.log("Chunk aala:", chunk.length);
  //     res.setHeader("Content-Type", "text/plain");
  //     stream.pipe(res);
  //   });

  //   stream.on("end", () => {
  //     console.log("File vachun zali");
  //   });
  // });

  // app.get('/', (req, res) => {
  //   const strem = Stream.Writable
  // })
  app.use("/api", UserRoute);
};

const CreateStartServer = () => {
  const app = createApplication();
  configRoute(app);
  serverStart(app);
};

// let count = 0
// const crons = cron.createTask("*/2 * * * * *", (e) => {
//   console.log(`task done in ${count++}sec`)

//   switch (count) {
//     case count = 1:
//       console.log(e.date);
//     case count = 2:
//       console.log(e.task?.getStatus());
//     default:
//       console.log("stop",e.task?.stop());
//   }

//   // if (count >= 2) {
//   //   console.log(e.date);          // job kevha chalayla pahije hota (Date)
//   //   console.log(e.triggeredAt);   // job kharokhar kevha challa (Date)
//   //   console.log(e.task);          // ha task cha object
//   //   console.log(e.dateLocalIso);  // local time string
//   //   console.log(e.execution);
//   //   e.task?.stop()
//   // }
// }, {
//   timezone: "Asia/Kolkata"
// })

CreateStartServer();
