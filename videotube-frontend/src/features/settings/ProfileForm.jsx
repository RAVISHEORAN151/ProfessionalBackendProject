import { useEffect, useState } from "react";
import { Button, Input } from "../../components/ui";

export default function ProfileForm({ user, onSubmit, isLoading = false }) {
  const [form, setForm] = useState({ fullName: "", username: "", email: "" });

  useEffect(() => {
    setForm({
      fullName: user?.fullName || "",
      username: user?.username || "",
      email: user?.email || "",
    });
  }, [user?.fullName, user?.username, user?.email]);

  const change = (key) => (e) => setForm({ ...form, [key]: e.target.value });

  const unchanged =
    form.fullName === user?.fullName &&
    form.username === user?.username &&
    form.email === user?.email;

  const submit = async (event) => {
    event.preventDefault();

    const details = {
      fullName: form.fullName.trim(),
      username: form.username.trim(),
      email: form.email.trim(),
    };

    console.log("sending:", details);
    const ok = await onSubmit(details);
    console.log("success:", ok);
  };

  return (
    <form onSubmit={submit} className="flex flex-col gap-5">
      <div className="grid gap-5 sm:grid-cols-2">
        <Input label="Full name" value={form.fullName} onChange={change("fullName")} required />
        <Input
          label="Username"
          value={form.username}
          onChange={(e) => setForm({ ...form, username: e.target.value.toLowerCase() })}
          pattern="[a-z0-9_]{3,20}"
          title="3 to 20 lowercase letters, numbers or underscores"
          autoComplete="username"
          required
        />
        <Input label="Email" type="email" value={form.email} onChange={change("email")} required />
      </div>
      <div className="flex justify-end">
        <Button
          type="submit"
          isLoading={isLoading}
          disabled={unchanged || !form.fullName.trim() || !form.username.trim() || !form.email.trim()}
          className="w-full sm:w-auto"
        >
          Save changes
        </Button>
      </div>
    </form>
  );
}