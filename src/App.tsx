import { WaOption } from '@campo-design/react/option';
import { WaSelect } from '@campo-design/react/select';
import { useEffect, useState } from 'react';
import { experiments } from './experiments';

/** The part of the address after #/, such as "notification-settings". */
const nameInAddress = () => window.location.hash.replace(/^#\/?/, '');

export function App() {
  const [name, setName] = useState(nameInAddress);
  const [theme, setTheme] = useState('system');

  useEffect(() => {
    const onChange = () => {
      setName(nameInAddress());
      window.scrollTo(0, 0);
    };
    window.addEventListener('hashchange', onChange);
    return () => window.removeEventListener('hashchange', onChange);
  }, []);

  // With no data-theme, Campo follows the operating system.
  useEffect(() => {
    if (theme === 'system') document.documentElement.removeAttribute('data-theme');
    else document.documentElement.setAttribute('data-theme', theme);
  }, [theme]);

  const experiment = experiments.find((item) => item.name === name);

  useEffect(() => {
    document.title = experiment ? `${experiment.title}, Prova` : 'Prova';
  }, [experiment]);

  return (
    <>
      <header className="shell-header campo-page-grid">
        <div className="shell-bar">
          <nav aria-label="Prova">
            <a href="#/" aria-current={experiment ? undefined : 'page'}>All experiments</a>
          </nav>
          <WaSelect
            className="shell-theme"
            label="Theme"
            value={theme}
            onChange={(event) => setTheme(String(event.currentTarget.value))}
          >
            <WaOption value="system">Same as system</WaOption>
            <WaOption value="light">Light</WaOption>
            <WaOption value="dark">Dark</WaOption>
            <WaOption value="white">White</WaOption>
          </WaSelect>
        </div>
      </header>
      <main className="shell-main campo-page-grid">
        {experiment ? <experiment.Page /> : <Home missing={name !== ''} />}
      </main>
    </>
  );
}

function Home({ missing }: { missing: boolean }) {
  return (
    <div className="stack">
      <h1>Prova</h1>
      <p className="campo-text-lead">Experiments with the published Campo design system.</p>
      {missing && <p>There is no experiment at this address. These are the ones there are:</p>}
      <ul className="experiment-list">
        {experiments.map((item) => (
          <li key={item.name}>
            <h2 className="campo-text-heading-sm"><a href={`#/${item.name}`}>{item.title}</a></h2>
            <p>{item.question}</p>
          </li>
        ))}
      </ul>
    </div>
  );
}
