import express, { type Application, type Response } from "express";
import { userRoutes } from "./modules/user/user.route";
import { profileRoutes } from "./modules/profile/profile.route";
import { authRoutes } from "./modules/auth/auth.route";
const app: Application = express();
app.use(express.json());
app.use(express.urlencoded({ extended: true }));
app.use("/api/v1/users", userRoutes);
app.use("/api/v1/profile", profileRoutes);
app.use("/api/v1/auth",authRoutes);

app.get("/", (res: Response) => {
  res.status(200).json({
    success: true,
    message: "This is Root Route",
  });
});
export default app;
