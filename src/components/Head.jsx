import { Nav } from "./Nav";

export function Head(props) {

  return (
    <header>
      <div class="header">
        <h1 onClick={props.openHome}>
          Música
          <br />
          Visual
        </h1>
        <ul class="nav__langs">
          <li>
            <button
              type="button"
              class={`nav__lang ${props.alang() === "es" ? "nav__lang--active" : ""}`}
              onClick={() => props.slang("es")}
            >
              Es
            </button>
          </li>
          <li>
            <button
              type="button"
              class={`nav__lang ${props.alang() === "pt" ? "nav__lang--active" : ""}`}
              onClick={() => props.slang("pt")}
            >
              Pt
            </button>
          </li>
          <li>
            <button
              type="button"
              class={`nav__lang ${props.alang() === "fr" ? "nav__lang--active" : ""}`}
              onClick={() => props.slang("fr")}
            >
              Fr
            </button>
          </li>
          <li>
            <button
              type="button"
              class={`nav__lang ${props.alang() === "en" ? "nav__lang--active" : ""}`}
              onClick={() => props.slang("en")}
            >
              En
            </button>
          </li>
        </ul>
      </div>
      <Nav openCC={props.openCC} openVisuals={props.openVisuals} />
    </header>
  );
}
