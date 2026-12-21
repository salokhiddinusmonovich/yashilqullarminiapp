import { render } from "preact";
import App from "./App";
import { initTelegram, applyTheme } from "./tg";
import "./styles.css";
import { getSeason } from "./season";

document.documentElement.dataset.season = getSeason();

initTelegram();
applyTheme();
render(<App />, document.getElementById("root")!);
