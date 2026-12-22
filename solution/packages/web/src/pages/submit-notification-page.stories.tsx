import type { Meta, StoryObj } from "@storybook/react-vite";
import { Header } from "@/components/layout/header";
import { NoticeBanner } from "@/components/ui/notice-banner";
import { WizardSteps } from "@/components/ui/wizard-steps";
import { DocumentsStepForm } from "@/components/forms/documents-step-form";
import { ForeignerStepForm } from "@/components/forms/foreigner-step-form";
import { StayStepForm } from "@/components/forms/stay-step-form";
import { emptyNotificationForm } from "@/lib/notification-form";

const meta: Meta = {
  title: "Pages/SubmitNotification",
  parameters: {
    layout: "fullscreen",
  },
};

export default meta;
type Story = StoryObj;

const regionNames = new Intl.DisplayNames("ru", { type: "region" });
const citizenshipOptions = ["AM", "BY", "KG", "KZ", "TJ", "UA", "UZ"]
  .map((code) => ({
    value: code,
    label: regionNames.of(code) ?? code,
  }))
  .sort((a, b) => a.label.localeCompare(b.label, "ru"));

const docTypes = [
  { value: "passport", label: "Паспорт" },
  { value: "migration_card", label: "Миграционная карта" },
  { value: "other", label: "Иной документ" },
];

const files = [
  {
    id: "f1",
    name: "passport-smirnov.pdf",
    size: 2_100_000,
    docType: "passport",
  },
  {
    id: "f2",
    name: "migration_card_scan.jpg",
    size: 850_000,
    docType: "migration_card",
  },
];

const summaryItems = [
  { label: "Фамилия", value: "Смирнов" },
  { label: "Имя", value: "Иван" },
  { label: "Гражданство", value: "Беларусь" },
  { label: "Категория", value: "Общий случай" },
  { label: "Дата въезда", value: "1 декабря 2026" },
  { label: "Дата прибытия", value: "5 декабря 2026" },
  {
    label: "Адрес помещения",
    value: "г. Екатеринбург, ул. Ленина, д. 51, кв. 12",
  },
];

const deadline = {
  deadlineDate: "2027-03-01",
  days: 90,
  base: "entry_date" as const,
};

function WizardShell({
  current,
  children,
}: {
  current: number;
  children: React.ReactNode;
}) {
  return (
    <div className="min-h-screen bg-background">
      <Header user={{ name: "Смирнова Анна" }} />
      <main className="mx-auto flex max-w-3xl flex-col gap-6 px-6 py-8">
        <div className="rounded-2xl bg-white px-8 py-5 shadow-sm">
          <WizardSteps
            steps={["Иностранец", "Пребывание", "Документы"]}
            current={current}
            onStepClick={() => {}}
          />
        </div>
        <div className="rounded-2xl bg-white p-8 shadow-sm">{children}</div>
      </main>
    </div>
  );
}

export const Step1: Story = {
  render: () => (
    <WizardShell current={0}>
      <h2 className="mb-6 text-lg font-semibold text-foreground">
        Данные иностранного гражданина
      </h2>
      <ForeignerStepForm
        value={{
          lastName: "Смирнов",
          firstName: "Иван",
          birthDate: "1990-04-12",
          citizenship: "BY",
          category: "regular",
          familyMember: false,
          wasRegistered: true,
          placeChanged: true,
        }}
        onChange={() => {}}
        citizenshipOptions={citizenshipOptions}
        onNext={() => {}}
      />
    </WizardShell>
  ),
};

export const Step2: Story = {
  render: () => (
    <WizardShell current={1}>
      <h2 className="mb-6 text-lg font-semibold text-foreground">
        Место пребывания
      </h2>
      <StayStepForm
        value={{
          address: "г. Екатеринбург, ул. Ленина, д. 51, кв. 12",
          entryDate: "2026-12-01",
          arrivalDate: "2026-12-05",
        }}
        onChange={() => {}}
        onBack={() => {}}
        onNext={() => {}}
      />
    </WizardShell>
  ),
};

export const Step3: Story = {
  render: () => (
    <WizardShell current={2}>
      <h2 className="mb-6 text-lg font-semibold text-foreground">
        Документы и отправка
      </h2>
      <DocumentsStepForm
        deadline={deadline}
        files={files}
        docTypes={docTypes}
        summaryItems={summaryItems}
        onDocTypeChange={() => {}}
        onRemove={() => {}}
        onBack={() => {}}
        onSubmit={() => {}}
      />
    </WizardShell>
  ),
};

export const Resubmission: Story = {
  render: () => (
    <div className="min-h-screen bg-background">
      <Header user={{ name: "Смирнова Анна" }} />
      <main className="mx-auto flex max-w-3xl flex-col gap-6 px-6 py-8">
        <NoticeBanner
          tone="warning"
          title="Госслужащий вернул заявление на доработку"
          description="Не читается разворот паспорта. Приложите более качественный скан."
        />
        <div className="rounded-2xl bg-white px-8 py-5 shadow-sm">
          <WizardSteps
            steps={["Иностранец", "Пребывание", "Документы"]}
            current={2}
            onStepClick={() => {}}
          />
        </div>
        <div className="rounded-2xl bg-white p-8 shadow-sm">
          <h2 className="mb-6 text-lg font-semibold text-foreground">
            Документы и отправка
          </h2>
          <DocumentsStepForm
            deadline={deadline}
            files={files}
            docTypes={docTypes}
            summaryItems={summaryItems}
            existingDocuments={[
              { id: 12, name: "Паспорт", uploadedAt: "2026-12-21" },
              { id: 13, name: "Миграционная карта", uploadedAt: "2026-12-21" },
            ]}
            submitLabel="Отправить исправленное"
            onDocTypeChange={() => {}}
            onRemove={() => {}}
            onBack={() => {}}
            onSubmit={() => {}}
          />
        </div>
      </main>
    </div>
  ),
};

export const Empty: Story = {
  render: () => (
    <WizardShell current={0}>
      <h2 className="mb-6 text-lg font-semibold text-foreground">
        Данные иностранного гражданина
      </h2>
      <ForeignerStepForm
        value={emptyNotificationForm}
        onChange={() => {}}
        citizenshipOptions={citizenshipOptions}
        onNext={() => {}}
      />
    </WizardShell>
  ),
};
