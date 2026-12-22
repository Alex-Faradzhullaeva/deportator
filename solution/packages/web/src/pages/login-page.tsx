import { useState } from "react";
import { useNavigate } from "@tanstack/react-router";
import { Link } from "@tanstack/react-router";
import { CodeStepForm } from "@/components/forms/code-step-form";
import { PhoneStepForm } from "@/components/forms/phone-step-form";
import { Wordmark } from "@/components/ui/wordmark";
import { api } from "@/lib/api";
import type { LoginResponse } from "@/lib/api-types";
import { setSession } from "@/lib/auth";
import { errorMessage } from "@/lib/errors";

const PHONE_PATTERN = /^\+?\d{10,15}$/;

export function LoginPage() {
  const navigate = useNavigate();
  const [step, setStep] = useState<"phone" | "code">("phone");
  const [phone, setPhone] = useState("");
  const [code, setCode] = useState("");
  const [error, setError] = useState<string | undefined>(undefined);
  const [pending, setPending] = useState(false);

  const submitPhone = async () => {
    if (!PHONE_PATTERN.test(phone)) {
      setError("Введите номер в формате +7 999 123 45 67");
      return;
    }
    setPending(true);
    try {
      await api("/auth/login/code", { body: { phone } });
      setError(undefined);
      setStep("code");
    } catch (requestError) {
      setError(errorMessage(requestError));
    } finally {
      setPending(false);
    }
  };

  const submitCode = async () => {
    if (code.length < 4) {
      setError("Введите код из СМС");
      return;
    }
    setPending(true);
    try {
      const data = await api<LoginResponse>("/auth/login", {
        body: { phone, code },
      });
      setSession({ token: data.accessToken, user: data.user });
      await navigate({ to: data.user.role === "officer" ? "/officer" : "/" });
    } catch (requestError) {
      setError(errorMessage(requestError));
    } finally {
      setPending(false);
    }
  };

  return (
    <main className="flex min-h-screen flex-col items-center justify-center gap-6 p-6">
      <Link to="/" className="transition-opacity hover:opacity-80">
        <Wordmark className="text-3xl" />
      </Link>
      {step === "phone" ? (
        <PhoneStepForm
          phone={phone}
          onPhoneChange={(value) => {
            setPhone(value);
            setError(undefined);
          }}
          onSubmit={() => void submitPhone()}
          pending={pending}
          error={error}
        />
      ) : (
        <CodeStepForm
          phone={phone}
          code={code}
          onCodeChange={(value) => {
            setCode(value);
            setError(undefined);
          }}
          onSubmit={() => void submitCode()}
          onBack={() => {
            setStep("phone");
            setCode("");
            setError(undefined);
          }}
          pending={pending}
          error={error}
        />
      )}
      <p className="text-sm text-muted-foreground">
        Впервые на портале?{" "}
        <Link to="/register" className="text-primary hover:text-primary-dark">
          Зарегистрироваться
        </Link>
      </p>
    </main>
  );
}
