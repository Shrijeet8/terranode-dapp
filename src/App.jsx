import { useEffect, useState } from "react";
import { AuthProvider, useAuth } from "./AuthContext";
import Landing from "./Landing";
import AuthModal from "./AuthModal";
import Dashboard from "./Dashboard";

const PROPERTY = {
  name: "Luxury Tech Villa",
  image:
    "https://ipfs.io/ipfs/bafybeiaxxhx3pwpzg4szb5kvxme7eapttt4lgilzxkva6zkucqk4c2r6fm",
  price: "0.01", // ETH
  id: 0, // Tera pehla token ID 0 hai
};

function AppShell() {
  const { user, loading } = useAuth();
  const [showAuth, setShowAuth] = useState(false);

  useEffect(() => {
    document.body.classList.toggle("has-landing", !loading && !user);
  }, [loading, user]);

  if (loading) {
    return <div className="loading-screen">Loading registry…</div>;
  }

  if (user) {
    return <Dashboard user={user} property={PROPERTY} />;
  }

  return (
    <>
      <Landing property={PROPERTY} onSignIn={() => setShowAuth(true)} />
      {showAuth && <AuthModal onClose={() => setShowAuth(false)} />}
    </>
  );
}

function App() {
  return (
    <AuthProvider>
      <AppShell />
    </AuthProvider>
  );
}

export default App;
