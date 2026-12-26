import { renderToString } from "react-dom/server";
import { StaticRouter } from "react-router";
import App from "./App";
import { navigation } from "./data/business";
export { origin, canPublish } from "./Metadata";
export const paths = navigation.map((p) => p.path);
export function render(path: string) {
  return renderToString(
    <StaticRouter location={path}>
      <App />
    </StaticRouter>,
  );
}
