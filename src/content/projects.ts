type Project = {
  name: string;
  role: string;
  achievement: string;
  scope: string;
};

export const projects = {
  ash: {
    name: "Ash",
    role: "Individual Windows desktop project, developed with AI assistance",
    achievement: "Vocabulary hints raised parsed intent-and-target agreement from 86% to 94%.",
    scope: "Project-reported study of 50 short commands from one speaker. Successful Windows execution was outside the measure.",
  },
  slis: {
    name: "SLIS",
    role: "Full-stack developer on a three-person school operations capstone",
    achievement: "The team connected academic records to four DepEd forms and adviser analytics.",
    scope: "Prototype functionality. Sean confirms his work on the forms, clustering and early-warning scoring. The project audit attributes targeted grading tests to swns1.",
  },
} satisfies Record<"ash" | "slis", Project>;
