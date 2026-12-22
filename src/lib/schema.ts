import { z } from "zod";

const choice = <T extends [string, ...string[]]>(v: T) =>
  z.enum(v, { errorMap: () => ({ message: "Please choose one" }) });

const base = {
  name: z.string().trim().min(2, "Please enter your name").max(120),
  email: z.string().trim().email("Please enter a valid email").max(200),
  website: z.string().max(0).optional(), // honeypot
};

export const parentSchema = z.object({
  type: z.literal("parent"),
  ...base,
  area: z.string().trim().min(2, "Enter your postal code or neighborhood").max(120),
  plan: choice(["pod", "solo", "plus", "too_expensive"]),
  podInterest: choice(["yes", "maybe", "no"]),
  children: z.array(z.string()).max(5).default([]),
  needs: z.array(z.string()).max(4).default([]),
  frustration: z.string().trim().max(1500).optional(),
  founding: z.boolean().default(false),
});

export const sitterSchema = z.object({
  type: z.literal("babysitter"),
  ...base,
  phone: z.string().trim().max(40).optional(),
  area: z.string().trim().min(2, "Enter your city or area").max(120),
  experience: z.string().max(20).optional(),
  skills: z.array(z.string()).max(6).default([]),
  shifts: z.array(z.string()).max(4).default([]),
  hours: z.string().max(20).optional(),
  podInterest: choice(["yes", "depends", "no"]),
});

export const investorSchema = z.object({
  type: z.literal("investor"),
  ...base,
  firm: z.string().trim().max(160).optional(),
  stage: choice(["pre-seed", "seed", "angel", "strategic"]),
  message: z.string().trim().max(2000).optional(),
});

export const submissionSchema = z.discriminatedUnion("type", [parentSchema, sitterSchema, investorSchema]);
export type Submission = z.infer<typeof submissionSchema>;
