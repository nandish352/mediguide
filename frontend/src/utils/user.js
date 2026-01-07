export default function getUserId() {
  let userId = localStorage.getItem("mediguide_user");

  if (!userId) {
    userId = "user_" + crypto.randomUUID();
    localStorage.setItem("mediguide_user", userId);
  }

  return userId;
}
