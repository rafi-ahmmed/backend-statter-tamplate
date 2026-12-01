import cookieParser from "cookie-parser";
import cors from "cors";
import express, {
	type Application,
	type NextFunction,
	type Request,
	type Response,
} from "express";
import helmet from "helmet";
import httpStatus from "http-status";
import morgan from "morgan";
import passport from "passport";
import config from "./config/index.js";
import { globalErrorHandler } from "./middlewares/globalErrorHandler.js";
// import { globalErrorHandler } from "./middlewares/globalErrorHandler.js";
import { notFound } from "./middlewares/notFound.js";
import { globalRateLimiter } from "./middlewares/rate-limiter.js";
import { authRoutes } from "./module/auth/auth.route.js";

const app: Application = express();

// Security headers
app.use(helmet());

// Logging
app.use(morgan("dev"));

// CORS configuration
app.use(
	cors({
		origin: config.frontend_url,
		credentials: true,
	}),
);

// Parse request bodies
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// Parse cookies
app.use(cookieParser());

// Initialize Passport
app.use(passport.initialize());

// Global rate limiter
app.use(globalRateLimiter);

// Routes
app.use("/api/v1/auth", authRoutes);

// For testing
app.delete("/test", async (req: Request, res: Response, next: NextFunction) => {
	try {
		const payload = req.body;
		console.log(payload);

		res.status(200).json({
			success: true,
			message: "Welcome to LifeDrop System Backend",
			data: "",
		});
	} catch (error) {
		console.log(error);
		next(error);
	}
});

// Root route
app.get("/", async (req: Request, res: Response) => {
	res.status(httpStatus.OK).json({
		success: true,
		message: "Welcome to name ",
	});
});

app.use(globalErrorHandler); //? Global error handler middleware use when create prisma client
app.use(notFound);

export default app;
