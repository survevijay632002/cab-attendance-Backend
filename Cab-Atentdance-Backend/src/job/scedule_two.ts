import cron from "node-cron";
import fs from "fs/promises";
import path from "path";
import { log } from "console";

// type Invoice = { id: string | number; status: string;[key: string]: unknown };

// const filesDir = path.join(__dirname, "..", "files");
// const invoicePath = path.join(filesDir, "invoce.json");
// const archivePath = path.join(filesDir, "achive.json");

// const readJson = async (file: string): Promise<Invoice[]> => {
//   try {
//     return JSON.parse(await fs.readFile(file, "utf-8"));
//   } catch (err: any) {
//     if (err.code === "ENOENT") return []; // file doesn't exist yet
//     throw err;
//   }
// };

// let isRunning = false;

// const task = async () => {
//   if (isRunning) return; // prevent overlapping runs
//   isRunning = true;
//   console.log(`task running ${new Date()}`);

//   try {
//     const invoices = await readJson(invoicePath);

//     const paid = invoices.filter((inv) => inv.status === "paid");
//     if (paid.length === 0) return; // nothing to do, don't touch any file

//     const remaining = invoices.filter((inv) => inv.status !== "paid");
//     const archive = await readJson(archivePath);

//     // write the archive first, so nothing is lost if the second write fails
//     await fs.writeFile(
//       archivePath,
//       JSON.stringify([...paid], null, 2),
//       "utf-8",
//     );
//     await fs.writeFile(invoicePath, JSON.stringify(remaining, null, 2), "utf-8");

//     console.log(`archived ${paid.length} paid invoice(s)`);
//   } catch (error) {
//     console.error("task error", error);
//   } finally {
//     isRunning = false;
//     console.log(`task ended ${new Date()}`);
//   }
// };

let arrr: any = [];
const task = () => {
  let name = "vijay";
  arrr.push(name.split(""));
  console.log(...arrr);
  console.log(arrr.length);
  if (arrr.length >= 4) {
    job.destroy();
  }
};

const job = cron.createTask("*/1 * * * * *", task, {
  timezone: "Asia/Kolkata",
});

if (arrr.length < 5) {
  job.start();
}
