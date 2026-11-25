import { GoogleAuthProvider, signInWithCredential } from "firebase/auth";
import { StyleSheet, Text, View } from "react-native";
import { GoogleSignInButton } from "react-native-nitro-google-signin";
import { auth } from "../../firebase";

export default function Login() {
  return (
    <View style={styles.container}>
      <Text style={styles.text}>DnD Database</Text>
      <GoogleSignInButton
        disabled={false}
        colorScheme="light"
        size="standard"
        signInBehavior="credentialManager"
        onSignInSuccess={async (data) => {
          console.log("google ok", data.user.email);
          const idToken = data.idToken; // zkontroluj podle výpisu, kde přesně token leží
          if (!idToken) {
            console.error("No idToken");
            return;
          }
          await signInWithCredential(
            auth,
            GoogleAuthProvider.credential(idToken),
          );
          // dál nic: onAuthStateChanged změní user a router přepne stránku
        }}
        onSignInError={(e) => console.error(e)}
      />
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
});
