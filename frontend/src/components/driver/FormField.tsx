type Props = {
  label: string;
  error?: string;
  children: React.ReactNode;
};

export default function FormField({ label, error, children }: Props) {
  return (
    <div className="space-y-1">
      <label className="block text-sm font-medium text-gray-700">{label}</label>
      {children}
      {error && <p className="text-xs text-red-600">{error}</p>}
    </div>
  );
}
