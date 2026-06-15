interface BadgeProps {
  text: string;
  color: "green" | "yellow" | "red";
}

const colorClasses = {
  green: "bg-green-100 text-green-700 dark:bg-green-900/30 dark:text-green-400",
  yellow: "bg-yellow-100 text-yellow-700 dark:bg-yellow-900/30 dark:text-yellow-400",
  red: "bg-red-100 text-red-700 dark:bg-red-900/30 dark:text-red-400",
};

const Badge = ({ text, color }: BadgeProps) => (
  <span className={`px-2 py-1 rounded-full text-xs font-medium ${colorClasses[color]}`}>
    {text}
  </span>
);

export default Badge;