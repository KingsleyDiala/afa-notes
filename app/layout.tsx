<<<<<<< HEAD
<<<<<<< HEAD
import "../public/styles/globals.css";
import "../public/fonts/inter/inter.css";
import type { Metadata } from "next";
import Providers from "./Providers";

export const metadata: Metadata = {
  title: "AFA Notes",
  description: "Keep your organization in the loop.",
};
=======
"use client"
import '../public/styles/globals.css'
=======
import "../public/styles/globals.css";
>>>>>>> 6dadd56 (Styling: Add fixed Headers)
import "../public/fonts/inter/inter.css";
import type { Metadata } from "next";
import AppLoadingSpinner from "@/components/General/AppLoadingSpinner";

<<<<<<< HEAD

const metadata: Metadata = {
  title: 'AFA Notes',
  description: 'Keep your organization in the loop.',
}
>>>>>>> 53cfcb3 (Refactored code for improved readability and)
=======
export const metadata: Metadata = {
  title: "AFA Notes",
  description: "Keep your organization in the loop.",
};
>>>>>>> 6dadd56 (Styling: Add fixed Headers)

export default function RootLayout({
  children,
}: {
<<<<<<< HEAD
<<<<<<< HEAD
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body className="relative">
        <Providers>{children}</Providers>
      </body>
    </html>
  );
}
=======
  children: React.ReactNode
  }) {
  
  const [isLoading, setIsLoading] = useState<boolean>(true);

  useEffect(() => {
    const timeout = setTimeout(() => {
      setIsLoading(false);
    }, 300)

    return () => clearTimeout(timeout);
  }, []);

=======
  children: React.ReactNode;
}) {
>>>>>>> 6dadd56 (Styling: Add fixed Headers)
  return (
      <html lang="en">
        <body className="relative">
          <AppLoadingSpinner>{children}</AppLoadingSpinner>
        </body>
      </html>
  );
<<<<<<< HEAD
};

>>>>>>> 53cfcb3 (Refactored code for improved readability and)
=======
}
>>>>>>> 6dadd56 (Styling: Add fixed Headers)
