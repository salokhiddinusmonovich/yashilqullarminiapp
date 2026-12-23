import { render } from "preact";
import App from "./App";
import { applyTheme, detectLite, initTelegram } from "./tg";
import "./fonts/onest.css";
import "./styles.css";
import { getSeason } from "./season";

document.documentElement.dataset.season = getSeason();

initTelegram();
applyTheme();
detectLite();
render(<App />, document.getElementById("root")!);
