import { useState, type FormEvent } from "react";
import { useMutation } from "@tanstack/react-query";
import { Link, useNavigate } from "@tanstack/react-router";
import { Button } from "@/components/ui/button";
import { Field } from "@/components/ui/field";
import { Input } from "@/components/ui/input";
import { Wordmark } from "@/components/ui/wordmark";
import { api, ApiError } from "@/lib/api";
import { setSession, type Session } from "@/lib/auth";
import { errorMessage } from "@/lib/errors";
import { formatPhone, phoneRest } from "@/lib/format";

const PHONE_PATTERN = /^\+?\d{10,15}$/;

interface LoginResponse {
  accessToken: string;
  user: Session["user"];
}

interface RegisterForm {
  lastName: string;
  firstName: string;
  middleName: string;
  phone: string;
}

export function RegisterPage() {
  const navigate = useNavigate();
  const [step, setStep] = useState<"form" | "code">("form");
  const [form, setForm] = useState<RegisterForm>({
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
      api("/auth/register", {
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
      api("/auth/confirm", { body: { phone: form.phone, code } }),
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

  const update =
    (key: keyof RegisterForm) =>
    (event: React.ChangeEvent<HTMLInputElement>) => {
      setForm((previous) => ({ ...previous, [key]: event.target.value }));
    };

  const updatePhone = (value: string) => {
    const rest = phoneRest(value);
    setForm((previous) => ({
      ...previous,
      phone: rest ? `+7${rest}` : "",
    }));
  };

  const submitForm = (event: FormEvent) => {
    event.preventDefault();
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

  const submitCode = (event: FormEvent) => {
    event.preventDefault();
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
        <form
          onSubmit={submitForm}
          className="w-96 rounded-2xl bg-white p-8 shadow-sm"
        >
          <div className="flex flex-col gap-5">
            <Field
              label="Фамилия"
              error={error && !form.lastName ? error : undefined}
            >
              <Input
                value={form.lastName}
                onChange={update("lastName")}
                autoFocus
              />
            </Field>
            <Field label="Имя">
              <Input value={form.firstName} onChange={update("firstName")} />
            </Field>
            <Field label="Отчество">
              <Input
                value={form.middleName}
                onChange={update("middleName")}
                placeholder="При наличии"
              />
            </Field>
            <Field label="Мобильный телефон" error={phoneError}>
              <Input
                value={formatPhone(form.phone)}
                onChange={(event) => updatePhone(event.target.value)}
                placeholder="+7 993 123 17 56"
                inputMode="tel"
              />
            </Field>
            <Button disabled={register.isPending}>
              {register.isPending ? "Отправляем код…" : "Получить код"}
            </Button>
          </div>
        </form>
      ) : (
        <form
          onSubmit={submitCode}
          className="w-96 rounded-2xl bg-white p-8 shadow-sm"
        >
          <div className="flex flex-col gap-6">
            <Field
              label="Код из СМС"
              hint={`Отправили на ${formatPhone(form.phone)}`}
              error={error}
            >
              <Input
                value={code}
                onChange={(event) => setCode(event.target.value)}
                inputMode="numeric"
                maxLength={6}
                autoFocus
              />
            </Field>
            <Button disabled={confirm.isPending}>
              {confirm.isPending ? "Подтверждаем…" : "Подтвердить"}
            </Button>
          </div>
        </form>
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
