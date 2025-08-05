import { CheckService } from "../domain/use-cases/checks/check-service";
import { CronService } from "./cron/cron-service";

export default class ServerApp {
  public static start() {
    console.log("Server started...");

    CronService.createJob("*/10 * * * * *", () => {
      const url = "https://google.com";

      new CheckService(
        () => console.log(`${url} is OK!`),
        (error) => console.log(error)
      ).execute(url);
    });
  }
}
