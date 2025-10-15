import { useLocation } from "wouter";
import { Hero } from "@/components/Hero";

export default function Home() {
  const [, setLocation] = useLocation();

  const handleGetStarted = () => {
    setLocation("/chat");
  };

  return <Hero onGetStarted={handleGetStarted} />;
}
