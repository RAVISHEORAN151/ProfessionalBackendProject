import { useState } from "react";
import { Button } from "../../components/ui";
import PasswordInput from "../../components/ui/PasswordInput";

export default function DeleteAccount({ onDelete, isLoading = false }) {
  const [open, setOpen] = useState(false);
  const [password, setPassword] = useState("");

  const submit = (event) => {
    event.preventDefault();
    onDelete(password);
  };

  const cancel = () => {
    setOpen(false);
    setPassword("");
  };

  return (
    <div className="flex flex-col gap-4">
      <div>
        <h2 className="text-lg font-semibold text-white">Delete account</h2>
        <p className="mt-1 text-sm text-gray-400">
          This permanently deletes your account. You can't undo it.
        </p>
      </div>

      {open ? (
        <form onSubmit={submit} className="flex flex-col gap-4">
          <PasswordInput
            label="Enter your password to confirm"
            autoComplete="current-password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            required
          />
          <div className="flex justify-end gap-3">
            <Button variant="secondary" onClick={cancel}>Cancel</Button>
            <Button type="submit" variant="danger" isLoading={isLoading}>
              Delete permanently
            </Button>
          </div>
        </form>
      ) : (
        <Button variant="danger" onClick={() => setOpen(true)} className="self-start">
          Delete account
        </Button>
      )}
    </div>
  );
}