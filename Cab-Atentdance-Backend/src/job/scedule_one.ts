import cron from "node-cron";

const task = () => {
  const date = new Date();
  console.log(
    ` task is running on Date  ${date.getHours()} ${date.getMinutes()}`,
  );
};

// const crons = cron.schedule("* */1 * * * *",()=>{
//   task()
// })
