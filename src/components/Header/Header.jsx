import { ClipboardList } from "lucide-react";
import { LANGUAGES } from "../../constants";
import "./Header.css";

export default function Header({ language, onLanguageChange }) {
  return (
    <header className="header">
      <div className="header__brand">
        <div className="header__logo">
          <ClipboardList size={20} color="var(--color-amber)" />
        </div>
        <div>
          <div className="header__title">Second Read</div>
          <div className="header__subtitle">A senior review before you open the PR</div>
        </div>
      </div>

      <div className="header__language">
        <label htmlFor="language-select" className="header__label">
          Language
        </label>
        <select
          id="language-select"
          className="header__select"
          value={language}
          onChange={(e) => onLanguageChange(e.target.value)}
        >
          {LANGUAGES.map((lang) => (
            <option key={lang} value={lang}>
              {lang}
            </option>
          ))}
        </select>
      </div>
    </header>
  );
}
