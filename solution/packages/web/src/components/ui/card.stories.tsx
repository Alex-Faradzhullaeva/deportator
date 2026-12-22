import type { Meta, StoryObj } from "@storybook/react-vite";
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "./card";
import { Button } from "./button";
import { StatusBadge } from "./status-badge";

const meta: Meta<typeof Card> = {
  title: "UI/Card",
  component: Card,
};

export default meta;
type Story = StoryObj<typeof Card>;

export const ServiceCard: Story = {
  render: () => (
    <Card className="w-96">
      <CardHeader>
        <CardTitle>Постановка на миграционный учёт</CardTitle>
        <CardDescription>
          Уведомление в УМВД о прибытии иностранного гражданина по месту
          пребывания
        </CardDescription>
      </CardHeader>
      <CardContent>
        <StatusBadge status="under_review" />
      </CardContent>
      <CardFooter>
        <Button className="w-full">Подать уведомление</Button>
      </CardFooter>
    </Card>
  ),
};

export const Plain: Story = {
  render: () => (
    <Card className="w-96 p-6">
      <p className="text-sm text-muted-foreground">Простая белая карточка</p>
    </Card>
  ),
};
