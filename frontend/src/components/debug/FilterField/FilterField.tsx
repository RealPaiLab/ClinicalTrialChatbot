import { Input } from '@/components/ui/input';

interface FilterFieldProps {
  label: string;
  value: string;
  onChange: (value: string) => void;
  placeholder: string;
}

function FilterField({ label, value, onChange, placeholder }: FilterFieldProps) {
  return (
    <label className="flex flex-col gap-1">
      <span className="text-eyebrow text-muted-foreground">{label}</span>
      <Input
        value={value}
        onChange={(event) => onChange(event.target.value)}
        placeholder={placeholder}
        className="h-8 text-sm"
      />
    </label>
  );
}

export default FilterField;
