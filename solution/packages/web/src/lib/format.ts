export function daysLabel(days: number): string {
  const mod10 = days % 10;
  const mod100 = days % 100;
  if (mod10 === 1 && mod100 !== 11) return `${days} день`;
  if (mod10 >= 2 && mod10 <= 4 && (mod100 < 12 || mod100 > 14)) {
    return `${days} дня`;
  }
  return `${days} дней`;
}

const dateFormatter = new Intl.DateTimeFormat("ru-RU", {
  day: "numeric",
  month: "long",
  year: "numeric",
  timeZone: "UTC",
});

export function formatDate(isoDate: string): string {
  const date = new Date(`${isoDate}T00:00:00Z`);
  if (Number.isNaN(date.getTime())) {
    return "";
  }
  return dateFormatter.format(date);
}

export function formatBytes(bytes: number): string {
  if (bytes < 1024) return `${bytes} Б`;
  if (bytes < 1024 * 1024) return `${Math.round(bytes / 1024)} КБ`;
  return `${(bytes / (1024 * 1024)).toFixed(1)} МБ`;
}

let regionDisplayNames: Intl.DisplayNames | undefined;

export function regionName(code: string): string {
  regionDisplayNames ??= new Intl.DisplayNames("ru", { type: "region" });
  return regionDisplayNames.of(code) ?? code;
}

export function phoneRest(value: string): string {
  let digits = value.replace(/^\+7/, "").replace(/\D/g, "");
  if (
    digits.length >= 11 &&
    (digits.startsWith("7") || digits.startsWith("8"))
  ) {
    digits = digits.slice(1);
  }
  return digits.slice(0, 10);
}

export function formatPhone(value: string): string {
  const rest = phoneRest(value);
  if (!rest) {
    return "+7 ";
  }
  const groups = [
    rest.slice(0, 3),
    rest.slice(3, 6),
    rest.slice(6, 8),
    rest.slice(8, 10),
  ].filter(Boolean);
  return `+7 ${groups.join(" ")}`;
}

export function docTypeLabel(docType: string): string {
  switch (docType) {
    case "passport":
      return "Паспорт";
    case "migration_card":
      return "Миграционная карта";
    case "other":
      return "Иной документ";
    default:
      return docType;
  }
}
