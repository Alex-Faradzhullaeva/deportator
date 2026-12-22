import type { Meta, StoryObj } from "@storybook/react-vite";
import { ForeignerStepForm } from "./foreigner-step-form";

const meta: Meta<typeof ForeignerStepForm> = {
  title: "Forms/ForeignerStepForm",
  component: ForeignerStepForm,
};

export default meta;
type Story = StoryObj<typeof ForeignerStepForm>;

const regionNames = new Intl.DisplayNames("ru", { type: "region" });
const citizenshipOptions = ["AM", "BY", "KG", "KZ", "TJ", "UA", "UZ"]
  .map((code) => ({
    value: code,
    label: regionNames.of(code) ?? code,
  }))
  .sort((a, b) => a.label.localeCompare(b.label, "ru"));

export const Filled: Story = {
  args: {
    value: {
      lastName: "Смирнов",
      firstName: "Иван",
      birthDate: "1990-04-12",
      citizenship: "BY",
      category: "regular",
      familyMember: false,
      wasRegistered: true,
      placeChanged: true,
    },
    onChange: () => {},
    citizenshipOptions,
    onNext: () => {},
  },
};

export const HqsFamily: Story = {
  args: {
    ...Filled.args,
    value: {
      lastName: "Каримов",
      firstName: "Азиз",
      birthDate: "1985-09-03",
      citizenship: "UZ",
      category: "hqs",
      familyMember: true,
      wasRegistered: false,
      placeChanged: false,
    },
  },
};

export const Invalid: Story = {
  args: {
    ...Filled.args,
    value: {
      lastName: "",
      firstName: "",
      birthDate: "",
      citizenship: "",
      category: "regular",
      familyMember: false,
      wasRegistered: false,
      placeChanged: false,
    },
    errors: {
      lastName: "Укажите фамилию иностранца",
      birthDate: "Укажите дату рождения",
      citizenship: "Выберите страну гражданства",
    },
  },
};
