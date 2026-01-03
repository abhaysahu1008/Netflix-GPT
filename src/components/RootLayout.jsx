import { Outlet } from "react-router-dom";
import AuthListener from "./AuthListener";

const RootLayout = () => {
  return (
    <>
      <AuthListener />
      <Outlet />
    </>
  );
};

export default RootLayout;
