import '../index.css';
import '../App.css';
import App from '../App';
import Providers from './providers';

export const metadata = {
  title: 'Diabetes Clinic Management',
  description: 'Patient records, clinical assessments, and appointments for the diabetes clinic.',
  robots: { index: false, follow: false },
};

export default function RootLayout({ children }) {
  return (
    <html lang="en" className="dark">
      <body>
        <Providers><App>{children}</App></Providers>
      </body>
    </html>
  );
}
