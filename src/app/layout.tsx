import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Backprop Playground",
  description:
    "An interactive backpropagation calculator built for an AI & Robotics course at the University of Baghdad. Visualize forward propagation, loss calculation, and gradient descent in real time.",
  keywords: [
    "Backpropagation Calculator",
    "University of Baghdad",
    "University of Baghdad Backprop Playground",
    "Backprop Playground",
    "Neural Network Visualizer",
  ],
  authors: [{ name: "Muntadher Ahmed" }],
  creator: "Muntadher Ahmed",
  publisher: "Muntadher Ahmed",
  formatDetection: {
    email: false,
    address: false,
    telephone: false,
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-video-preview": -1,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },
  icons: {
    icon: "/favicon.svg",
    apple: "/favicon.svg",
    other: {
      rel: "icon",
      url: "/favicon.svg",
    },
  },
  manifest: "/site.webmanifest",
  alternates: {
    canonical: "https://backprop-playground.vercel.app/",
    languages: {
      "en-US": "https://backprop-playground.vercel.app/",
    },
  },
  category: "technology",
  openGraph: {
    type: "website",
    locale: "en_US",
    url: "https://backprop-playground.vercel.app/",
    title: "Backprop Playground",
    description:
      "An interactive backpropagation calculator built for an AI & Robotics course at the University of Baghdad. Visualize forward propagation, loss calculation, and gradient descent in real time.",
    siteName: "Backprop Playground",
  },
  twitter: {
    card: "summary",
    title: "Backprop Playground | Backpropagation Calculator",
    description:
      "An interactive backpropagation calculator built for an AI & Robotics course at the University of Baghdad. Visualize forward propagation, loss calculation, and gradient descent in real time.",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "SoftwareApplication",
    name: "Backprop Playground",
    alternateName: "Backpropagation Calculator",
    url: "https://backprop-playground.vercel.app/",
    description:
      "An interactive backpropagation calculator built for an AI & Robotics course at the University of Baghdad. Visualize forward propagation, loss calculation, and gradient descent in real time.",
    applicationCategory: "EducationalApplication",
    operatingSystem: "Web",
    author: {
      "@type": "Person",
      name: "Muntadher Ahmed",
      url: "https://muntadher-ahmed.vercel.app/",
      sameAs: [
        "https://github.com/Eng-Muntadher",
        "https://www.linkedin.com/in/muntadher-ahmed-4577b6333",
        "https://youtube.com/@montadherahmed340",
      ],
      alumniOf: {
        "@type": "Organization",
        name: "University of Baghdad, Iraq",
      },
    },
    about: [
      "Backpropagation",
      "Neural Networks",
      "Gradient Descent",
      "Forward Propagation",
      "Loss Function",
      "Mean Squared Error",
      "Sigmoid Activation",
      "AI Education",
    ],
    inLanguage: "en-US",
    isAccessibleForFree: true,
    educationalUse: "Teaching",
    audience: {
      "@type": "EducationalAudience",
      educationalRole: "student",
    },
  };

  const websiteJsonLd = {
    "@context": "https://schema.org",
    "@type": "WebSite",
    name: "Backprop Playground",
    url: "https://backprop-playground.vercel.app/",
    description:
      "An interactive backpropagation calculator built for an AI & Robotics course at the University of Baghdad.",
    author: {
      "@type": "Person",
      name: "Muntadher Ahmed",
    },
    inLanguage: "en-US",
  };

  return (
    <html lang="en">
      <head>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(websiteJsonLd) }}
        />
      </head>

      <body>{children}</body>
    </html>
  );
}
