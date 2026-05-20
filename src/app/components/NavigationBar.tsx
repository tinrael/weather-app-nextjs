"use client";

import { useState, useEffect } from "react";
import { MdMyLocation, MdOutlineLocationOn } from "react-icons/md";
import SearchBox from "./SearchBox";
import Link from "next/link";
import axios from "axios";
import { useLocation } from "../providers/LocationProvider";
import { useRouter } from "next/navigation";
import { useAuth } from "../hooks/useAuth";

export default function NavigationBar() {
  const { isAuth, signOut, isLoadingAuth } = useAuth();

  const { location, setLocation } = useLocation();

  const [city, setCity] = useState("");
  const [error, setError] = useState("");
  const [suggestions, setSuggestions] = useState<string[]>([]);
  const [showSuggestions, setShowSuggestions] = useState(false);

  const router = useRouter();

  const handleChange = async (value: string) => {
    setCity(value);
    if (value.length > 3) {
      try {
        const response = await axios.get(
          `${process.env.NEXT_PUBLIC_BASE_URL}/weather/find?q=${value}`,
        );
        const suggestions = response.data.list.map((item: any) => item.name);
        setSuggestions(suggestions);
        setError("");
        setShowSuggestions(true);
      } catch (error) {
        setSuggestions([]);
        setShowSuggestions(false);
      }
    } else {
      setSuggestions([]);
      setShowSuggestions(false);
    }
  };

  function handleSuggestionClick(value: string) {
    setCity(value);
    setShowSuggestions(false);
  }

  function handleSubmitSearch(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    if (suggestions.length === 0) {
      setError("Location not found.");
    } else {
      setError("");
      setShowSuggestions(false);
      setLocation(city);
      router.push("/");
    }
  }

  return (
    <nav className="flex justify-around items-center py-4 text-gray-400 bg-white shadow-sm">
      <Link href="/">
        <h2 className="text-5xl cursor-pointer">Weather</h2>
      </Link>

      <div className="flex items-center gap-2">
        <MdMyLocation className="text-3xl cursor-pointer hover:opacity-80" />
        <MdOutlineLocationOn className="text-3xl" />
        <p className="text-2xl">{location}</p>
        <div className="relative">
          <SearchBox
            onSubmit={handleSubmitSearch}
            value={city}
            onChange={(e) => handleChange(e.target.value)}
          />
          <SuggestionsBox
            showSuggestions={showSuggestions}
            suggestions={suggestions}
            error={error}
            handleSuggestionClick={handleSuggestionClick}
          />
        </div>

        {!isLoadingAuth &&
          (isAuth ? (
            <>
              <Link href="/profile" className="ml-4 text-xl hover:underline">
                Profile
              </Link>
              <button
                onClick={signOut}
                className="ml-2 text-xl hover:underline"
              >
                Sign out
              </button>
            </>
          ) : (
            <>
              <Link href="/sign-in" className="ml-4 text-xl hover:underline">
                Sign in
              </Link>
              <Link href="/sign-up" className="ml-2 text-xl hover:underline">
                Sign up
              </Link>
            </>
          ))}
      </div>
    </nav>
  );
}

function SuggestionsBox({
  showSuggestions,
  suggestions,
  handleSuggestionClick,
  error,
}: {
  showSuggestions: boolean;
  suggestions: string[];
  handleSuggestionClick: (item: string) => void;
  error: string;
}) {
  return (
    <>
      {((showSuggestions && suggestions.length >= 1) || error) && (
        <ul className="mb-4 bg-white absolute border top-11 left-0 border-gray-300 rounded-md min-w-[200px] flex flex-col gap-1 py-2 px-2">
          {error && suggestions.length < 1 && (
            <li className="text-red-500 p-1">{error}</li>
          )}
          {suggestions.map((item, index) => (
            <li
              key={index}
              onClick={() => handleSuggestionClick(item)}
              className="cursor-pointer p-1 rounded hover:bg-gray-200"
            >
              {item}
            </li>
          ))}
        </ul>
      )}
    </>
  );
}
