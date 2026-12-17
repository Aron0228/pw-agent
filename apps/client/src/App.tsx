import {useEffect, useState} from 'react';
import {readApiHealth} from './api-health';

type Connection = 'checking' | 'available' | 'unavailable';

export function connectionLabel(connection: Connection) {
  const labels: Record<Connection, string> = {
    checking: 'Kapcsolat ellenőrzése…',
    available: 'Az API elérhető.',
    unavailable: 'Az API jelenleg nem érhető el.',
  };
  return labels[connection];
}

export function App() {
  const [connection, setConnection] = useState<Connection>('checking');

  useEffect(() => {
    const controller = new AbortController();
    void readApiHealth(controller.signal).then(
      available => {
        if (!controller.signal.aborted) {
          setConnection(available ? 'available' : 'unavailable');
        }
      },
      () => {
        if (!controller.signal.aborted) setConnection('unavailable');
      },
    );
    return () => controller.abort();
  }, []);

  return (
    <main>
      <h1>Hiteligénylési asszisztens</h1>
      <div className="workspace">
        <section aria-labelledby="workspace-title">
          <h2 id="workspace-title">Böngésző</h2>
        </section>
        <section aria-labelledby="chat-title">
          <h2 id="chat-title">Beszélgetés</h2>
          <p role="status">{connectionLabel(connection)}</p>
        </section>
      </div>
    </main>
  );
}
