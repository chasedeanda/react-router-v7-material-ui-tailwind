import { Link, useNavigate, Form } from 'react-router';
import Button from '@mui/material/Button';
import TextField from '@mui/material/TextField';
import Checkbox from '@mui/material/Checkbox';
import FormControlLabel from '@mui/material/FormControlLabel';
import { useMutation } from '@tanstack/react-query';
import type { User } from '~/types';

export default function LoginForm() {
  const navigate = useNavigate();
  const mutation = useMutation({
    mutationFn: (event) => {
      event.preventDefault();
      // return fetch('/api', new FormData(event.target));
      // simulate API call here
      localStorage.setItem(
        'user-auth',
        JSON.stringify({
          id: 1,
          fullName: 'Test User',
          authToken: '--',
        } as User)
      );
      navigate('/');
    },
  });

  return (
    <div className="">
      <Form onSubmit={mutation.mutate}>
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
