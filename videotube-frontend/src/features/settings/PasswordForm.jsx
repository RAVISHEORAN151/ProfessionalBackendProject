import { useState } from "react";
import { Button } from "../../components/ui";
import PasswordInput from "../../components/ui/PasswordInput";

const empty = { oldPassword: "", newPassword: "", confirm: "" };
const fields = [
  ["oldPassword", "Current password", "current-password"],
  ["newPassword", "New password (8+ characters)", "new-password"],
  ["confirm", "Confirm new password", "new-password"],
];

export default function PasswordForm({ onSubmit, isLoading = false }) {
  const [form, setForm] = useState(empty);
  const [error, setError] = useState("");

  const submit = async (event) => {
    event.preventDefault();
    const { oldPassword, newPassword, confirm } = form;
    if (newPassword.length < 8) return setError("New password must be at least 8 characters.");
    if (newPassword !== confirm) return setError("New passwords do not match.");
    if (oldPassword === newPassword) return setError("Choose a different new password.");
    setError("");
    if (await onSubmit({ oldPassword, newPassword })) setForm(empty);
  };

  return (
    <form onSubmit={submit} className="flex flex-col gap-5">
      {fields.map(([key, label, autoComplete]) => (
        <PasswordInput
          key={key}
          label={label}
          autoComplete={autoComplete}
          value={form[key]}
          onChange={(e) => setForm({ ...form, [key]: e.target.value })}
          required
        />
      ))}

      {error && <p role="alert" className="text-sm text-[#E5484D]">{error}</p>}

      <div className="flex justify-end">
        <Button type="submit" isLoading={isLoading} className="w-full sm:w-auto">
          Change password
        </Button>
      </div>
    </form>
  );
}