export type SidebarTab = "round" | "overall";

// The "This Round" / "Overall" tabs. The active tab has an underline.
export function RoundTabs({
  tab,
  onTabChange,
}: {
  tab: SidebarTab;
  onTabChange: (tab: SidebarTab) => void;
}) {
  return (
    <div className="flex gap-4 border-b border-white/15">
      <TabButton label="This Round" active={tab === "round"} onClick={() => onTabChange("round")} />
      <TabButton label="Overall" active={tab === "overall"} onClick={() => onTabChange("overall")} />
    </div>
  );
}

function TabButton({
  label,
  active,
  onClick,
}: {
  label: string;
  active: boolean;
  onClick: () => void;
}) {
  return (
    <button
      type="button"
      onClick={onClick}
      className={`-mb-px min-h-[44px] border-b-2 px-1 text-sm font-medium ${
        active
          ? "border-white text-white"
          : "border-transparent text-white/60 hover:text-white/80"
      }`}
    >
      {label}
    </button>
  );
}
