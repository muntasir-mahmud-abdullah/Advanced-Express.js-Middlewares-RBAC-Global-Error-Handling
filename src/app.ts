import express, {
  type Application,
  type Request,
  type Response,
} from "express";
import { userRoutes } from "./modules/user/user.route";
import { profileRoutes } from "./modules/profile/profile.route";
import { authRoutes } from "./modules/auth/auth.route";
import logger from "./middleware/logger";
import globalErrorHandler from "./middleware/globalErrorHandler";
import cors from "cors";
import sendResponse from "./utils/sendResponse";
const app: Application = express();
const corsOptions = {
  origin: ["http://localhost:3000"],
  optionsSuccessStatus: 200,
};
app.use(cors(corsOptions));
app.use(express.json());
app.use(logger);
app.use(express.urlencoded({ extended: true }));
app.use("/api/v1/users", userRoutes);
app.use("/api/v1/profile", profileRoutes);
app.use("/api/v1/auth", authRoutes);

app.get("/", (req: Request, res: Response) => {
  sendResponse(res,{
    statuscode:200,
    success:true,
    message: "This is Root Route"
  })
});
// Global Error Handling Middleware
app.use(globalErrorHandler);
export default app;
