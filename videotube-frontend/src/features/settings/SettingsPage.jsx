import { useCallback, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { useNavigate } from "react-router-dom";

import api from "../../services/api";
import { Card, Tabs, Toast } from "../../components/ui";
import { logout, setCredentials } from "../auth/authSlice";
import ImageUpload from "./ImageUpload";
import ProfileForm from "./ProfileForm";
import PasswordForm from "./PasswordForm";
import DeleteAccount from "./DeleteAccount";

const tabs = [
  { value: "profile", label: "Profile" },
  { value: "images", label: "Photos" },
  { value: "password", label: "Password" },
  { value: "account", label: "Account" },
];

export default function SettingsPage() {
  const user = useSelector((state) => state.auth.user);
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const [tab, setTab] = useState("profile");
  const [busy, setBusy] = useState("");
  const [toast, setToast] = useState({ message: "", type: "success" });
  const closeToast = useCallback(() => setToast({ message: "", type: "success" }), []);

  const run = async (name, action, message) => {
    setBusy(name);
    closeToast();
    try {
      await action();
      setToast({ message, type: "success" });
      return true;
    } catch (err) {
      setToast({ message: err.response?.data?.message || "Something went wrong.", type: "error" });
      return false;
    } finally {
      setBusy("");
    }
  };

  const saveProfile = (details) =>
  run("profile", async () => {
    const res = await api.patch("/users/update-account", details);
    dispatch(setCredentials(res.data.data));
  }, "Profile saved.");

  const uploadImage = (key, path) => (file) =>
    run(key, async () => {
      const body = new FormData();
      body.append(key, file);
      const res = await api.patch(path, body);
      dispatch(setCredentials(res.data.data));
    }, "Image updated.");

  const changePassword = (passwords) =>
    run("password", () => api.post("/users/change-password", passwords), "Password changed.");

  const deleteAccount = (password) =>
    run("delete", async () => {
      await api.delete("/users/delete-account", { data: { password } });
      dispatch(logout());
      navigate("/register", { replace: true });
    }, "Account deleted.");

  const panel = (value) => (tab === value ? "flex flex-col gap-6" : "hidden");
  const cardClass = "!rounded-2xl sm:!p-6";

  return (
    <div className="mx-auto flex w-full max-w-3xl flex-col gap-6 p-4 md:p-8">
      <div>
        <h1 className="text-2xl font-bold text-white">Settings</h1>
        <p className="mt-1 text-sm text-gray-400">Signed in as @{user?.username}</p>
      </div>

      <Tabs tabs={tabs} onChange={setTab} />

      <div className={panel("profile")}>
        <Card className={cardClass}>
          <ProfileForm user={user} onSubmit={saveProfile} isLoading={busy === "profile"} />
        </Card>
      </div>

      <div className={panel("images")}>
        <Card className={cardClass}>
          <ImageUpload name={user?.fullName} currentImage={user?.avatar}
            onUpload={uploadImage("avatar", "/users/avatar")} isLoading={busy === "avatar"} />
        </Card>
        <Card className={cardClass}>
          <ImageUpload type="cover" currentImage={user?.coverImage}
            onUpload={uploadImage("coverImage", "/users/cover-image")} isLoading={busy === "coverImage"} />
        </Card>
      </div>

      <div className={panel("password")}>
        <Card className={cardClass}>
          <PasswordForm onSubmit={changePassword} isLoading={busy === "password"} />
        </Card>
      </div>

      <div className={panel("account")}>
        <Card className={cardClass}>
          <DeleteAccount onDelete={deleteAccount} isLoading={busy === "delete"} />
        </Card>
      </div>

      <div className="fixed inset-x-4 bottom-20 z-50 flex justify-center">
        <Toast message={toast.message} type={toast.type} onClose={closeToast} />
      </div>
    </div>
  );
}