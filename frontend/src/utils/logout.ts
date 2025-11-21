export function logoutUser(navigate: any) {
  localStorage.removeItem("token");
  sessionStorage.clear();
  navigate("/login", { replace: true });
}