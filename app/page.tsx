import Image from "next/image";
import { AnimatedGradientText } from "@/components/ui/animated-gradient-text";

export default function Home() {
  return (
    <div className="flex min-h-screen items-start justify-center bg-zinc-50 font-sans dark:bg-black">
      <AnimatedGradientText>
        Hello World!
      </AnimatedGradientText>
    </div>
  );
}
