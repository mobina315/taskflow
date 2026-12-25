import { currentUser, members } from "../mock-data/team";
export interface TeamDirectory {
  currentUser: string;
  members: readonly string[];
}
export const teamService = {
  getDirectory(): TeamDirectory {
    return { currentUser, members };
  },
};
