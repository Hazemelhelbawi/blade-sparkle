import React from "react";
import { useNavigate } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { ArrowRight } from "lucide-react";
import { useApp } from "@/contexts/AppContext";

const Home: React.FC = () => {
  const navigate = useNavigate();
  const { t } = useApp();

  return (
    <div className="container mx-auto px-4 py-16 md:py-24">
      <div className="max-w-4xl mx-auto text-center space-y-8 animate-fade-in">
        <h1 className="text-4xl md:text-6xl font-bold text-foreground tracking-tight">
          {t("welcome")}
        </h1>

        <p className="text-lg md:text-xl text-muted-foreground max-w-2xl mx-auto">
          {t("welcomeDescription")}
        </p>

        <div className="pt-4">
          <Button
            size="lg"
            onClick={() => navigate("/users")}
            className="group relative overflow-hidden"
          >
            {t("getStarted")}
            <ArrowRight className="ml-2 h-5 w-5 transition-transform group-hover:translate-x-1" />
          </Button>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 pt-12">
          {[
            {
              title: "Responsive Design",
              desc: "Works perfectly on all devices",
            },
            { title: "Dark Mode", desc: "Built-in theme switching" },
            {
              title: "Keyboard Shortcuts",
              desc: "Navigate efficiently with Alt keys",
            },
          ].map((feature, i) => (
            <div
              key={i}
              className="p-6 rounded-lg bg-card border border-border hover:border-primary transition-all duration-200 hover:shadow-lg"
              style={{ animationDelay: `${i * 100}ms` }}
            >
              <h3 className="font-semibold text-foreground mb-2">
                {feature.title}
              </h3>
              <p className="text-sm text-muted-foreground">{feature.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default Home;
