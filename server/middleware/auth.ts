import { NextFunction, Request, Response } from "express";
import User from "../models/User.js";
import { developmentAdminConfig, matchesDevelopmentAdmin } from "../config/developmentAdmin.js";

export const protect = async (
  req: Request,
  res: Response,
  next: NextFunction,
) => {
  try {
    if (developmentAdminConfig && matchesDevelopmentAdmin(
      developmentAdminConfig,
      req.get("X-Development-Admin-Token"),
      req.socket.remoteAddress,
    )) {
      const user = await User.findOneAndUpdate(
        { clerkId: "development-api-test-user" },
        {
          $setOnInsert: {
            clerkId: "development-api-test-user",
            name: "Development API Test User",
            email: "development-api-test-user@local.invalid",
            role: "user",
          },
        },
        { upsert: true, new: true, setDefaultsOnInsert: true },
      );
      if (!user) {
        return res.status(500).json({ success: false, message: "Could not create development test user." });
      }
      req.user = user;
      return next();
    }

    const { userId } = await req.auth();

    if (!userId) {
      return res.status(401).json({
        success: false,
        message: "Not authorized",
      });
    }

    let user = await User.findOne({ clerkId: userId });

    if (!user) {
      return res.status(401).json({
        success: false,
        message: "User not found",
      });
    }

    req.user = user;
    next();
  } catch (error) {
    console.error("Auth error", error);
    return res.status(401).json({
      success: false,
      message: "Authentication failed",
    });
  }
};

export const authorized = (...roles:string[]) => {
    return(req: Request, res:Response, next:NextFunction)=> {
        if(!req.user || !roles.includes(req.user.role)){
            return res.status(403).json({
                success:false,
                message:"User role is not  authorized to access this route"
            })
        }

        next()
    }
}

export const adminOnly = (req: Request, res: Response, next: NextFunction) => {
    if (developmentAdminConfig) {
        if (matchesDevelopmentAdmin(
            developmentAdminConfig,
            req.get("X-Development-Admin-Token"),
            req.socket.remoteAddress,
        )) return next();
        return res.status(401).json({ success: false, message: "Invalid development admin token or network." });
    }
    return protect(req, res, () => authorized("admin")(req, res, next));
};
