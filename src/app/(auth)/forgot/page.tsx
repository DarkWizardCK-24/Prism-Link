import AuthForm from "@/features/auth/AuthForm";

export const metadata = { title: "Reset password | PrismLink" };

export default function ForgotPage() {
  return <AuthForm mode="forgot" />;
}
