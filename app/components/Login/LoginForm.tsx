import { Link, Form, useNavigate } from "react-router";
import Button from "@mui/material/Button";
import TextField from "@mui/material/TextField";
import Checkbox from "@mui/material/Checkbox";
import FormControlLabel from "@mui/material/FormControlLabel";
import { useMutation } from "@tanstack/react-query";
import type { User } from "~/types";
import type { FormEvent, FormEventHandler } from "react";

export default function LoginForm() {
  const navigate = useNavigate();
  const mutation = useMutation({
    mutationFn: async (event: FormEvent) => {
      event.preventDefault();
      // return fetch('/api', new FormData(event.target));
      // simulate API call here
      const form = event.target as HTMLFormElement;
      const email = (form.elements.namedItem("email") as HTMLInputElement)
        .value;
      const user: User = {
        id: 1,
        name: email.split("@")[0],
        email: email,
        authToken: Date.now().toString(),
      };
      // Set user auth cookie
      document.cookie = `user-auth=${JSON.stringify(user)}; path=/; max-age=86400`; // 1 day
      return navigate("/");
    },
    onSuccess: () => {
      navigate("/", { replace: true });
    },
  });

  const handleSubmit: FormEventHandler<HTMLFormElement> = (e) => {
    e.preventDefault();
    mutation.mutate(e);
  };

  return (
    <div className="">
      <Form onSubmit={handleSubmit}>
        <div className="flex flex-col gap-4">
          <div className="flex gap-4">
            <TextField
              id="email"
              label="Email"
              variant="outlined"
              type="email"
              fullWidth
            />
            <TextField
              id="password"
              label="Password"
              variant="outlined"
              type="password"
              fullWidth
            />
          </div>
          <div className="flex justify-between items-center text-sm!">
            <FormControlLabel
              control={<Checkbox defaultChecked />}
              label={<span className="text-sm">Keep me logged in</span>}
            />
            <Link to="/forgot-password">Forgot Password?</Link>
          </div>
          <Button type="submit" variant="contained" fullWidth>
            Log In
          </Button>
        </div>
      </Form>
    </div>
  );
}
