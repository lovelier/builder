import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import Container from "../components/container";
import { Button } from "@/components/ui/button";

interface Plan {
  name: string;
  price: number;
  period: string;
  description: string;
  buttonText: string;
  buttonStyle: "primary" | "outline";
  featureTitle: string;
  features: string[] | Record<string, string[]>;
}

const builderPlanlist: Record<string, Plan> = {
  starter: {
    name: "Starter Team",
    price: 0,
    period: "Free",
    description: "",
    buttonText: "Select plan",
    buttonStyle: "outline",
    featureTitle: "Features:",
    features: [
      "Figma editor",
      "3 collaborative design files",
      "Unlimited personal drafts",
      "Basic file inspection",
    ],
  },
  pro: {
    name: "Professional Team",
    price: 15,
    period: "full seat/mo",
    description: "Save 20% when billed annually",
    buttonText: "Select plan",
    buttonStyle: "primary",
    featureTitle: "Everything in Starter, plus:",
    features: {
      Design: [
        "Unlimited Figma files",
        "Team libraries",
        "Advanced prototyping",
      ],
      "Dev Mode": [
        "View annotations",
        "Advanced inspection",
        "VS Code extension",
      ],
      Admin: ["Unlimited version history", "Shared and private projects"],
    },
  },
  teams: {
    name: "Organization",
    price: 45,
    period: "full seat/mo",
    description: "Billed annually",
    buttonText: "Select plan",
    buttonStyle: "primary",
    featureTitle: "Everything in Professional, plus:",
    features: {
      Design: [
        "Org-wide libraries",
        "Design system analytics",
        "Branching and merging",
      ],
      "Dev Mode": ["Private plugins"],
      Admin: [
        "Centralized file management",
        "Unified admin and billing",
        "Single sign-on",
      ],
    },
  },
  enterprise: {
    name: "Enterprise",
    price: 75,
    period: "full seat/mo",
    description: "Billed annually",
    buttonText: "Contact sales",
    buttonStyle: "primary",
    featureTitle: "Everything in Organization, plus:",
    features: {
      Design: [
        "Advanced design system theming",
        "Sync variables to code via REST API",
        "Default libraries by workspace",
      ],
      "Dev Mode": ["Set default code language", "Pin and auto-run plugins"],
      Admin: [
        "Dedicated workspaces for teams",
        "Guest access controls",
        "Seat management via SCIM",
        "Idle session timeout",
        "Advanced link sharing controls",
      ],
    },
  },
};

const aiPlanlist: Record<string, Plan> = {
  starter: {
    name: "Starter",
    price: 0,
    period: "Free",
    description: "",
    buttonText: "Select plan",
    buttonStyle: "outline",
    featureTitle: "Features:",
    features: [
      "3 collaborative FigJam files",
      "Unlimited personal drafts",
      "Basic file inspection",
      "Plugins and templates",
      "Mobile app",
      "Music player",
      "Ready-made templates",
    ],
  },
  pro: {
    name: "Professional",
    price: 5,
    period: "full seat/mo",
    description: "Save 20% when billed annually",
    buttonText: "Select plan",
    buttonStyle: "primary",
    featureTitle: "Everything in Starter, plus:",
    features: [
      "Unlimited FigJam files",
      "Open sessions",
      "Sharing permissions",
      "Team libraries",
      "Audio conversations",
      "Voting",
    ],
  },
  teams: {
    name: "Organization",
    price: 5,
    period: "full seat/mo",
    description: "Billed annually",
    buttonText: "Select plan",
    buttonStyle: "primary",
    featureTitle: "Everything in Professional, plus:",
    features: [
      "Org-wide libraries",
      "Centralized content management",
      "Custom templates",
      "Custom color palettes",
      "Unified admin and billing",
      "Private plugins and widgets",
      "Single sign-on",
    ],
  },
  enterprise: {
    name: "Enterprise",
    price: 5,
    period: "full seat/mo",
    description: "Billed annually",
    buttonText: "Contact sales",
    buttonStyle: "primary",
    featureTitle: "Everything in Organization, plus:",
    features: [
      "Dedicated workspaces",
      "Advanced design systems",
      "Guest access controls",
      "Role setting via SCIM",
      "Idle session timeout",
      "Enforced password links",
      "Onboarding and account support",
      "Expiring public links",
    ],
  },
};

// import checkmark from "/media/compare-checkmark.svg";

const FeatureList: React.FC<{
  features: string[];
  children?: React.ReactNode;
}> = ({ features, children }) => {
  return (
    <>
      {children}
      <ul className="not-last:mb-6 text-sm/relaxed font-light">
        {features.map((value, index) => {
          return (
            <li
              key={index}
              className="mb-0.5 bg-[url(/media/compare-checkmark.svg)] bg-no-repeat bg-left px-5"
            >
              {value}
            </li>
          );
        })}
      </ul>
    </>
  );
};

const PlanCard: React.FC<{ plan: Plan }> = ({ plan }) => {
  return (
    <div className="flex flex-col border border-foreground rounded-2xl p-6">
      <div className="flex flex-col min-h-42">
        <div>{plan.name}</div>
        <div className="py-6">
          <div className="text-3xl mb-3">
            {plan.price > 0 ? (
              <>
                <p>
                  ${plan.price}
                  <span className="text-sm">/{plan.period}</span>
                </p>
              </>
            ) : (
              <p>{plan.period}</p>
            )}
          </div>
          <div className="text-sm">{plan.description}</div>
        </div>
      </div>
      <div className="flex flex-col justify-stretch items-stretch min-h-30">
        <Button
          variant={plan.buttonStyle == "outline" ? "outline" : "default"}
          className="h-10 cursor-pointer"
        >
          {plan.buttonText}
        </Button>
        {/* <div className="text-center text-sm mt-3">123</div> */}
      </div>
      <div className="flex flex-col px-2">
        <div className="text-sm mb-3">{plan.featureTitle}</div>
        <div>
          {Array.isArray(plan.features) ? (
            <FeatureList features={plan.features} />
          ) : (
            Object.entries(plan.features).map(([key, values]) => {
              return (
                <FeatureList features={values} key={key}>
                  {key && <h3 className="text-xl">{key}</h3>}
                </FeatureList>
              );
            })
          )}
        </div>
      </div>
    </div>
  );
};

const SectionPricing: React.FC = () => {
  return (
    <section className="bg-background py-15">
      <Container>
        <h1 className="text-6xl mb-12">Choose the right plan for your team</h1>
        <Tabs defaultValue="builder" className="p">
          <div className="sticky top-20 bg-background py-3 flex flex-row justify-between items-end">
            <div>
              <TabsList className="h-18 border border-foreground bg-background rounded-2xl gap-0.5">
                {[
                  { text: "App Builder", value: "builder" },
                  { text: "Agent Builder", value: "ai" },
                ].map((value, index) => {
                  return (
                    <TabsTrigger
                      key={index}
                      value={value.value}
                      className="h-16 text-foreground data-[state=active]:bg-foreground data-[state=active]:text-background rounded-2xl px-4 text-xl cursor-pointer"
                    >
                      {value.text}
                    </TabsTrigger>
                  );
                })}
                {/* <TabsTrigger
                  value="ai"
                  className="h-16 text-foreground data-[state=active]:bg-foreground data-[state=active]:text-background rounded-2xl px-4 text-xl cursor-pointer"
                >
                  Agent Builder
                </TabsTrigger> */}
              </TabsList>
            </div>
            <div className="text-sm">Prices in $ USD</div>
          </div>
          <SectionPlans />
          <SectionCompare />
        </Tabs>
      </Container>
    </section>
  );
};

const SectionPlans: React.FC = () => {
  return (
    <section>
      <TabsContent value="builder">
        <div className="grid grid-cols-4 gap-3">
          <PlanCard plan={builderPlanlist["starter"]} />
          <PlanCard plan={builderPlanlist["pro"]} />
          <PlanCard plan={builderPlanlist["teams"]} />
          <PlanCard plan={builderPlanlist["enterprise"]} />
        </div>
      </TabsContent>
      <TabsContent value="ai">
        <div className="grid grid-cols-4 gap-3">
          <PlanCard plan={aiPlanlist["starter"]} />
          <PlanCard plan={aiPlanlist["pro"]} />
          <PlanCard plan={aiPlanlist["teams"]} />
          <PlanCard plan={aiPlanlist["enterprise"]} />
        </div>
      </TabsContent>
    </section>
  );
};

const SectionCompare: React.FC = () => {
  return (
    <section className="h-[1000px] py-30">
      <TabsContent value="builder">
        <div className="grid grid-cols-4 gap-3">
          <PlanCard plan={builderPlanlist["starter"]} />
          <PlanCard plan={builderPlanlist["pro"]} />
          <PlanCard plan={builderPlanlist["teams"]} />
          <PlanCard plan={builderPlanlist["enterprise"]} />
        </div>
      </TabsContent>
      <TabsContent value="ai">
        <div className="grid grid-cols-4 gap-3">
          <PlanCard plan={aiPlanlist["starter"]} />
          <PlanCard plan={aiPlanlist["pro"]} />
          <PlanCard plan={aiPlanlist["teams"]} />
          <PlanCard plan={aiPlanlist["enterprise"]} />
        </div>
      </TabsContent>
    </section>
  );
};

const SectionFAQ: React.FC = () => {
  return <section className="h-[1000px]"></section>;
};

export default function PricingPage() {
  return (
    <main>
      <SectionPricing />
      <SectionFAQ />
    </main>
  );
}
