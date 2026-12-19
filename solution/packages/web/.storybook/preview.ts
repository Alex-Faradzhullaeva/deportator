import "../src/index.css";
import type { Preview } from "@storybook/react-vite";

const preview: Preview = {
  parameters: {
    layout: "centered",
    backgrounds: {
      options: {
        portal: { value: "#edf1fa" },
        card: { value: "#ffffff" },
      },
    },
    defaultBackground: "portal",
  },
};

export default preview;
