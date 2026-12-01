import { view } from '@forge/bridge';

export function App() {
  return (
    <main>
      <h1>A modal dialog</h1>
      <p>
        The page that opened this dialog receives the payload passed to
        view.close() in its onClose callback.
      </p>
      <button type="button" onClick={() => view.close({ closedBy: 'button' })}>
        Close
      </button>
    </main>
  );
}

export default App;
