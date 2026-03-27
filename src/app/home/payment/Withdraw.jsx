import { useState } from "react";
import { useNavigate } from "react-router-dom";
import BaseClass from "../../../services/BaseClass";
import {
  useUpdateBalance,
  useWithdraw,
  useIssueKey,
  useWithdrawCrypto,
} from "../../../hooks/usePayment";
import { BsInfoCircle, BsCheckCircleFill, BsXCircleFill } from "react-icons/bs";
import { SiTether } from "react-icons/si";
import toast from "react-hot-toast";
import { debouncedWithdraw } from "../../../utils/debounce";

const TABS = ["M-Pesa", "Crypto (USDT)", "Comet App"];

export default function Withdraw() {
  const [activeTab, setActiveTab] = useState("M-Pesa");

  // M-Pesa state
  const [amount, setAmount] = useState(100);
  const tax = amount * 0.05;
  const fee = 0;
  const disbursed = amount - tax - fee;

  // Crypto state
  const [cryptoAddress, setCryptoAddress] = useState("");
  const [cryptoAmount, setCryptoAmount] = useState("");

  // Comet App state
  const [cometEmail, setCometEmail] = useState("");
  const [cometWithdrawAmount, setCometWithdrawAmount] = useState("");

  const navigate = useNavigate();
  const baseClass = new BaseClass();
  const phone = baseClass?.phone;

  const { balance } = useUpdateBalance();
  const { withdrawingCash, isLoading: isWithdrawing } = useWithdraw();
  const { creatingKey } = useIssueKey();
  const { withdrawCrypto, isLoading: isCryptoWithdrawing, data: cryptoResult, reset: resetCrypto } = useWithdrawCrypto();

  // ── M-Pesa handler ──────────────────────────────────────────────────────────
  function handleWithdraw() {
    debouncedWithdraw(amount, () => {
      if (isWithdrawing) return;

      if (!balance?.balance || balance?.balance === 0) {
        return toast.error("You don't have enough amount to make this transaction");
      }

      if (+amount > balance?.balance) {
        return toast.error("You don't have enough amount to make this transaction");
      }

      if (+amount < 100) {
        return toast.error("Withdrawals start at Ksh 100 and above.");
      }

      creatingKey(
        {},
        {
          onSuccess: (data) => {
            if (data?.status === true) {
              const issueKey = data?.withdrawTransactionKey;
              withdrawingCash(
                { withdrawAmount: amount, issueKey },
                {
                  onSuccess: () => {
                    setAmount(100);
                    toast.success("Withdrawal successful");
                  },
                  onError: (err) => {
                    toast.error(err?.message || `Withdrawal of Ksh ${amount} failed`);
                  },
                }
              );
            } else {
              toast.error("Withdrawal failed");
            }
          },
          onError: (err) => {
            toast.error(err?.message || "Failed to create withdrawal key");
          },
        }
      );
    });
  }

  // ── Crypto handler ───────────────────────────────────────────────────────────
  function handleCryptoWithdraw() {
    if (!cryptoAddress.trim()) {
      return toast.error("Please enter a valid TRC20 wallet address.");
    }
    if (!cryptoAmount || +cryptoAmount < 1) {
      return toast.error("Minimum withdrawal is 1 USDT.");
    }
    withdrawCrypto({ address: cryptoAddress.trim(), amount: +cryptoAmount });
  }

  function handleCryptoReset() {
    setCryptoAddress("");
    setCryptoAmount("");
    resetCrypto();
  }

  // ── Crypto result screen ─────────────────────────────────────────────────────
  if (activeTab === "Crypto (USDT)" && cryptoResult) {
    const isComplete = cryptoResult?.status === "complete";
    return (
      <div className="bg-background text-[rgb(151,137,205)]/90 flex justify-center p-4">
        <div className="w-full max-w-md md:max-w-5xl bg-secondary rounded-2xl shadow-xl overflow-hidden">
          <div className="p-8 flex flex-col items-center gap-5 text-center">
            {isComplete ? (
              <BsCheckCircleFill className="text-6xl text-green-400" />
            ) : (
              <BsXCircleFill className="text-6xl text-red-400" />
            )}

            <h2 className={`text-2xl font-bold ${isComplete ? "text-green-400" : "text-red-400"}`}>
              {isComplete ? "Withdrawal Initiated" : "Withdrawal Failed"}
            </h2>

            <p className="text-textColor/70 text-sm">
              {cryptoResult?.message}
            </p>

            {isComplete && (
              <div className="w-full rounded-lg bg-background/60 p-4 text-sm space-y-3 text-left">
                <div className="flex justify-between">
                  <span className="text-textColor/70">Amount</span>
                  <span className="font-semibold text-primary">
                    {cryptoResult?.amount} {cryptoResult?.amountUnit}
                  </span>
                </div>
                <div className="flex justify-between">
                  <span className="text-textColor/70">Rate</span>
                  <span>1 USDT = KES {cryptoResult?.rate?.toLocaleString()}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-textColor/70">KES Equivalent</span>
                  <span className="font-semibold text-primary">
                    KES {cryptoResult?.amountKes?.toLocaleString()}
                  </span>
                </div>
                <div className="flex justify-between">
                  <span className="text-textColor/70">Network</span>
                  <span>{cryptoResult?.network}</span>
                </div>
                <div className="flex justify-between items-start gap-4">
                  <span className="text-textColor/70 shrink-0">Address</span>
                  <span className="break-all text-right text-xs">{cryptoResult?.address}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-textColor/70">Withdrawal ID</span>
                  <span className="text-xs">{cryptoResult?.withdrawalId}</span>
                </div>
              </div>
            )}

            {!isComplete && cryptoResult?.reason === "insufficient_funds" && (
              <div className="w-full rounded-lg bg-background/60 p-4 text-sm text-left space-y-2">
                <div className="flex justify-between">
                  <span className="text-textColor/70">Available Balance</span>
                  <span className="text-red-400 font-semibold">
                    {cryptoResult?.availableAmount} {cryptoResult?.availableAmountUnit}
                  </span>
                </div>
              </div>
            )}

            {!isComplete && cryptoResult?.reason === "amount_below_minimum" && (
              <div className="w-full rounded-lg bg-background/60 p-4 text-sm text-left space-y-2">
                <div className="flex justify-between">
                  <span className="text-textColor/70">Requested</span>
                  <span>{cryptoResult?.requestedAmount} {cryptoResult?.amountUnit}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-textColor/70">Minimum</span>
                  <span className="text-primary font-semibold">
                    {cryptoResult?.minWithdrawalAmount} {cryptoResult?.amountUnit}
                  </span>
                </div>
              </div>
            )}

            <button
              onClick={handleCryptoReset}
              className="w-full bg-primary text-black py-3 rounded-lg font-bold"
            >
              Make Another Withdrawal
            </button>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="bg-background text-[rgb(151,137,205)]/90 flex justify-center p-4">
      <div className="w-full max-w-md md:max-w-5xl bg-secondary rounded-2xl shadow-xl grid md:grid-cols-[240px_1fr] overflow-hidden">
        {/* Sidebar */}
        <aside className="hidden lg:block bg-gradient-to-b from-secondary to-background p-6">
          <h2 className="text-xl font-semibold mb-8">Wallet</h2>

          <button
            onClick={() => navigate("/deposit")}
            className="cursor-pointer w-full py-2.5 rounded-full mb-4 font-semibold text-textColor/80 border border-white/10"
          >
            Deposit
          </button>

          <button
            onClick={() => navigate("/withdraw")}
            className="cursor-pointer w-full py-2.5 bg-primary rounded-full text-black border border-white/10"
          >
            Withdraw
          </button>
        </aside>

        {/* Content */}
        <main className="p-6 md:p-8 space-y-6">
          <h1 className="text-2xl font-semibold">Withdraw</h1>

          <p className="text-primary font-semibold">
            Balance Withdrawable (KES) :{" "}
            {balance?.balance?.toLocaleString() ?? 0}
          </p>

          {/* Tabs */}
          <div className="flex gap-2 bg-background/60 p-1 rounded-lg">
            {TABS.map((tab) => (
              <button
                key={tab}
                onClick={() => setActiveTab(tab)}
                className={`flex-1 py-2 rounded-md text-sm font-semibold transition-colors ${
                  activeTab === tab
                    ? "bg-primary text-black"
                    : "text-textColor/70 hover:text-textColor"
                }`}
              >
                {tab}
              </button>
            ))}
          </div>

          {/* ── M-Pesa Tab ─────────────────────────────────────────────────── */}
          {activeTab === "M-Pesa" && (
            <>
              <input
                type="text"
                value={`MPESA Number: ${phone}`}
                readOnly
                disabled
                className="w-full border border-[rgb(151,137,205)]/20 rounded-lg px-5 py-3 cursor-not-allowed opacity-80"
              />

              <input
                value={amount}
                onChange={(e) => setAmount(e.target.value)}
                className="w-full rounded-lg px-5 py-3 border border-[rgb(151,137,205)]/90 placeholder:text-[rgb(151,137,205)]/90"
                placeholder="Amount (KES)"
              />

              <div className="rounded-lg bg-background/60 p-4 text-sm space-y-3">
                <p className="text-xs text-textColor/70">
                  Withholding Tax{" "}
                  <span className="font-semibold text-primary">5%</span>
                </p>

                <div className="flex justify-between">
                  <span>Withdraw Amount</span>
                  <span>KES {amount}</span>
                </div>

                <div className="flex justify-between">
                  <span>Tax Amount</span>
                  <span className="text-red-400">- KES {tax.toFixed(2)}</span>
                </div>

                <div className="flex justify-between">
                  <span>Withdraw Fee</span>
                  <span className="text-red-400">- KES {fee}</span>
                </div>

                <div className="border-t border-textColor/30 pt-3 flex justify-between font-semibold">
                  <span className="text-primary">Disbursed Amount</span>
                  <span className="text-primary">KES {disbursed.toFixed(2)}</span>
                </div>
              </div>

              <button
                onClick={handleWithdraw}
                disabled={isWithdrawing}
                className="w-full bg-primary text-black py-4 rounded-lg text-lg font-bold disabled:opacity-60"
              >
                {isWithdrawing ? "Processing..." : "Withdraw"}
              </button>

              <div className="rounded-sm bg-background/60 p-4 text-sm text-textColor/80 space-y-3">
                <div className="flex items-start gap-3">
                  <BsInfoCircle className="mt-0.5 text-primary text-lg shrink-0" />
                  <p>
                    Withdrawal range is{" "}
                    <span className="font-semibold text-primary">KES 100 – 70,000</span>.
                  </p>
                </div>

                <div className="flex items-start gap-3">
                  <BsInfoCircle className="mt-0.5 text-primary text-lg shrink-0" />
                  <p>
                    Funds are credited{" "}
                    <span className="font-semibold text-primary">instantly</span> to Mpesa.
                  </p>
                </div>
              </div>
            </>
          )}

          {/* ── Comet App Tab ──────────────────────────────────────────────── */}
          {activeTab === "Comet App" && (
            <>
              {/* Comet App Logo / Header */}
              <div className="flex flex-col items-center gap-3 bg-background/60 border border-[rgb(151,137,205)]/20 rounded-2xl p-6">
                <img
                  src="/Comet Logo.png"
                  alt="Comet App"
                  className="w-20 h-20 object-contain"
                />
                <div className="text-center">
                  <h3 className="text-lg font-bold text-[rgb(151,137,205)]">Comet App</h3>
                  <p className="text-xs text-[rgb(151,137,205)]/60 mt-0.5">Withdraw directly to your Comet account</p>
                </div>
              </div>

              <input
                type="email"
                value={cometEmail}
                onChange={(e) => setCometEmail(e.target.value)}
                className="w-full rounded-lg px-5 py-3 border border-[rgb(151,137,205)]/90 placeholder:text-[rgb(151,137,205)]/50 bg-transparent"
                placeholder="Enter your Comet App email"
              />

              <input
                type="number"
                value={cometWithdrawAmount}
                onChange={(e) => setCometWithdrawAmount(e.target.value)}
                min={1}
                className="w-full rounded-lg px-5 py-3 border border-[rgb(151,137,205)]/90 placeholder:text-[rgb(151,137,205)]/50 bg-transparent"
                placeholder="Enter amount (KES)"
              />

              <button
                type="button"
                onClick={() => toast("Comet App withdrawal coming soon!", { icon: "🚀" })}
                className="w-full bg-primary text-black py-4 rounded-lg text-lg font-bold"
              >
                Withdraw via Comet App
              </button>

              <div className="rounded-sm bg-background/60 p-4 text-sm text-textColor/80 space-y-3">
                <div className="flex items-start gap-3">
                  <BsInfoCircle className="mt-0.5 text-primary text-lg shrink-0" />
                  <p>
                    Funds are sent{" "}
                    <span className="font-semibold text-primary">instantly</span>{" "}
                    to your Comet App account.
                  </p>
                </div>
                <div className="flex items-start gap-3">
                  <BsInfoCircle className="mt-0.5 text-primary text-lg shrink-0" />
                  <p>
                    Make sure you use your registered{" "}
                    <span className="font-semibold text-primary">Comet App email</span>.
                  </p>
                </div>
              </div>
            </>
          )}

          {/* ── Crypto Tab ─────────────────────────────────────────────────── */}
          {activeTab === "Crypto (USDT)" && (
            <>
              <div className="flex items-center gap-3 bg-background/60 rounded-lg px-4 py-3">
                <SiTether className="text-2xl text-green-400 shrink-0" />
                <div>
                  <p className="text-sm font-semibold text-primary">USDT — TRC20 (Tron)</p>
                  <p className="text-xs text-textColor/60">Minimum withdrawal: 10 USDT</p>
                </div>
              </div>

              <input
                value={cryptoAddress}
                onChange={(e) => setCryptoAddress(e.target.value)}
                className="w-full rounded-lg px-5 py-3 border border-[rgb(151,137,205)]/90 placeholder:text-[rgb(151,137,205)]/50 bg-transparent"
                placeholder="TRC20 Wallet Address (e.g. TYoAs73k...)"
              />

              <input
                type="number"
                value={cryptoAmount}
                onChange={(e) => setCryptoAmount(e.target.value)}
                min={1}
                className="w-full rounded-lg px-5 py-3 border border-[rgb(151,137,205)]/90 placeholder:text-[rgb(151,137,205)]/50 bg-transparent"
                placeholder="Amount (USDT)"
              />

              <button
                onClick={handleCryptoWithdraw}
                disabled={isCryptoWithdrawing}
                className="w-full bg-primary text-black py-4 rounded-lg text-lg font-bold disabled:opacity-60"
              >
                {isCryptoWithdrawing ? "Processing..." : "Withdraw USDT"}
              </button>

              <div className="rounded-sm bg-background/60 p-4 text-sm text-textColor/80 space-y-3">
                <div className="flex items-start gap-3">
                  <BsInfoCircle className="mt-0.5 text-primary text-lg shrink-0" />
                  <p>
                    Only send to a valid{" "}
                    <span className="font-semibold text-primary">TRC20 (Tron)</span> address.
                    Sending to the wrong network will result in permanent loss of funds.
                  </p>
                </div>

                <div className="flex items-start gap-3">
                  <BsInfoCircle className="mt-0.5 text-primary text-lg shrink-0" />
                  <p>
                    Minimum withdrawal is{" "}
                    <span className="font-semibold text-primary">10 USDT</span>.
                  </p>
                </div>
              </div>
            </>
          )}
        </main>
      </div>
    </div>
  );
}
