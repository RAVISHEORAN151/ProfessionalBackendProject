import { Router } from "express";
import {
    loginUser,
    logOutUser,
    registerUser,
    refreshAccessToken,
    changeCurrentPassword,
    getCurrentUser,
    updateAccountDetails,
    updateAvatarFiles,
    updateCoverImageFiles,
    getUserChannelProfile,
    getWatchHistory,
    removeFromWatchHistory,
    clearWatchHistory,
    deleteAccount
} from "../controllers/user.controller.js";
import { upload } from "../middlewares/multer.middlewares.js";
import { verifyJWT } from "../middlewares/auth.middleware.js";

const router = Router();

router.route("/register").post(
    upload.fields([
        { name: "avatar", maxCount: 1 },
        { name: "coverImage", maxCount: 1 }
    ]),
    registerUser
);

router.route("/login").post(loginUser);
router.route("/logout").post(verifyJWT, logOutUser);
router.route("/refresh-token").post(refreshAccessToken);
router.route("/change-password").post(verifyJWT, changeCurrentPassword);
router.route("/current-user").get(verifyJWT, getCurrentUser);


// PATCH changes part of an existing record; POST usually creates something new
router.route("/update-account").patch(verifyJWT, updateAccountDetails);
router.route("/avatar").patch(verifyJWT, upload.single("avatar"), updateAvatarFiles);
router.route("/cover-image").patch(verifyJWT, upload.single("coverImage"), updateCoverImageFiles);

router.route("/history")
    .get(verifyJWT, getWatchHistory)
    .delete(verifyJWT, clearWatchHistory);
router.route("/history/:videoId").delete(verifyJWT, removeFromWatchHistory);
router.route("/delete-account").delete(verifyJWT, deleteAccount);

router.route("/c/:username").get(verifyJWT, getUserChannelProfile);

export default router;