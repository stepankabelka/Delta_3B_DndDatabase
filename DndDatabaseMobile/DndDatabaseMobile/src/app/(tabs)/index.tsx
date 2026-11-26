import { db } from "@/../firebase";
import { useAuth } from "@/auth";
import { collection, onSnapshot } from "firebase/firestore";
import { useEffect, useState } from "react";

export type Campaign = { id: string; name: string };

export function useCampaigns() {
  const { user } = useAuth();
  const [campaigns, setCampaigns] = useState<Campaign[]>([]);

  useEffect(() => {
    if (!user) {
      setCampaigns([]);
      return;
    }
    return onSnapshot(
      collection(db, "users", user.uid, "campaigns"),
      (snap) =>
        setCampaigns(
          snap.docs.map((d) => ({
            id: d.id,
            ...(d.data() as { name: string }),
          })),
        ),
      (err) => console.error("campaigns error", err), // permission errors show up here
    );
  }, [user]);

  return campaigns;
}
