import type { Meta, StoryObj } from "@storybook/react-vite";
import { StatusBadge, type PortalStatus } from "./status-badge";
import { Card } from "./card";

const meta: Meta<typeof StatusBadge> = {
  title: "UI/StatusBadge",
  component: StatusBadge,
};

export default meta;
type Story = StoryObj<typeof StatusBadge>;

const all: PortalStatus[] = [
  "draft",
  "sent",
  "under_review",
  "under_revision",
  "registered",
  "rejected",
];

export const All: Story = {
  render: () => (
    <Card className="flex w-96 flex-col items-start gap-3 p-6">
      {all.map((status) => (
        <div key={status} className="flex w-full items-center justify-between">
          <span className="text-sm text-muted-foreground">{status}</span>
          <StatusBadge status={status} />
        </div>
      ))}
    </Card>
  ),
};

export const Single: Story = {
  args: { status: "registered" },
};
