import "./globals.css";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import NavBarComponent from "@/components/ui/mail/NavBarComponent";

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en">
      <head>
        <meta charSet="UTF-8" />
        <meta name="viewport" content="width=device-width, initial-scale=1.0" />
        <meta name="description" content="Iruap Web Hosting Service" />
        <link rel="icon" href="/images/logo.png" type="image/png" />
      </head>
      <body className="h-max w-screen">
        <Header />
        <div className="h-max w-screen flex">
          <NavBarComponent />
          {children}
        </div>
        <Footer />
      </body>
    </html>
  );
}
