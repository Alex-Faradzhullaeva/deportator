import { ApiError } from "./api";

const codeMessages: Record<string, string> = {
  invalid_confirmation_code: "Неверный код подтверждения",
  phone_already_registered: "Этот номер уже зарегистрирован",
  user_not_registered: "Пользователь с таким номером не найден",
  phone_not_confirmed: "Номер не подтверждён, запросите код ещё раз",
  documents_required: "Приложите копии документов",
  invalid_doc_types: "Не удалось загрузить документы, попробуйте ещё раз",
  no_deadline_rule: "Для указанных данных не найдено правило расчёта срока",
  notification_not_submittable:
    "Заявление уже отправлено и не может быть изменено",
  notification_not_draft: "Отправить можно только черновик",
  notification_not_sent: "Взять в работу можно только отправленное заявление",
  notification_not_under_review:
    "Решение можно принять только по заявлению на рассмотрении",
  notification_not_under_revision:
    "Отправить исправления можно только для заявления на доработке",
  rejection_reason_required: "Укажите причину отказа",
  revision_already_resolved: "Заявление уже рассмотрено",
  document_file_required: "Приложите файл документа",
  document_not_ready: "Документ о постановке на учёт ещё не готов",
  unknown_doc_type: "Выбран неизвестный тип документа",
};

const statusMessages: Record<number, string> = {
  400: "Проверьте правильность заполнения полей",
  401: "Требуется вход в систему",
  403: "Нет доступа",
  404: "Не найдено",
};

export function errorMessage(error: unknown): string {
  if (!(error instanceof Error)) {
    return "Произошла ошибка, попробуйте позже";
  }
  if (/[А-яёЁ]/.test(error.message)) {
    return error.message;
  }
  if (error instanceof ApiError) {
    const codeMessage = error.code ? codeMessages[error.code] : undefined;
    if (codeMessage) {
      return codeMessage;
    }
    const statusMessage = statusMessages[error.status];
    if (statusMessage) {
      return statusMessage;
    }
  }
  if (error.message === "Failed to fetch") {
    return "Сервер недоступен, попробуйте позже";
  }
  return "Произошла ошибка, попробуйте позже";
}
