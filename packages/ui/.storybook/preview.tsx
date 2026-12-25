import "@taskflow/design-system/font.css";
import type { Preview } from "@storybook/react-vite";
import "./preview.css";

document.documentElement.lang = "fa";
document.documentElement.dir = "rtl";
const preview: Preview = {
  tags: ["autodocs"],
  parameters: { layout: "padded", a11y: { test: "error" } },
  decorators: [
    (Story) => (
      <div dir="rtl" lang="fa" className="tf-example">
        <Story />
      </div>
    ),
  ],
};
export default preview;
