export const userQueryKey = {
  me: ["user", "me"],
  profile: (username: string) => ["user", "profile", username],
};
