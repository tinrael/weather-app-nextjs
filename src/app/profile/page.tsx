"use client";

import { useEffect, useState } from "react";
import axiosInstance from "@/app/http";
import Image from "next/image";
import NavigationBar from "../components/NavigationBar";

type Profile = {
  id: number;
  firstName: string;
  lastName: string;
  email: string;
  avatarBase64?: string;
  favouriteCities?: string[];
};

export default function ProfilePage() {
  const [profile, setProfile] = useState<Profile | null>(null);
  const [firstName, setFirstName] = useState("");
  const [lastName, setLastName] = useState("");
  const [email, setEmail] = useState("");

  const [isLoading, setIsLoading] = useState(true);
  const [isSaving, setIsSaving] = useState(false);
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");

  const [avatarBase64, setAvatarBase64] = useState<string | null>(null);

  useEffect(() => {
    const fetchMe = async () => {
      try {
        const response = await axiosInstance.get("/users/me");
        setProfile(response.data);
        setFirstName(response.data.firstName);
        setLastName(response.data.lastName);
        setEmail(response.data.email);
        setAvatarBase64(response.data.avatarBase64 ?? null);
      } catch {
        setError("Failed to load profile.");
      } finally {
        setIsLoading(false);
      }
    };

    fetchMe();
  }, []);

  const handleAvatarChange = (file: File) => {
    const reader = new FileReader();
    reader.onloadend = () => {
      const base64 = reader.result as string;
      setAvatarBase64(base64);
    };
    reader.readAsDataURL(file);
  };

  const handleSave = async (e: React.FormEvent) => {
    e.preventDefault();
    setError("");
    setSuccess("");
    setIsSaving(true);

    try {
      const response = await axiosInstance.put("/users/me", {
        firstName,
        lastName,
        email,
      });
      if (avatarBase64) {
        await axiosInstance.put("/users/me/avatar", { avatarBase64 });
      }
      setProfile(response.data);
      setSuccess("Profile updated successfully.");
    } catch (error: any) {
      if (error.response?.data?.message) {
        setError(error.response.data.message);
      } else {
        setError("Failed to update profile.");
      }
    } finally {
      setIsSaving(false);
    }
  };

  const handleRemoveFavourite = async (city: string) => {
    try {
      await axiosInstance.delete("/users/me/favourites", {
        data: { city },
      });

      setProfile((prev) =>
        prev
          ? {
              ...prev,
              favouriteCities: (prev.favouriteCities ?? []).filter(
                (c) => c !== city,
              ),
            }
          : prev,
      );
    } catch {
      console.error("Failed to remove city.");
    }
  };

  if (isLoading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        Loading...
      </div>
    );
  }

  if (!profile) {
    return (
      <div className="min-h-screen flex items-center justify-center text-red-600">
        Profile not found
      </div>
    );
  }

  return (
    <div className="min-h-screen flex flex-col gap-4 bg-gray-100">
      <NavigationBar />
      <div className="flex items-center justify-center px-4">
        <div className="w-full max-w-md bg-white rounded-2xl shadow-lg p-8">
          <h1 className="text-2xl font-bold text-center mb-6 text-gray-900">
            Profile
          </h1>

          <div className="flex flex-col items-center gap-3">
            <div className="w-24 h-24 rounded-full overflow-hidden border">
              <Image
                src={avatarBase64 ?? "/images/avatars/placeholder.png"}
                alt="Avatar"
                width={96}
                height={96}
              />
            </div>

            <input
              type="file"
              accept="image/*"
              onChange={(e) =>
                e.target.files && handleAvatarChange(e.target.files[0])
              }
              className="text-gray-700"
            />
          </div>

          {error && (
            <div className="border border-red-950 bg-red-800/70 rounded-lg my-4 p-2">
              <p className="text-white text-sm text-center">{error}</p>
            </div>
          )}

          {success && (
            <div className="border border-green-900 bg-green-700/70 rounded-lg my-4 p-2">
              <p className="text-white text-sm text-center">{success}</p>
            </div>
          )}

          <div className="my-4">
            <h2 className="text-lg font-semibold text-gray-900 mb-3">
              Favourite cities
            </h2>

            {profile.favouriteCities?.length ? (
              <div className="flex flex-wrap gap-2">
                {profile.favouriteCities.map((city) => (
                  <div
                    key={city}
                    className="flex items-center gap-2 px-3 py-1 rounded-full bg-gray-200 text-gray-800"
                  >
                    <span className="text-sm">{city}</span>

                    <button
                      type="button"
                      onClick={() => handleRemoveFavourite(city)}
                      className="text-red-600 hover:text-red-800 font-bold"
                      title="Remove from favorites"
                    >
                      ✕
                    </button>
                  </div>
                ))}
              </div>
            ) : (
              <p className="text-gray-500 text-sm">No favourite cities yet.</p>
            )}
          </div>

          <form onSubmit={handleSave} className="space-y-4">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">
                First name
              </label>
              <input
                type="text"
                value={firstName}
                onChange={(e) => setFirstName(e.target.value)}
                className="w-full px-4 py-2 border border-gray-400 text-gray-700 rounded-lg"
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">
                Last name
              </label>
              <input
                type="text"
                value={lastName}
                onChange={(e) => setLastName(e.target.value)}
                className="w-full px-4 py-2 border border-gray-400 text-gray-700 rounded-lg"
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">
                Email
              </label>
              <input
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="w-full px-4 py-2 border border-gray-400 text-gray-700 rounded-lg"
              />
            </div>

            <button
              type="submit"
              disabled={isSaving}
              className="w-full bg-blue-600 text-white py-2 rounded-lg font-semibold hover:bg-blue-700 transition"
            >
              {isSaving ? "Saving..." : "Save changes"}
            </button>
          </form>
        </div>
      </div>
    </div>
  );
}
