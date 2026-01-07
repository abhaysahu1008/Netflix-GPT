import React from "react";
import { signOut } from "firebase/auth";
import { auth } from "../utils/firebase";
import { useDispatch, useSelector } from "react-redux";
import { gptSearchToggleFunc } from "../utils/gptSearch";
import { SupportedLanguages } from "../utils/constants";
import { changeLanguage } from "../utils/languageSlice";

const Header = () => {
  const user = useSelector((store) => store.user);
  const gptToggle = useSelector((store) => store.gptSearch.show);
  const dispatch = useDispatch();

  const handleSignOut = async () => {
    try {
      await signOut(auth);
    } catch (error) {
      console.error("Sign out failed:", error);
    }
  };

  return (
    <header className="fixed top-0 left-0 z-50 w-full bg-gradient-to-b from-black px-8 py-4 flex items-center justify-between">
      {/* Logo */}
      <img
        className="w-[150px] cursor-pointer"
        src="https://help.nflxext.com/helpcenter/OneTrust/oneTrust_production_2025-12-03/consent/87b6a5c0-0104-4e96-a291-092c11350111/019ae4b5-d8fb-7693-90ba-7a61d24a8837/logos/dd6b162f-1a32-456a-9cfe-897231c7763c/4345ea78-053c-46d2-b11e-09adaef973dc/Netflix_Logo_PMS.png"
        alt="Netflix"
      />

      {user && (
        <div className="flex items-center gap-4">
          {/* GPT Toggle */}
          {/* Language selector (GPT only) */}
          {gptToggle && (
            <select
              onChange={(e) => dispatch(changeLanguage(e.target.value))}
              className="
                appearance-none
                bg-gray-900
                text-white
                text-sm
                font-medium
                px-4
                py-2
                rounded-md
                border
                border-gray-700
                focus:outline-none
                focus:ring-2
                focus:ring-red-600
                hover:border-gray-500
                transition
              "
            >
              {SupportedLanguages.map((lan) => (
                <option
                  key={lan.identifier}
                  value={lan.identifier}
                  className="bg-gray-900 text-white"
                >
                  {lan.name}
                </option>
              ))}
            </select>
          )}

          <button
            onClick={() => dispatch(gptSearchToggleFunc())}
            className={`rounded-md  px-4 py-2 text-sm font-semibold text-white hover:bg-red-700 transition
              ${gptToggle ? " text-white" : "bg-blue-600 text-white"}`}
          >
            {gptToggle ? "Home page" : "GPT Search"}
          </button>

          {/* Profile */}

          <button
            onClick={handleSignOut}
            className="rounded-md  px-4 py-2 text-sm font-semibold text-white hover:bg-red-700 transition"
          >
            Sign Out
          </button>

          <img
            src={user.photoURL}
            alt="User"
            className="h-10 w-10 rounded-full border border-red-600 object-cover"
          />
        </div>
      )}
    </header>
  );
};

export default Header;
