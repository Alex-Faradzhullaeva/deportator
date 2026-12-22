import type { Meta, StoryObj } from "@storybook/react-vite";
import { StayStepForm } from "./stay-step-form";

const meta: Meta<typeof StayStepForm> = {
  title: "Forms/StayStepForm",
  component: StayStepForm,
};

export default meta;
type Story = StoryObj<typeof StayStepForm>;

export const Filled: Story = {
  args: {
    value: {
      address: "г. Екатеринбург, ул. Ленина, д. 51, кв. 12",
      entryDate: "2026-12-01",
      arrivalDate: "2026-12-05",
    },
    onChange: () => {},
    onBack: () => {},
    onNext: () => {},
  },
};

export const Invalid: Story = {
  args: {
    value: {
      address: "",
      entryDate: "",
      arrivalDate: "",
    },
    onChange: () => {},
    errors: {
      address: "Укажите адрес жилого помещения",
      arrivalDate: "Дата вселения не может быть раньше даты въезда",
    },
    onBack: () => {},
    onNext: () => {},
  },
};
