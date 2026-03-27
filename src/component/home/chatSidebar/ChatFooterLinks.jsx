export default function ChatFooterLinks({ onOpenRules }) {
  return (
    <div className="flex justify-between text-xs px-5 py-2 text-[rgb(151,137,205)]/90  bg-secondary border-t border-[#221c45]">
      <h3
        onClick={onOpenRules}
        className="text-xs font-semibold cursor-pointer"
      >
        Chat Rules
      </h3>
    </div>
  );
}
