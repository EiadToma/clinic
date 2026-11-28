'use client';

import Header from './Components/Header';
import Nav from './Components/Nav';
import SecertariaNav from './Components/Secertaria/SecertariaNav';

export default function App({ children }) {
  return (
    <>
      <a href="#main-content" className="skip-link">Skip to content</a>
      <Header />
      <Nav />
      <SecertariaNav />
      <main id="main-content" className="App app-main">{children}</main>
    </>
  );
}
