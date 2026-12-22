import type { Meta, StoryObj } from "@storybook/react-vite";
import { WizardSteps } from "./wizard-steps";

const meta: Meta<typeof WizardSteps> = {
  title: "UI/WizardSteps",
  component: WizardSteps,
};

export default meta;
type Story = StoryObj<typeof WizardSteps>;

const steps = ["Иностранец", "Пребывание", "Документы"];

export const First: Story = {
  args: { steps, current: 0 },
};

export const Middle: Story = {
  args: { steps, current: 1 },
};

export const Last: Story = {
  args: { steps, current: 2, onStepClick: () => {} },
};
