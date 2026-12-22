import "../src/index.css";
import type { Preview } from "@storybook/react-vite";

const preview: Preview = {
  parameters: {
    layout: "centered",
    backgrounds: {
      default: "card",
      options: {
        card: { value: "#ffffff" },
        portal: { value: "#edf1fa" },
      },
    },
  },
};

export default preview;
