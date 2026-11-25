import { useAuth } from "@/auth";
import Ionicons from "@expo/vector-icons/Ionicons";
import { useState } from "react";
import {
    ActivityIndicator,
    Image,
    Pressable,
    StyleSheet,
    Text,
    View,
} from "react-native";

export default function Account() {
  const { user, signIn, signOut } = useAuth();
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const run = async (fn: () => Promise<void>) => {
    setBusy(true);
    setError(null);
    try {
      await fn();
    } catch (e: any) {
      setError(e?.message ?? "Something went wrong");
    } finally {
      setBusy(false);
    }
  };

  return (
    <View style={styles.container}>
      {user?.photoURL ? (
        <Image source={{ uri: user.photoURL }} style={styles.avatar} />
      ) : user ? (
        <View style={[styles.avatar, styles.fallback]}>
          <Text style={styles.initial}>{user.displayName?.[0] ?? "?"}</Text>
        </View>
      ) : (
        <View style={[styles.avatar, styles.fallback]}>
          <Ionicons name="person-outline" size={48} color="#fff" />
        </View>
      )}

      {user ? (
        <>
          <Text style={styles.name}>{user.displayName}</Text>
          <Text style={styles.email}>{user.email}</Text>
          <Pressable
            onPress={() => run(signOut)}
            disabled={busy}
            style={[styles.btn, styles.danger]}
          >
            <Text style={styles.btnText}>Sign out</Text>
          </Pressable>
        </>
      ) : (
        <>
          <Text style={styles.name}>DnD Database</Text>
          <Text style={styles.email}>Sign in to access your campaigns</Text>
          <Pressable
            onPress={() => run(signIn)}
            disabled={busy}
            style={[styles.btn, styles.primary]}
          >
            {busy ? (
              <ActivityIndicator color="#fff" />
            ) : (
              <Text style={styles.btnText}>Sign in with Google</Text>
            )}
          </Pressable>
        </>
      )}

      {error && <Text style={styles.error}>{error}</Text>}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#25292e",
    alignItems: "center",
    justifyContent: "center",
    gap: 12,
  },
  avatar: { width: 96, height: 96, borderRadius: 48 },
  fallback: {
    backgroundColor: "#7c6af0",
    alignItems: "center",
    justifyContent: "center",
  },
  initial: { color: "#fff", fontSize: 36, fontWeight: "600" },
  name: { color: "#fff", fontSize: 20, fontWeight: "600" },
  email: { color: "#aaa", fontSize: 14 },
  btn: {
    marginTop: 16,
    minWidth: 180,
    alignItems: "center",
    paddingHorizontal: 24,
    paddingVertical: 12,
    borderRadius: 8,
  },
  primary: { backgroundColor: "#4285F4" },
  danger: { backgroundColor: "#c0392b" },
  btnText: { color: "#fff", fontSize: 16 },
  error: { color: "#ff6b6b", marginTop: 8 },
});
