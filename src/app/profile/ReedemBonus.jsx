import { FaGift, FaInfoCircle } from "react-icons/fa";
import { useForm } from "react-hook-form";
import { useSearchParams } from "react-router-dom";
import Footer from "../../component/Footer";
import { BounceLoading } from "respinner";
import useRedeemBonus from "../../hooks/usePayment";
import toast from "react-hot-toast";
import { useState } from "react";
import { Select } from "antd";
import GoBack from "../../component/GoBack";

const { Option } = Select;

function RedeemBonus() {
  const { register, handleSubmit, reset } = useForm();
  const { redeemingBonus, isLoading } = useRedeemBonus();
  const [searchParams] = useSearchParams();

  // Get type from URL (?type=cashback/referral)
  const urlType = searchParams.get("type");
  const [bonusType, setBonusType] = useState(urlType || "");

  const onSubmit = (data) => {
    const amount = Number(data.amount);
    if (!amount || amount <= 0) {
      return toast.error("Please enter a valid redeem amount");
    }

    if (!bonusType) {
      return toast.error("Please select a bonus type to redeem");
    }

    redeemingBonus(
      { type: bonusType, amount },
      {
        onSuccess: (res) => {
          if (res?.status) {
            reset();
            // toast.success("Bonus redeemed successfully!");
          }
        },
      }
    );
  };

  return (
    <>
      <GoBack />
      <div className=" bg-background px-4 py-6">
        <div className="w-full max-w-lg mx-auto">
          {/* Header */}
          <div className="flex items-center gap-3 mb-6">
            <div className="bg-primary/20 p-2.5 rounded-md">
              <FaGift className="text-primary text-xl" />
            </div>
            <h1 className="text-xl font-semibold text-[rgb(151,137,205)]/90">
              Redeem Bonus
            </h1>
          </div>

          {/* Form Card */}
          <div className="bg-secondary/50 border border-[rgb(151,137,205)]/20 rounded-md p-5">
            <form onSubmit={handleSubmit(onSubmit)} className="space-y-5">
              {/* Bonus Type Dropdown */}
              {!urlType && (
                <div>
                  <label className="block text-sm font-medium text-[rgb(151,137,205)]/90 mb-2">
                    Bonus Type
                  </label>
                  <Select
                    value={bonusType || undefined}
                    onChange={(value) => setBonusType(value)}
                    placeholder="Select bonus type"
                    size="large"
                    className="w-full"
                  >
                    <Option value="referral">Referral Bonus</Option>
                    <Option value="cashback">Cashback Bonus</Option>
                  </Select>
                </div>
              )}

              {/* Amount Input */}
              <div>
                <label className="block text-sm font-medium text-[rgb(151,137,205)]/90 mb-2">
                  Amount (KES)
                </label>
                <input
                  type="number"
                  placeholder="Enter amount"
                  {...register("amount", { required: true, min: 1 })}
                  className="w-full bg-background border border-[rgb(151,137,205)]/20 rounded-md px-4 py-3 text-[rgb(151,137,205)]/90 placeholder-gray-500 focus:outline-none focus:border-primary transition"
                />
              </div>

              {/* Redeem Button */}
              <button
                type="submit"
                disabled={isLoading}
                className={`w-full font-semibold py-3 rounded-md transition cursor-pointer flex justify-center items-center ${
                  isLoading
                    ? "bg-primary/50 text-black cursor-not-allowed"
                    : "bg-primary text-black hover:bg-primary/90"
                }`}
              >
                {isLoading ? (
                  <BounceLoading fill="#000" barHeight={12} />
                ) : (
                  "Redeem"
                )}
              </button>
            </form>
          </div>

          {/* Rules Section */}
          <div className="mt-6">
            <h2 className="text-sm font-semibold text-[rgb(151,137,205)]/90 flex items-center gap-2 mb-3">
              <FaInfoCircle className="text-[rgb(151,137,205)]/70" /> Important
            </h2>
            <div className="bg-secondary/30 border border-[rgb(151,137,205)]/10 rounded-md p-4">
              <ul className="text-[rgb(151,137,205)]/70 space-y-2 text-sm">
                <li>• Account must be active within the last 30 days</li>
                <li>• Minimum bonus wallet balance: KES 10</li>
                <li>
                  • Bonus can only be used on{" "}
                  <span className="text-primary">Aviator</span>
                </li>
              </ul>
            </div>
          </div>
        </div>
      </div>
      <Footer />
    </>
  );
}

export default RedeemBonus;
