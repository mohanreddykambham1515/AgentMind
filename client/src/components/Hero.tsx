import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Mic, Type, Sparkles, Zap, Brain, Shield } from "lucide-react";
import heroImage from "@assets/generated_images/AI_neural_network_hero_background_0cbe07d4.png";

export interface HeroProps {
  onGetStarted: () => void;
}

export function Hero({ onGetStarted }: HeroProps) {
  const features = [
    {
      icon: Mic,
      title: "Voice Commands",
      description: "Speak naturally to execute tasks",
    },
    {
      icon: Type,
      title: "Text Input",
      description: "Type commands for precise control",
    },
    {
      icon: Zap,
      title: "Instant Execution",
      description: "Get results in real-time",
    },
    {
      icon: Brain,
      title: "AI-Powered",
      description: "Smart understanding of your intent",
    },
    {
      icon: Sparkles,
      title: "Multi-Step Tasks",
      description: "Handle complex workflows easily",
    },
    {
      icon: Shield,
      title: "Secure & Private",
      description: "Your data stays protected",
    },
  ];

  const examples = [
    "Open YouTube and play music",
    "Search for restaurants nearby",
    "Set a reminder for 3pm",
    "Analyze this data file",
  ];

  return (
    <div className="min-h-screen flex flex-col">
      <div
        className="relative flex-1 flex items-center justify-center bg-gradient-to-br from-primary/20 via-background to-chart-4/20 overflow-hidden"
        style={{
          backgroundImage: `url(${heroImage})`,
          backgroundSize: "cover",
          backgroundPosition: "center",
        }}
      >
        <div className="absolute inset-0 bg-gradient-to-b from-background/60 via-background/80 to-background" />
        
        <div className="relative z-10 max-w-6xl mx-auto px-6 py-24 text-center">
          <h1 className="text-5xl md:text-6xl font-bold mb-6" data-testid="text-hero-title">
            Your AI Agent Assistant
          </h1>
          <p className="text-xl md:text-2xl text-muted-foreground mb-12 max-w-3xl mx-auto">
            Execute tasks with voice or text commands. Open apps, control your browser, and get things done faster.
          </p>

          <div className="flex gap-4 justify-center mb-16">
            <Button
              size="lg"
              onClick={onGetStarted}
              className="text-lg px-8"
              data-testid="button-get-started"
            >
              Get Started
            </Button>
            <Button
              size="lg"
              variant="outline"
              className="text-lg px-8 bg-background/50 backdrop-blur-sm"
              data-testid="button-learn-more"
            >
              Learn More
            </Button>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 max-w-2xl mx-auto mb-16">
            <Card className="p-4 bg-card/50 backdrop-blur-sm hover-elevate">
              <h3 className="font-semibold mb-3 text-left">Try These Commands</h3>
              <div className="space-y-2">
                {examples.map((example, i) => (
                  <div
                    key={i}
                    className="text-sm text-left font-mono bg-muted/50 px-3 py-2 rounded"
                    data-testid={`text-example-${i}`}
                  >
                    "{example}"
                  </div>
                ))}
              </div>
            </Card>

            <Card className="p-4 bg-card/50 backdrop-blur-sm hover-elevate">
              <h3 className="font-semibold mb-3 text-left">Powered By</h3>
              <div className="space-y-3">
                <div className="flex items-center gap-3 text-left">
                  <div className="p-2 bg-primary/10 rounded">
                    <Brain className="h-4 w-4 text-primary" />
                  </div>
                  <div>
                    <div className="font-medium text-sm">GPT-4</div>
                    <div className="text-xs text-muted-foreground">Advanced AI model</div>
                  </div>
                </div>
                <div className="flex items-center gap-3 text-left">
                  <div className="p-2 bg-chart-2/10 rounded">
                    <Mic className="h-4 w-4 text-chart-2" />
                  </div>
                  <div>
                    <div className="font-medium text-sm">Web Speech API</div>
                    <div className="text-xs text-muted-foreground">Browser voice recognition</div>
                  </div>
                </div>
              </div>
            </Card>
          </div>

          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4 max-w-5xl mx-auto">
            {features.map((feature, i) => (
              <div
                key={i}
                className="flex flex-col items-center gap-2 p-4"
                data-testid={`feature-${i}`}
              >
                <div className="p-3 bg-primary/10 rounded-md">
                  <feature.icon className="h-6 w-6 text-primary" />
                </div>
                <h4 className="font-medium text-sm">{feature.title}</h4>
                <p className="text-xs text-muted-foreground text-center">
                  {feature.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
