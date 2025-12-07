import './globals.css';

export const metadata = {
  title: 'Sujeeth Koram - Official Website (Totally Not Trash)',
  description: 'The most professional and aesthetically pleasing website ever created.',
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
