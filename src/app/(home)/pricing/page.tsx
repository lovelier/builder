"use client";

import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import Container from "../components/container";
import { Button } from "@/components/ui/button";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import { ChevronDownIcon } from "lucide-react";

type PlanKey = "starter" | "pro" | "team" | "enterprise";

interface Plan {
  name: string;
  price: number;
  period: string;
  description: string;
  buttonText: string;
  buttonStyle: "primary" | "outline";
  featureTitle: string;
  keyFeatures: string[] | Record<string, string[]>;
  // allFeatures: Record<string, Feature[]>;
}

interface Feature {
  title: string;
  description: string;
  isKey?: boolean;
  allows: Record<PlanKey, string | boolean>;
}

const builderComparePlans: Record<string, Feature[]> = {
  Design: [
    {
      title: "Version history",
      description: "1",
      allows: { starter: "30 days", pro: true, team: true, enterprise: true },
    },
    {
      title: "Figma Editor",
      description: "1",
      allows: { starter: true, pro: true, team: true, enterprise: true },
    },
    {
      title: "Advanced drawing tools",
      description: "1",
      allows: { starter: true, pro: true, team: true, enterprise: true },
    },
    {
      title: "Auto layout",
      description: "1",
      allows: { starter: true, pro: true, team: true, enterprise: true },
    },
    {
      title: "Plugins and widgets",
      description: "1",
      allows: { starter: true, pro: true, team: true, enterprise: true },
    },
    {
      title: "Unlimited file storage",
      description: "1",
      allows: { starter: true, pro: true, team: true, enterprise: true },
    },
    {
      title: "Cross platform",
      description: "1",
      allows: { starter: true, pro: true, team: true, enterprise: true },
    },
    {
      title: "Sketch import",
      description: "1",
      allows: { starter: true, pro: true, team: true, enterprise: true },
    },
    {
      title: "View properties and variables",
      description: "1",
      allows: { starter: true, pro: true, team: true, enterprise: true },
    },
    {
      title: "Basic codegen",
      description: "1",
      allows: { starter: true, pro: true, team: true, enterprise: true },
    },
  ],
  Collaboration: [
    {
      title: "Multiplayer",
      description: "1",
      allows: { starter: true, pro: true, team: true, enterprise: true },
    },
    {
      title: "Unlimited viewers",
      description: "1",
      allows: { starter: true, pro: true, team: true, enterprise: true },
    },
    {
      title: "Shareable links",
      description: "1",
      allows: { starter: true, pro: true, team: true, enterprise: true },
    },
    {
      title: "On-canvas commenting",
      description: "1",
      allows: { starter: true, pro: true, team: true, enterprise: true },
    },
    {
      title: "Observation mode",
      description: "1",
      allows: { starter: true, pro: true, team: true, enterprise: true },
    },
    {
      title: "Private projects",
      description: "1",
      allows: { starter: false, pro: true, team: true, enterprise: true },
    },
    {
      title: "Prototype sharing permissions",
      description: "1",
      allows: { starter: false, pro: true, team: true, enterprise: true },
    },
    {
      title: "Audio conversations",
      description: "1",
      allows: { starter: false, pro: true, team: true, enterprise: true },
    },
    {
      title: "Team and project transfer",
      description: "1",
      allows: { starter: false, pro: true, team: true, enterprise: true },
    },
    {
      title: "Unlimited teams",
      description: "1",
      allows: { starter: false, pro: false, team: true, enterprise: true },
    },
    {
      title: "Branching and merging",
      description: "1",
      allows: { starter: false, pro: false, team: true, enterprise: true },
    },
    {
      title: "Custom workspaces",
      description: "1",
      allows: { starter: false, pro: false, team: false, enterprise: true },
    },
  ],
  Prototyping: [
    {
      title: "Interactive prototypes",
      description: "1",
      allows: { starter: true, pro: true, team: true, enterprise: true },
    },
    {
      title: "Video in prototypes",
      description: "1",
      allows: {
        starter: "Choose video from the Figma Community",
        pro: "Upload your own videos",
        team: true,
        enterprise: true,
      },
    },
    {
      title: "Overlays",
      description: "1",
      allows: { starter: true, pro: true, team: true, enterprise: true },
    },
    {
      title: "Transitions",
      description: "1",
      allows: { starter: true, pro: true, team: true, enterprise: true },
    },
    {
      title: "Advanced animations",
      description: "1",
      allows: { starter: true, pro: true, team: true, enterprise: true },
    },
    {
      title: "Responsive prototyping viewer",
      description: "1",
      allows: { starter: true, pro: true, team: true, enterprise: true },
    },
    {
      title: "Set variable and variable mode",
      description: "1",
      allows: { starter: false, pro: true, team: true, enterprise: true },
    },
    {
      title: "Conditional logic",
      description: "1",
      allows: { starter: false, pro: true, team: true, enterprise: true },
    },
    {
      title: "Multiple actions",
      description: "1",
      allows: { starter: false, pro: true, team: true, enterprise: true },
    },
    {
      title: "Expressions",
      description: "1",
      allows: { starter: false, pro: true, team: true, enterprise: true },
    },
  ],
  "Design systems": [
    {
      title: "Variables",
      description: "1",
      allows: { starter: true, pro: true, team: true, enterprise: true },
    },
    {
      title: "Components",
      description: "1",
      allows: { starter: true, pro: true, team: true, enterprise: true },
    },
    {
      title: "Styles",
      description: "1",
      allows: { starter: true, pro: true, team: true, enterprise: true },
    },
    {
      title: "UI Kits",
      description: "1",
      allows: { starter: true, pro: true, team: true, enterprise: true },
    },
    {
      title: "Variable Modes",
      description: "1",
      allows: {
        starter: false,
        pro: "4 modes",
        team: "4 modes",
        enterprise: "40 modes",
      },
    },
    {
      title: "Team libraries",
      description: "1",
      allows: { starter: false, pro: true, team: true, enterprise: true },
    },
    {
      title: "Shared fonts",
      description: "1",
      allows: { starter: false, pro: false, team: true, enterprise: true },
    },
    {
      title: "Organization-wide design systems",
      description: "1",
      allows: { starter: false, pro: false, team: true, enterprise: true },
    },
    {
      title: "In-app Library Analytics",
      description: "1",
      allows: { starter: false, pro: false, team: true, enterprise: true },
    },
    {
      title: "Library Analytics API, in beta",
      description: "1",
      allows: { starter: false, pro: false, team: false, enterprise: true },
    },
    {
      title: "Default libraries by workspace",
      description: "1",
      allows: { starter: false, pro: false, team: false, enterprise: true },
    },
    {
      title: "REST API for variables",
      description: "1",
      allows: { starter: false, pro: false, team: false, enterprise: true },
    },
    {
      title: "Approved libraries",
      description: "1",
      allows: { starter: false, pro: false, team: false, enterprise: true },
    },
  ],
  "Dev Mode": [
    {
      title: "Advanced inspection",
      description: "1",
      allows: { starter: false, pro: true, team: true, enterprise: true },
    },
    {
      title: "Ready for dev",
      description: "1",
      allows: { starter: false, pro: true, team: true, enterprise: true },
    },
    {
      title: "Compare changes",
      description: "1",
      allows: { starter: false, pro: true, team: true, enterprise: true },
    },
    {
      title: "Annotations",
      description: "1",
      allows: { starter: false, pro: true, team: true, enterprise: true },
    },
    {
      title: "Asset export",
      description: "1",
      allows: { starter: false, pro: true, team: true, enterprise: true },
    },
    {
      title: "Advanced codegen",
      description: "1",
      allows: { starter: false, pro: true, team: true, enterprise: true },
    },
    {
      title: "Dev resources",
      description: "1",
      allows: { starter: false, pro: true, team: true, enterprise: true },
    },
    {
      title: "VS Code extension",
      description: "1",
      allows: { starter: false, pro: true, team: true, enterprise: true },
    },
    {
      title: "Plugins",
      description: "1",
      allows: { starter: false, pro: true, team: true, enterprise: true },
    },
    {
      title: "View detached components",
      description: "1",
      allows: { starter: false, pro: true, team: true, enterprise: true },
    },
    {
      title: "Component playground",
      description: "1",
      allows: { starter: false, pro: true, team: true, enterprise: true },
    },
    {
      title: "Private plugins",
      description: "1",
      allows: { starter: false, pro: false, team: true, enterprise: true },
    },
    {
      title: "Code Connect",
      description: "1",
      allows: {
        starter: false,
        pro: "Available for UI Kits",
        team: true,
        enterprise: true,
      },
    },
    {
      title: "Handoff process management",
      description: "1",
      allows: { starter: false, pro: false, team: true, enterprise: true },
    },
    {
      title: "Syncing or automating workflows via REST API",
      description: "1",
      allows: { starter: false, pro: false, team: false, enterprise: true },
    },
    {
      title: "Admin control for inspect panel",
      description: "1",
      allows: { starter: false, pro: false, team: false, enterprise: true },
    },
  ],
  "Developer platform": [
    {
      title: "REST APIs",
      description: "1",
      allows: { starter: true, pro: true, team: true, enterprise: true },
    },
    {
      title: "Third-party integrations",
      description: "1",
      allows: { starter: true, pro: true, team: true, enterprise: true },
    },
    {
      title: "Live embeds",
      description: "1",
      allows: { starter: true, pro: true, team: true, enterprise: true },
    },
    {
      title: "Webhooks",
      description: "1",
      allows: { starter: false, pro: true, team: true, enterprise: true },
    },
    {
      title: "Private plugins and widgets",
      description: "1",
      allows: { starter: false, pro: false, team: true, enterprise: true },
    },
  ],
  "Admin & security": [
    {
      title: "Password protection",
      description: "1",
      allows: { starter: false, pro: true, team: true, enterprise: true },
    },
    {
      title: "Default roles",
      description: "1",
      allows: { starter: false, pro: true, team: true, enterprise: true },
    },
    {
      title: "Plugin and widget approval",
      description: "1",
      allows: { starter: false, pro: false, team: true, enterprise: true },
    },
    {
      title: "Centralized administration",
      description: "1",
      allows: { starter: false, pro: false, team: true, enterprise: true },
    },
    {
      title: "Domain capture",
      description: "1",
      allows: { starter: false, pro: false, team: true, enterprise: true },
    },
    {
      title: "Link access controls",
      description: "1",
      allows: { starter: false, pro: false, team: true, enterprise: true },
    },
    {
      title: "Single sign-on (SSO)",
      description: "1",
      allows: { starter: false, pro: false, team: true, enterprise: true },
    },
    {
      title: "Activity logs",
      description: "1",
      allows: { starter: false, pro: false, team: true, enterprise: true },
    },
    {
      title: "Workspace administration",
      description: "1",
      allows: { starter: false, pro: false, team: false, enterprise: true },
    },
    {
      title: "Guest access controls",
      description: "1",
      allows: { starter: false, pro: false, team: false, enterprise: true },
    },
    {
      title: "Default teams",
      description: "1",
      allows: { starter: false, pro: false, team: false, enterprise: true },
    },
    {
      title: "Role assignment via SCIM",
      description: "1",
      allows: { starter: false, pro: false, team: false, enterprise: true },
    },
    {
      title: "Password protection required",
      description: "1",
      allows: { starter: false, pro: false, team: false, enterprise: true },
    },
    {
      title: "Team creation controls",
      description: "1",
      allows: { starter: false, pro: false, team: false, enterprise: true },
    },
    {
      title: "Activity logs API",
      description: "1",
      allows: { starter: false, pro: false, team: false, enterprise: true },
    },
    {
      title: "Windows Installer",
      description: "1",
      allows: { starter: false, pro: false, team: false, enterprise: true },
    },
    {
      title: "Idle session timeout",
      description: "1",
      allows: { starter: false, pro: false, team: false, enterprise: true },
    },
    {
      title: "EU data hosting",
      description: "1",
      allows: { starter: false, pro: false, team: false, enterprise: true },
    },
    {
      title: "Expiring public links",
      description: "1",
      allows: { starter: false, pro: false, team: false, enterprise: true },
    },
    {
      title: "Plugin and widget analytics",
      description: "1",
      allows: { starter: false, pro: false, team: false, enterprise: true },
    },
  ],
  Support: [
    {
      title: "Figma Support Forum",
      description: "1",
      allows: { starter: true, pro: true, team: true, enterprise: true },
    },
    {
      title: "Figma Help Center",
      description: "1",
      allows: { starter: true, pro: true, team: true, enterprise: true },
    },
    {
      title: "Onboarding planning and support",
      description: "1",
      allows: { starter: false, pro: false, team: false, enterprise: true },
    },
  ],
};

const builderPlanlist: Record<PlanKey, Plan> = {
  starter: {
    name: "Starter Team",
    price: 0,
    period: "Free",
    description: "",
    buttonText: "Select plan",
    buttonStyle: "outline",
    featureTitle: "Features:",
    keyFeatures: [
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
    keyFeatures: {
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
  team: {
    name: "Organization",
    price: 45,
    period: "full seat/mo",
    description: "Billed annually",
    buttonText: "Select plan",
    buttonStyle: "primary",
    featureTitle: "Everything in Professional, plus:",
    keyFeatures: {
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
    keyFeatures: {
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

const aiPlanlist: Record<PlanKey, Plan> = {
  starter: {
    name: "Starter",
    price: 0,
    period: "Free",
    description: "",
    buttonText: "Select plan",
    buttonStyle: "outline",
    featureTitle: "Features:",
    keyFeatures: [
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
    keyFeatures: [
      "Unlimited FigJam files",
      "Open sessions",
      "Sharing permissions",
      "Team libraries",
      "Audio conversations",
      "Voting",
    ],
  },
  team: {
    name: "Organization",
    price: 5,
    period: "full seat/mo",
    description: "Billed annually",
    buttonText: "Select plan",
    buttonStyle: "primary",
    featureTitle: "Everything in Professional, plus:",
    keyFeatures: [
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
    keyFeatures: [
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
          onClick={() => {
            fetch("http://localhost:10002/payment/stripe/checkout-session", {
              method: "POST",
              headers: {
                "Content-Type": "application/json",
              },
              body: JSON.stringify({
                // price_id: "price_1R8j2U2X4oPc8ayHorebvV8x",
                // price_id: "price_1R8vTl2X4oPc8ayHBFrCkMtK",
                price_id: "price_1R9h3d2X4oPc8ayHeS3ghpBH",
                is_sub: true,
                cancel_url: window.location.href + "?s=cancel",
                success_url: window.location.href + "?s=success",
              }),
            })
              .then(async (response) => {
                console.log("response:", response);
                const { data } = await response.json();
                window.location.href = data["checkout_url"];
              })
              .catch((e) => {
                console.log("error:", e);
              });
          }}
        >
          {plan.buttonText}
        </Button>
        {/* <div className="text-center text-sm mt-3">123</div> */}
      </div>
      <div className="flex flex-col px-2">
        <div className="text-sm mb-3">{plan.featureTitle}</div>
        <div>
          {Array.isArray(plan.keyFeatures) ? (
            <FeatureList features={plan.keyFeatures} />
          ) : (
            Object.entries(plan.keyFeatures).map(([key, values]) => {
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
          <div className="sticky top-20 z-40 bg-background py-3 flex flex-row justify-between items-end">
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
          <TabsContent value="builder">
            <SectionCompare
              plans={builderPlanlist}
              compares={builderComparePlans}
            />
          </TabsContent>
          <TabsContent value="ai">
            <SectionCompare plans={aiPlanlist} compares={builderComparePlans} />
          </TabsContent>
        </Tabs>
      </Container>
    </section>
  );
};

const SectionPlans: React.FC = () => {
  return (
    <section>
      <div>
        <TabsContent value="builder">
          <div className="grid grid-cols-4 gap-3">
            <PlanCard plan={builderPlanlist["starter"]} />
            <PlanCard plan={builderPlanlist["pro"]} />
            <PlanCard plan={builderPlanlist["team"]} />
            <PlanCard plan={builderPlanlist["enterprise"]} />
          </div>
        </TabsContent>
        <TabsContent value="ai">
          <div className="grid grid-cols-4 gap-3">
            <PlanCard plan={aiPlanlist["starter"]} />
            <PlanCard plan={aiPlanlist["pro"]} />
            <PlanCard plan={aiPlanlist["team"]} />
            <PlanCard plan={aiPlanlist["enterprise"]} />
          </div>
        </TabsContent>
      </div>
      <div className="flex flex-col text-center mt-4 gap-3">
        <p>
          Free seats with view and comment access are available on all plans.
        </p>
        <a href="#" className="underline underline-offset-4">
          See full feature list
        </a>
      </div>
    </section>
  );
};

const SectionCompare: React.FC<{
  plans: Record<PlanKey, Plan>;
  compares: Record<string, Feature[]>;
}> = ({ plans, compares }) => {
  return (
    <section className="pt-20 pb-5">
      <div>
        <h1 className="text-6xl mb-15">Compare all features</h1>
      </div>
      <div className="sticky top-42 z-30 grid grid-cols-5 gap-3 bg-background py-2 h-22">
        <div></div>
        {Object.entries(plans).map(([key, value]) => {
          return (
            <div key={key} className="flex flex-col items-stretch text-center">
              <div>{value.name}</div>
              <div>
                {value.price > 0
                  ? "$" + value.price + "/" + value.period
                  : value.period}
              </div>
              <Button
                variant={value.buttonStyle == "outline" ? "outline" : "default"}
              >
                {value.buttonText}
              </Button>
            </div>
          );
        })}
      </div>
      <div>
        {Object.entries(compares).map(([key, value], index) => {
          return <CompareGroup key={index} title={key} compares={value} />;
        })}
      </div>
    </section>
  );
};

const CompareGroup: React.FC<{ title: string; compares: Feature[] }> = ({
  title,
  compares,
}) => {
  return (
    <div className="not-last:pb-10">
      <div className="col-span-full border-b-foreground border-b sticky top-64 z-20 bg-background">
        <p className="text-xl pt-3 pb-2">{title}</p>
      </div>
      {compares.map((value, index) => {
        return (
          <div
            key={index}
            className="grid grid-cols-5 gap-3 border-b-border border-b py-3"
          >
            <div className="font-light flex flex-col justify-center">
              {value.title}
            </div>
            <CompareGroupItem feature={value.allows.starter} />
            <CompareGroupItem feature={value.allows.pro} />
            <CompareGroupItem feature={value.allows.team} />
            <CompareGroupItem feature={value.allows.enterprise} />
          </div>
        );
      })}
    </div>
  );
};

const CompareGroupItem: React.FC<{ feature: string | boolean }> = ({
  feature,
}) => {
  return (
    <>
      {feature === true ? (
        <div className="bg-[url(/media/compare-checkmark-1.svg)] bg-center bg-no-repeat"></div>
      ) : feature === false ? (
        <div className="bg-[url(/media/compare-disable.svg)] bg-center bg-no-repeat"></div>
      ) : (
        <div className="text-center font-light flex flex-col justify-center">
          {feature}
        </div>
      )}
    </>
  );
};

const SectionFAQ: React.FC = () => {
  const faqs = [
    {
      title: "What is a seat?",
      content: `Seats give users access to Figma’s products, and are designed to support different user workflows. A user only needs one seat to access functionality across multiple products.
The Full seat includes full access to all Figma products, including Figma Design, Dev Mode, Figma Slides, and FigJam.
The Dev seat full access to Dev Mode, Figma Slides, and FigJam. It also gives users view and comment access in Figma Design files.
The Collab seat includes full access to Figma Slides and FigJam. It also gives users view and comment access in Figma Design files. It does not include access to Dev Mode; basic inspection only.
The View seat is a free seat that gives users view and comment access to Figma Design, Figma Slides, and FigJam. It does not include access to Dev Mode; basic inspection only.`,
    },
    {
      title: "Where can I see a breakdown of seats and associated costs?",
      content: "You can manage seats from the Admin Dashboard in product.",
    },
    {
      title: "Can I buy Figma Design on its own?",
      content:
        "No, you cannot buy Figma Design on its own. Figma Design is included in the Full seat, alongside Dev Mode, FigJam and Figma Slides.",
    },
    {
      title: "How does team-based pricing work?",
      content:
        "Your Figma plan is tied to a team or organization. If you create a Professional team, and add paid seats to it, those seats are tied to that Professional team’s subscription. If you want to edit design files or access Dev Mode on a another Professional team, then you’ll need a separate paid seat on that team’s subscription.",
    },
    {
      title: "What is a seat?",
      content: `Seats give users access to Figma’s products, and are designed to support different user workflows. A user only needs one seat to access functionality across multiple products.
The Full seat includes full access to all Figma products, including Figma Design, Dev Mode, Figma Slides, and FigJam.
The Dev seat full access to Dev Mode, Figma Slides, and FigJam. It also gives users view and comment access in Figma Design files.
The Collab seat includes full access to Figma Slides and FigJam. It also gives users view and comment access in Figma Design files. It does not include access to Dev Mode; basic inspection only.
The View seat is a free seat that gives users view and comment access to Figma Design, Figma Slides, and FigJam. It does not include access to Dev Mode; basic inspection only.`,
    },
    {
      title: "Where can I see a breakdown of seats and associated costs?",
      content: "You can manage seats from the Admin Dashboard in product.",
    },
    {
      title: "Can I buy Figma Design on its own?",
      content:
        "No, you cannot buy Figma Design on its own. Figma Design is included in the Full seat, alongside Dev Mode, FigJam and Figma Slides.",
    },
    {
      title: "How does team-based pricing work?",
      content:
        "Your Figma plan is tied to a team or organization. If you create a Professional team, and add paid seats to it, those seats are tied to that Professional team’s subscription. If you want to edit design files or access Dev Mode on a another Professional team, then you’ll need a separate paid seat on that team’s subscription.",
    },
    {
      title: "What is a seat?",
      content: `Seats give users access to Figma’s products, and are designed to support different user workflows. A user only needs one seat to access functionality across multiple products.
The Full seat includes full access to all Figma products, including Figma Design, Dev Mode, Figma Slides, and FigJam.
The Dev seat full access to Dev Mode, Figma Slides, and FigJam. It also gives users view and comment access in Figma Design files.
The Collab seat includes full access to Figma Slides and FigJam. It also gives users view and comment access in Figma Design files. It does not include access to Dev Mode; basic inspection only.
The View seat is a free seat that gives users view and comment access to Figma Design, Figma Slides, and FigJam. It does not include access to Dev Mode; basic inspection only.`,
    },
    {
      title: "Where can I see a breakdown of seats and associated costs?",
      content: "You can manage seats from the Admin Dashboard in product.",
    },
    {
      title: "Can I buy Figma Design on its own?",
      content:
        "No, you cannot buy Figma Design on its own. Figma Design is included in the Full seat, alongside Dev Mode, FigJam and Figma Slides.",
    },
    {
      title: "How does team-based pricing work?",
      content:
        "Your Figma plan is tied to a team or organization. If you create a Professional team, and add paid seats to it, those seats are tied to that Professional team’s subscription. If you want to edit design files or access Dev Mode on a another Professional team, then you’ll need a separate paid seat on that team’s subscription.",
    },
    {
      title: "What is a seat?",
      content: `Seats give users access to Figma’s products, and are designed to support different user workflows. A user only needs one seat to access functionality across multiple products.
The Full seat includes full access to all Figma products, including Figma Design, Dev Mode, Figma Slides, and FigJam.
The Dev seat full access to Dev Mode, Figma Slides, and FigJam. It also gives users view and comment access in Figma Design files.
The Collab seat includes full access to Figma Slides and FigJam. It also gives users view and comment access in Figma Design files. It does not include access to Dev Mode; basic inspection only.
The View seat is a free seat that gives users view and comment access to Figma Design, Figma Slides, and FigJam. It does not include access to Dev Mode; basic inspection only.`,
    },
    {
      title: "Where can I see a breakdown of seats and associated costs?",
      content: "You can manage seats from the Admin Dashboard in product.",
    },
    {
      title: "Can I buy Figma Design on its own?",
      content:
        "No, you cannot buy Figma Design on its own. Figma Design is included in the Full seat, alongside Dev Mode, FigJam and Figma Slides.",
    },
    {
      title: "How does team-based pricing work?",
      content:
        "Your Figma plan is tied to a team or organization. If you create a Professional team, and add paid seats to it, those seats are tied to that Professional team’s subscription. If you want to edit design files or access Dev Mode on a another Professional team, then you’ll need a separate paid seat on that team’s subscription.",
    },
  ];

  return (
    <section className="bg-accent py-20">
      <Container>
        <div className="grid grid-cols-3 gap-10 items-start">
          <div className="text-5xl mt-8 sticky top-48 z-[100]">
            Pricing FAQs
          </div>
          <div className="col-span-2">
            <Accordion type="multiple" className="w-full">
              {faqs.map((value, index) => {
                return (
                  <AccordionItem
                    value={`item_${index}`}
                    key={index}
                    className="border-foreground"
                  >
                    <AccordionTrigger className="w-full text-left cursor-pointer py-8 text-3xl font-light flex flex-row justify-between items-center hover:no-underline">
                      <span>{value.title}</span>
                    </AccordionTrigger>
                    <AccordionContent className="leading-7 text-lg font-light">
                      {value.content}
                    </AccordionContent>
                  </AccordionItem>
                );
              })}
            </Accordion>
          </div>
        </div>
      </Container>
    </section>
  );
};

export default function PricingPage() {
  return (
    <main>
      <SectionPricing />
      <SectionFAQ />
    </main>
  );
}
