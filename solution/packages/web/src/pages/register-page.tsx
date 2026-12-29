import { useState } from "react";
import { useMutation } from "@tanstack/react-query";
import { Link, useNavigate } from "@tanstack/react-router";
import { Wordmark } from "@/components/ui/wordmark";
import {
  RegisterDetailsForm,
  type RegisterDetails,
} from "@/components/forms/register-details-form";
import { RegisterCodeForm } from "@/components/forms/register-code-form";
import { api, ApiError } from "@/lib/api";
import { setSession, type Session } from "@/lib/auth";
import { errorMessage } from "@/lib/errors";
import { phoneRest } from "@/lib/format";

const PHONE_PATTERN = /^\+?\d{10,15}$/;

interface LoginResponse {
  accessToken: string;
  user: Session["user"];
}

export function RegisterPage() {
  const navigate = useNavigate();
  const [step, setStep] = useState<"form" | "code">("form");
  const [form, setForm] = useState<RegisterDetails>({
    lastName: "",
    firstName: "",
    middleName: "",
    phone: "",
  });
  const [code, setCode] = useState("");
  const [error, setError] = useState<string | undefined>(undefined);
  const [phoneError, setPhoneError] = useState<string | undefined>(undefined);

  const register = useMutation({
    mutationFn: () =>
      api("/auth/registrations", {
        body: {
          phone: form.phone,
          lastName: form.lastName,
          firstName: form.firstName,
          ...(form.middleName ? { middleName: form.middleName } : {}),
        },
      }),
    onSuccess: () => {
      setPhoneError(undefined);
      setError(undefined);
      setStep("code");
    },
    onError: (mutationError) => {
      if (
        mutationError instanceof ApiError &&
        mutationError.code === "phone_already_registered"
      ) {
        setPhoneError("Этот номер уже зарегистрирован");
        return;
      }
      setError(errorMessage(mutationError));
    },
  });

  const confirm = useMutation({
    mutationFn: () =>
      api("/auth/phone-confirmations", { body: { phone: form.phone, code } }),
    onSuccess: async () => {
      try {
        await api("/auth/login/code", { body: { phone: form.phone } });
        const data = await api<LoginResponse>("/auth/login", {
          body: { phone: form.phone, code },
        });
        setSession({ token: data.accessToken, user: data.user });
        void navigate({ to: "/" });
      } catch {
        setError(
          "Телефон подтверждён, но войти не удалось. Вернитесь на страницу входа",
        );
      }
    },
    onError: (mutationError) => setError(errorMessage(mutationError)),
  });

  const submitForm = () => {
    if (!form.lastName || !form.firstName) {
      setError("Укажите фамилию и имя");
      return;
    }
    if (!PHONE_PATTERN.test(form.phone)) {
      setPhoneError("Введите номер в формате +7 999 123 45 67");
      return;
    }
    register.mutate();
  };

  const submitCode = () => {
    if (code.length < 4) {
      setError("Введите код из СМС");
      return;
    }
    confirm.mutate();
  };

  return (
    <main className="flex min-h-screen flex-col items-center justify-center gap-6 p-6">
      <Link to="/" className="transition-opacity hover:opacity-80">
        <Wordmark className="text-3xl" />
      </Link>
      {step === "form" ? (
        <RegisterDetailsForm
          value={form}
          onChange={(patch) =>
            setForm((previous) => {
              if (patch.phone !== undefined) {
                const rest = phoneRest(patch.phone);
                return {
                  ...previous,
                  ...patch,
                  phone: rest ? `+7${rest}` : "",
                };
              }
              return { ...previous, ...patch };
            })
          }
          onSubmit={submitForm}
          pending={register.isPending}
          error={error}
          phoneError={phoneError}
        />
      ) : (
        <RegisterCodeForm
          phone={form.phone}
          code={code}
          onCodeChange={setCode}
          onSubmit={submitCode}
          pending={confirm.isPending}
          error={error}
        />
      )}
      <p className="text-sm text-muted-foreground">
        Уже есть аккаунт?{" "}
        <Link to="/login" className="text-primary hover:text-primary-dark">
          Войти
        </Link>
      </p>
    </main>
  );
}
