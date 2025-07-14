interface InfoCardItemProps {
  icon: string;
  label: string;
  value?: string | React.ReactNode;
  action?: React.ReactNode;
}

export const InfoCardItem = ({
  icon,
  label,
  value,
  action,
}: InfoCardItemProps) => {
  return (
    <div className="flex flex-col lg:flex-row lg:items-center w-full gap-2">
      {/* Icon, label and value block */}
      <div className="flex flex-col sm:flex-row items-center gap-2 w-full lg:w-auto justify-center lg:justify-start">
        <img src={icon} alt={label} className="w-6 h-6" />
        <span className="text-center lg:text-start font-normal">{label}</span>
        {value && <span className="ml-2">{value}</span>}
      </div>

      {/* Action block */}
      {action && (
        <div className="w-full lg:w-auto flex justify-center lg:justify-start">
          {action}
        </div>
      )}
    </div>
  );
};
