export type ProposedChange = {
  action: "modify" | "create" | "delete";
  file: string;
  reason: string;
  original_code: string;
  proposed_code: string;
};

export type EditProposal = {
  summary: string;
  changes: ProposedChange[];
};