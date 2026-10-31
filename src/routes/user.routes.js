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
    getWatchHistory 
} from "../controllers/user.controller.js";
import {upload} from "../middlewares/multer.middlewares.js"
import { verifyJWT } from "../middlewares/auth.middleware.js";
const router = Router()

router.route("/register").post(
    upload.fields([
        {
            name: "avatar",
            maxCount: 1
        },
        {
            name: "coverImage",
            maxCount: 1
        }

    ]),
    registerUser)

router.route("/login").post(
    loginUser
)

router.route("/logout").post(
    verifyJWT,
    logOutUser
)

router.route("/refresh-token").post(
    refreshAccessToken
)

router.route("/change-password").post(
    verifyJWT,
    changeCurrentPassword
)

router.route("/current-user").get(
    verifyJWT,
    getCurrentUser
)

router.route("/update-Account").patch(
    verifyJWT,
    updateAccountDetails // why need patch not post
)

router.route("/avatar").patch(
    verifyJWT,
    upload.single("avatar"),
    updateAvatarFiles
)

router.route("/cover-image").patch(
    verifyJWT,
    upload.single("coverImage"),
    updateCoverImageFiles
)

router.route("/history").get(
    verifyJWT,
    getWatchHistory
)



router.route("/c/:username").get( // beacause we use params
    verifyJWT,
    getUserChannelProfile
)


export default router