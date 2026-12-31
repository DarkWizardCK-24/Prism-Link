import AuthForm from "@/features/auth/AuthForm";

export const metadata = { title: "Log in | PrismLink" };

export default function LoginPage() {
  return <AuthForm mode="login" />;
}
