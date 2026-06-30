import { useState } from "react";
import { ethers } from "ethers";
import { motion } from "framer-motion";
import { signInWithPopup } from "firebase/auth";
import { auth, provider } from "./firebase";
import ABI from "./RealEstateABI.json";

const CONTRACT_ADDRESS = "0xE2C34475FF8be8d18255b996C55F73604a5549EF";

function App() {
  const [user, setUser] = useState(null);
  const [account, setAccount] = useState("");
  const [property] = useState({
    name: "Luxury Tech Villa",
    image:
      "https://ipfs.io/ipfs/bafybeiaxxhx3pwpzg4szb5kvxme7eapttt4lgilzxkva6zkucqk4c2r6fm",
    price: "0.01",
    id: 0,
  });

  // 1. Google Auth Logic
  const handleGoogleLogin = async () => {
    try {
      const result = await signInWithPopup(auth, provider);
      setUser(result.user);
    } catch (err) {
      console.error(err);
    }
  };

  // 2. MetaMask Logic
  const connectWallet = async () => {
    const provider = new ethers.BrowserProvider(window.ethereum);
    const accounts = await provider.send("eth_requestAccounts", []);
    setAccount(accounts[0]);
  };

  // 3. Contract Interactions
  const listProperty = async () => {
    const signer = await new ethers.BrowserProvider(
      window.ethereum,
    ).getSigner();
    const contract = new ethers.Contract(CONTRACT_ADDRESS, ABI, signer);
    await (
      await contract.listProperty(
        property.id,
        ethers.parseEther(property.price),
      )
    ).wait();
    alert("Property Listed!");
  };

  return (
    <div className="min-h-screen bg-black text-white p-10 font-sans">
      {!user ? (
        <div className="flex flex-col items-center justify-center h-screen">
          <h1 className="text-6xl font-black mb-10">TERRANODE</h1>
          <button
            onClick={handleGoogleLogin}
            className="bg-white text-black px-8 py-3 rounded-full font-bold"
          >
            Sign In with Google
          </button>
        </div>
      ) : (
        <div>
          <header className="flex justify-between items-center mb-10">
            <h1 className="text-2xl font-bold">Welcome, {user.displayName}</h1>
            <button
              onClick={connectWallet}
              className="border border-white/30 px-4 py-2 rounded"
            >
              {account ? account.slice(0, 10) + "..." : "Connect Wallet"}
            </button>
          </header>

          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="max-w-md bg-zinc-900 p-6 rounded-2xl"
          >
            <img src={property.image} className="rounded-xl mb-4" />
            <h2 className="text-2xl font-bold">{property.name}</h2>
            <p className="text-gray-400 mb-6">{property.price} ETH</p>
            <button
              onClick={listProperty}
              className="w-full bg-blue-600 py-3 rounded-lg font-bold"
            >
              List Property
            </button>
          </motion.div>
        </div>
      )}
    </div>
  );
}
export default App;
