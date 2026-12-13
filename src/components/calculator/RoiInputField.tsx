import { Input } from "@/components/ui/input";
import { Slider } from "@/components/ui/slider";

type RoiInputFieldProps = {
  id: string;
  label: string;
  unit?: string;
  value: number;
  min: number;
  max: number;
  step: number;
  onChange: (value: number, fromSlider: boolean) => void;
};

export const RoiInputField = ({ id, label, unit, value, min, max, step, onChange }: RoiInputFieldProps) => (
  <div className="space-y-3">
    <div className="flex items-center justify-between gap-4">
      <label htmlFor={id} className="text-sm font-medium text-foreground">
        {label}
      </label>
      <div className="flex items-center gap-2">
        <Input
          id={id}
          type="number"
          min={min}
          max={max}
          step={step}
          value={value}
          className="w-28 text-right"
          onChange={(event) => onChange(Number(event.target.value), false)}
        />
        {unit && <span className="w-6 text-sm text-muted-foreground">{unit}</span>}
      </div>
    </div>
    <Slider
      value={[value]}
      min={min}
      max={max}
      step={step}
      aria-label={label}
      onValueChange={(next) => onChange(next[0], true)}
    />
  </div>
);
