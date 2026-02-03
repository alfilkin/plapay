import { useMemo, useState } from "react";
import { useTonConnectUI, useTonAddress, useTonWallet } from "@tonconnect/ui-react";

type Tab = "home" | "slots" | "gifts" | "ref";

function WalletCard() {
  const [tonConnectUI] = useTonConnectUI();
  const wallet = useTonWallet();
  const address = useTonAddress();

  const short = useMemo(() => {
    if (!address) return "";
    return `${address.slice(0, 6)}…${address.slice(-6)}`;
  }, [address]);

  return (
    <div className="rounded-2xl bg-white p-4 shadow">
      <div className="flex items-center justify-between">
        <div>
          <div className="text-xs text-gray-500">Wallet</div>
          <div className="font-semibold">{wallet ? short : "Not connected"}</div>
        </div>

        {!wallet ? (
          <button className="rounded-xl bg-black px-4 py-2 text-white" onClick={() => tonConnectUI.openModal()}>
            Connect
          </button>
        ) : (
          <button className="rounded-xl bg-gray-100 px-4 py-2" onClick={() => tonConnectUI.disconnect()}>
            Disconnect
          </button>
        )}
      </div>

      <div className="mt-4 grid grid-cols-2 gap-3">
        <div className="rounded-xl bg-gray-50 p-3">
          <div className="text-xs text-gray-500">TON</div>
          <div className="text-lg font-semibold">—</div>
        </div>
        <div className="rounded-xl bg-gray-50 p-3">
          <div className="text-xs text-gray-500">USDT (TON)</div>
          <div className="text-lg font-semibold">—</div>
        </div>
      </div>

      <div className="mt-2 text-xs text-gray-500">
        MVP: пока без балансов. В следующем шаге подключим API и будем читать TON/USDT.
      </div>
    </div>
  );
}

function Slots({ onGoGifts, onBack }: { onGoGifts: () => void; onBack: () => void }) {
  const [bet, setBet] = useState(5);
  const [busy, setBusy] = useState(false);
  const [result, setResult] = useState(["🍋", "🍋", "🍋"]);
  const [payout, setPayout] = useState(0);

  async function spin() {
    setBusy(true);
    setPayout(0);
    setTimeout(() => {
      const symbols = ["🍒", "🍋", "💎", "🍊", "⭐"];
      const r = [symbols[Math.floor(Math.random() * 5)], symbols[Math.floor(Math.random() * 5)], symbols[Math.floor(Math.random() * 5)]];
      setResult(r);

      const allSame = r[0] === r[1] && r[1] === r[2];
      const win = allSame ? bet * 2 : 0;
      setPayout(win);

      setBusy(false);
    }, 800);
  }

  return (
    <div className="space-y-3">
      <button className="text-sm text-gray-600" onClick={onBack}>← Back</button>

      <div className="rounded-2xl bg-white p-4 shadow">
        <div className="text-lg font-bold">🎰 Slots (mock)</div>

        <div className="mt-4 flex items-center justify-center rounded-xl bg-gray-50 py-8 text-4xl">
          {busy ? "🎰 🎰 🎰" : result.join(" ")}
        </div>

        <div className="mt-3 flex gap-2">
          {[1, 5, 10].map((v) => (
            <button
              key={v}
              className={`flex-1 rounded-xl p-3 ${bet === v ? "bg-black text-white" : "bg-gray-100"}`}
              onClick={() => setBet(v)}
              disabled={busy}
            >
              {v} TON
            </button>
          ))}
        </div>

        <button className="mt-3 w-full rounded-xl bg-black py-3 text-white disabled:opacity-50" onClick={spin} disabled={busy}>
          {busy ? "Spinning…" : `SPIN — ${bet} TON`}
        </button>

        <div className="mt-3 rounded-xl bg-gray-50 p-3 text-sm">
          {payout > 0 ? (
            <div>
              🎉 Win: <b>{payout}</b> TON (mock) —{" "}
              <button className="underline" onClick={onGoGifts}>Go to Gifts →</button>
            </div>
          ) : (
            <div className="text-gray-600">No win. Try again.</div>
          )}
        </div>
      </div>
    </div>
  );
}

function Gifts({ onBack }: { onBack: () => void }) {
  const gifts = [
    { name: "Premium Star", floor: 45.2, url: "https://getgems.io/" },
    { name: "Halloween Gift", floor: 12.1, url: "https://getgems.io/" },
    { name: "Golden Cake", floor: 18.7, url: "https://getgems.io/" }
  ];

  return (
    <div className="space-y-3">
      <button className="text-sm text-gray-600" onClick={onBack}>← Back</button>

      <div className="rounded-2xl bg-white p-4 shadow">
        <div className="flex items-center justify-between">
          <div className="text-lg font-bold">🎁 Gifts</div>
          <div className="text-xs text-gray-500">mock</div>
        </div>

        <div className="mt-3 space-y-2">
          {gifts.map((g, i) => (
            <a key={i} href={g.url} target="_blank" rel="noreferrer" className="block rounded-xl bg-gray-50 p-3 hover:bg-gray-100 transition">
              <div className="flex items-center justify-between">
                <div>
                  <div className="font-semibold">{g.name}</div>
                  <div className="text-xs text-gray-500">Floor: {g.floor} TON · Getgems</div>
                </div>
                <div className="text-sm underline">Open →</div>
              </div>
            </a>
          ))}
        </div>

        <div className="mt-3 text-xs text-gray-500">
          MVP: mock данные. Кликни → откроется Getgems. Позже добавим реальные данные через API.
        </div>
      </div>
    </div>
  );
}

function Referral({ onBack }: { onBack: () => void }) {
  const refCode = "demo";
  const link = `https://t.me/tonplaypay_bot?startapp=ref_${refCode}`;

  async function copy() {
    await navigator.clipboard.writeText(link);
    alert("Copied");
  }

  return (
    <div className="space-y-3">
      <button className="text-sm text-gray-600" onClick={onBack}>← Back</button>

      <div className="rounded-2xl bg-white p-4 shadow">
        <div className="text-lg font-bold">👥 Invite</div>
        <div className="mt-2 text-sm text-gray-600">Your referral link:</div>

        <div className="mt-2 rounded-xl bg-gray-50 p-3 text-xs break-all">{link}</div>

        <div className="mt-3 flex gap-2">
          <button className="flex-1 rounded-xl bg-black py-3 text-white" onClick={copy}>Copy</button>
          <button
            className="flex-1 rounded-xl bg-gray-100 py-3"
            onClick={() => window.open(`https://t.me/share/url?url=${encodeURIComponent(link)}`, "_blank")}
          >
            Share
          </button>
        </div>

        <div className="mt-3 text-xs text-gray-500">
          MVP: refCode пока "demo". После создания бота заменим на реальный username бота.
        </div>
      </div>
    </div>
  );
}

export default function App() {
  const [tab, setTab] = useState<Tab>("home");

  return (
    <div className="mx-auto min-h-screen max-w-md bg-gray-100 p-4">
      <header className="mb-3 flex items-center justify-between">
        <div className="text-xl font-bold">🎰 TonPlay</div>
        <div className="text-xs text-gray-500">MVP</div>
      </header>

      {tab === "home" && (
        <div className="space-y-4">
          <WalletCard />
          <div className="grid grid-cols-3 gap-2">
            <button className="rounded-xl bg-white p-3 shadow" onClick={() => setTab("slots")}>🎲 Slots</button>
            <button className="rounded-xl bg-white p-3 shadow" onClick={() => setTab("gifts")}>🎁 Gifts</button>
            <button className="rounded-xl bg-white p-3 shadow" onClick={() => setTab("ref")}>👥 Invite</button>
          </div>
        </div>
      )}

      {tab === "slots" && <Slots onBack={() => setTab("home")} onGoGifts={() => setTab("gifts")} />}
      {tab === "gifts" && <Gifts onBack={() => setTab("home")} />}
      {tab === "ref" && <Referral onBack={() => setTab("home")} />}
    </div>
  );
}