import { useAuth } from "@/auth";
import { Image, Pressable, StyleSheet, Text, View } from "react-native";
import { GoogleSignInButton } from "react-native-nitro-google-signin";

export default function Login() {
  const { signIn } = useAuth();
  const { user, signOut } = useAuth();
  return (
    <View style={styles.container}>
      <Text style={styles.text}>DnD Database</Text>

      {!user ? (
        <GoogleSignInButton
          disabled={false}
          colorScheme="light"
          size="standard"
          signInBehavior="credentialManager"
          onSignInSuccess={(data) => console.log(data.user.email)}
          onSignInError={(e) => console.error(e)}
        />
      ) : (
        <>
          {user.photoURL ? (
            <Image source={{ uri: user.photoURL }} style={styles.avatar} />
          ) : (
            <View style={[styles.avatar, styles.fallback]}>
              <Text style={styles.initial}>{user.displayName?.[0] ?? "?"}</Text>
            </View>
          )}
          <Text style={styles.name} numberOfLines={1}>
            {user.displayName}
          </Text>
          <Pressable onPress={signOut} style={styles.btn}>
            <Text style={styles.btnText}>Log out</Text>
          </Pressable>
        </>
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#25292e",
    justifyContent: "center",
    alignItems: "center",
    gap: 16,
  },
  text: { color: "#fff", fontSize: 24 },
  row: { flexDirection: "row", alignItems: "center", gap: 8, marginRight: 12 },
  avatar: { width: 30, height: 30, borderRadius: 15 },
  fallback: {
    backgroundColor: "#7c6af0",
    alignItems: "center",
    justifyContent: "center",
  },
  initial: { color: "#fff", fontWeight: "600" },
  name: { maxWidth: 110, color: "#fff", fontSize: 13 },
  btn: {
    paddingHorizontal: 10,
    paddingVertical: 5,
    borderRadius: 8,
    backgroundColor: "#2e2e2e",
  },
  btnText: { color: "#fff", fontSize: 12 },
});
