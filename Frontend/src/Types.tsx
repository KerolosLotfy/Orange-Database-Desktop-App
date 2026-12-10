export type Page = "update" | "get" | "check";


export type DataSection =
  | "Search"
  | "Summary"
  | "Power"
  | "Down"
  | "Door"
  | "All Alarms"
  | "Execution"
  | "Network Summary"
  | "Relocation"
  | "BDTs"
  | "BDT Status";

export type ImportRow = {
  id: string;
  label: string;
  hint: string;
  path: string;
  updated: boolean;
};


export type user = {
  userID: number,
  username: string,
  email: string,
  password: string,
  team: "power" | "sharing"
  rule: "admin" | "user"
}


export interface allTypes {
  Page: Page,
  DataSection: DataSection,
  ImportRow: ImportRow,
  user: user
}

export type DemoAccount = {
  email: string; username: string; phone: string; team: string;
  salt: string; passwordVerifier: string; createdAt: string;
}

export type AccountContext = { account: DemoAccount; setAccount: (account: DemoAccount) => void };
