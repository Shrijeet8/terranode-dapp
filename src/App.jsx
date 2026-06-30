import { useState, useEffect } from "react";
import { ethers } from "ethers";
import ABI from "./RealEstateABI.json";

const CONTRACT_ADDRESS = "0xE2C34475FF8be8d18255b996C55F73604a5549EF";

function App() {
  const [account, setAccount] = useState("Not Connected");
  const [property] = useState({
    name: "Luxury Tech Villa",
    image:
      "https://ipfs.io/ipfs/bafybeiaxxhx3pwpzg4szb5kvxme7eapttt4lgilzxkva6zkucqk4c2r6fm",
    price: "0.01", // ETH
    id: 0, // Tera pehla token ID 0 hai
  });

  const connectWallet = async () => {
    const provider = new ethers.BrowserProvider(window.ethereum);
    const accounts = await provider.send("eth_requestAccounts", []);
    setAccount(accounts[0]);
  };

  const listProperty = async () => {
    try {
      const provider = new ethers.BrowserProvider(window.ethereum);
      const signer = await provider.getSigner();
      const contract = new ethers.Contract(CONTRACT_ADDRESS, ABI, signer);
      const tx = await contract.listProperty(
        property.id,
        ethers.parseEther(property.price),
      );
      await tx.wait();
      alert("Property Listed on Market!");
    } catch (err) {
      alert("Listing Failed: " + err.message);
    }
  };

  const buyProperty = async () => {
    try {
      const provider = new ethers.BrowserProvider(window.ethereum);
      const signer = await provider.getSigner();
      const contract = new ethers.Contract(CONTRACT_ADDRESS, ABI, signer);
      const tx = await contract.buyProperty(property.id, {
        value: ethers.parseEther(property.price),
      });
      await tx.wait();
      alert("Property Bought Successfully!");
    } catch (err) {
      alert("Buy Failed: " + err.message);
    }
  };

  return (
    <div className="plat">
      <div className="meridian">
        <span>TERRANODE REGISTRY</span>
      </div>
      <h1>TerraNode</h1>

      <div className="wallet-row">
        <span>{account.slice(0, 10)}...</span>
        <button className="connect" onClick={connectWallet}>
          Connect
        </button>
      </div>

      <div
        className="property-card"
        style={{ border: "1px solid #3a3528", padding: "20px" }}
      >
        <img
          src={property.image}
          alt="Villa"
          style={{ width: "100%", marginBottom: "15px" }}
        />
        <h2>{property.name}</h2>
        <p>Price: {property.price} ETH</p>

        <div style={{ display: "flex", gap: "10px" }}>
          <button className="mint" onClick={listProperty} style={{ flex: 1 }}>
            List for Sale
          </button>
          <button
            className="mint"
            onClick={buyProperty}
            style={{ flex: 1, background: "#c89a4a" }}
          >
            Buy Property
          </button>
        </div>
      </div>
    </div>
  );
}
export default App;
