import {
    signOut as fbSignOut,
    GoogleAuthProvider,
    onAuthStateChanged,
    signInWithCredential,
    User,
} from "firebase/auth";
import {
    createContext,
    ReactNode,
    useContext,
    useEffect,
    useState,
} from "react";
import { GoogleOneTapSignIn } from "react-native-nitro-google-signin";
import { auth } from "../firebase";

// Web client ID (client_type 3) from google-services.json
GoogleOneTapSignIn.configure({
  webClientId:
    "795566622579-6nfmqf19f807pombkbffjufsbjl251ig.apps.googleusercontent.com",
});

type Ctx = {
  user: User | null;
  loading: boolean;
  signIn: () => Promise<void>;
  signOut: () => Promise<void>;
};
const AuthContext = createContext<Ctx>(null!);
export const useAuth = () => useContext(AuthContext);

export function AuthProvider({ children }: { children: ReactNode }) {
  const [user, setUser] = useState<User | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(
    () =>
      onAuthStateChanged(auth, (u) => {
        setUser(u);
        setLoading(false);
      }),
    [],
  );

  const signIn = async () => {
    let res: any = null;
    try {
      res = await GoogleOneTapSignIn.signIn(); // silent / restore
    } catch {
      // no saved credential, fall through to the explicit UI
    }
    if (!res?.data?.idToken) {
      res = await GoogleOneTapSignIn.presentExplicitSignIn();
    }
    const idToken = res?.data?.idToken;
    if (!idToken) throw new Error("No idToken from Google");
    await signInWithCredential(auth, GoogleAuthProvider.credential(idToken));
  };

  const signOut = async () => {
    await GoogleOneTapSignIn.signOut();
    await fbSignOut(auth);
  };

  return (
    <AuthContext.Provider value={{ user, loading, signIn, signOut }}>
      {children}
    </AuthContext.Provider>
  );
}
