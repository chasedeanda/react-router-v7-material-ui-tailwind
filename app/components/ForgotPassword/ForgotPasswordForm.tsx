import Button from "@mui/material/Button";
import { Form, useNavigate } from "react-router";
import TextField from "@mui/material/TextField";
import { useMutation } from "@tanstack/react-query";
import type { FormEvent, FormEventHandler } from "react";

export default function ForgotPassword() {
  const navigate = useNavigate();
  const mutation = useMutation({
    mutationFn: async (event: FormEvent) => {
      event.preventDefault();
      // simulate API call here
      navigate("/login");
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
          </div>
          <Button type="submit" variant="contained" fullWidth>
            Send Reset Link
          </Button>
        </div>
      </Form>
    </div>
  );
}
