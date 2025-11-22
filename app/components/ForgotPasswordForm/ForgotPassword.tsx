import { Link } from "react-router";
import KeyboardArrowLeftIcon from "@mui/icons-material/KeyboardArrowLeft";
import ForgotPasswordForm from "~/components/ForgotPassword/ForgotPasswordForm";

export default function ForgotPassword() {
  return (
    <div className="flex flex-col gap-8">
      <div>
        <h1 className="text-gray-900 text-4xl font-semibold mb-1">
          Forgot Your Password?
        </h1>
        <p className="text-gray-500 text-sm">
          Enter the email address linked to your account, and we will send you a
          link to reset your password.
        </p>
      </div>
      <ForgotPasswordForm />
      <Link to="/login" className="text-sm text-gray-900">
        <KeyboardArrowLeftIcon />
        Login
      </Link>
    </div>
  );
}
