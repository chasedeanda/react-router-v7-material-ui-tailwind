import Button from "@mui/material/Button";
import GoogleIcon from "@mui/icons-material/Google";
import GitHubIcon from "@mui/icons-material/GitHub";
import LoginForm from "~/components/Login/LoginForm";

export default function Login() {
  return (
    <div className="flex flex-col gap-8">
      <div>
        <h1 className="text-gray-900 text-4xl font-semibold mb-1">Log In</h1>
        <p className="text-gray-400 text-sm">
          Enter your email and password to sign in!
        </p>
      </div>

      <div className="flex gap-4">
        <Button
          variant="text"
          startIcon={<GoogleIcon />}
          className="whitespace-nowrap bg-gray-200! hover:bg-gray-300!"
          fullWidth
        >
          Log In with Google
        </Button>
        <Button
          variant="text"
          startIcon={<GitHubIcon />}
          fullWidth
          className="whitespace-nowrap bg-gray-200! hover:bg-gray-300!"
        >
          Login In with GitHub
        </Button>
      </div>

      <div className="w-full flex items-center">
        <div className="flex-1 border-t border-gray-300"></div>
        <span className="text-gray-400 px-4 text-xs">Or</span>
        <div className="flex-1 border-t border-gray-300"></div>
      </div>

      <LoginForm />
    </div>
  );
}
