type Props = {
  title: string;
  icon: React.ComponentType<{ className?: string }>;
  children: React.ReactNode;
};

export default function FormSection({ title, icon: Icon, children }: Props) {
  return (
    <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-5 space-y-4">
      <h2 className="font-semibold text-gray-800 flex items-center gap-2">
        <Icon className="w-4 h-4 text-emerald-600" />
        {title}
      </h2>
      {children}
    </div>
  );
}
