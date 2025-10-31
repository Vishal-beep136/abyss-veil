import type { Metadata } from "next";
import { Cinzel, Creepster, Tilt_Prism } from "next/font/google";
import "./globals.css";
import { BgmAudioProvider } from "@/context/BgmAudioContext";
import BgmMusicToggle from "@/components/BgmToggle";
import { NameProvider } from "@/context/NameProviderContext";

const cinzel = Cinzel({
  variable: "--font-cinzel",
  subsets: ["latin"],
  weight: ["400", "600", "700"],
});

const creepster = Creepster({
  variable: "--font-creepster",
  subsets: ["latin"],
  weight: ["400"],
});

const tiltPrism = Tilt_Prism({
  variable: "--font-tilt-prism",
  subsets: ["latin"],
  weight: ["400"],
});

export const metadata: Metadata = {
  title: "AbyssVeil - Peer Beyond the Mortal World",
  description:
    "Discover your true identity in the underworld. Uncover your origin, aura, clan, and sigil.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body
        className={`${cinzel.variable} ${creepster.variable} ${tiltPrism.variable} antialiased`}
      >
        <BgmAudioProvider>
          <BgmMusicToggle />
          <NameProvider>{children}</NameProvider>
        </BgmAudioProvider>
      </body>
    </html>
  );
}
