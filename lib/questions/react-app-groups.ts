import type { QuestionGroupId } from "@/lib/questions/types";

export const REACT_APP_GROUP_IDS = [
  "react-hooks",
  "react-spa-products-category-page",
] as const satisfies readonly QuestionGroupId[];

export function isReactAppGroup(id: QuestionGroupId): boolean {
  return (REACT_APP_GROUP_IDS as readonly QuestionGroupId[]).includes(id);
}
