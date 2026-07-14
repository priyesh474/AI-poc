import { useState } from "react";
import Header from "./components/Header/Header";
import CodeEditor from "./components/CodeEditor/CodeEditor";
import ResultsPanel from "./components/ResultsPanel/ResultsPanel";
import { useCodeReview } from "./hooks/useCodeReview";
import "./App.css";

export default function App() {
  const [language, setLanguage] = useState("JavaScript");
  const [code, setCode] = useState("");
  const { loading, error, result, runReview } = useCodeReview();

  return (
    <div className="app">
      <Header language={language} onLanguageChange={setLanguage} />

      <main className="app__grid">
        <CodeEditor
          code={code}
          onCodeChange={setCode}
          language={language}
          loading={loading}
          error={error}
          onReview={() => runReview(code, language)}
        />
        <ResultsPanel loading={loading} result={result} />
      </main>
    </div>
  );
}
