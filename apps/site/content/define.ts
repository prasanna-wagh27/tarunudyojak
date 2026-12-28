import { type IdeaInput, ideaSchema, type Localized } from "@tarunudyojak/shared";

/** Shorthand for bilingual copy: t("English", "मराठी") */
export const t = (en: string, mr: string): Localized => ({ en, mr });

export const defineIdea = (idea: IdeaInput) => ideaSchema.parse(idea);
