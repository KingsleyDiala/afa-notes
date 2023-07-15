
import '../styles/fonts/inter/inter.css'
import { MantineProvider } from '@mantine/core';

export default function Home() {
  return (
    <MantineProvider>
      <main>
        <h1>Hello World</h1>
      </main>
    </MantineProvider>
  );
}
