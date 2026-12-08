import {
  Select,
  SelectContent,
  SelectGroup,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";

interface itemsType {
  label: string;
  value: string | null;
}

interface SelectProps {
  items: itemsType[];
  sgClass: string;
  stClass: string;
  value?: string;
  onValueChange?: (value: string | null) => void;
}

const SelectHandler = ({
  items,
  sgClass,
  stClass,
  value,
  onValueChange,
}: SelectProps) => {
  return (
    <div>
      <Select value={value} onValueChange={onValueChange}>
        <SelectTrigger className={stClass}>
          <SelectValue placeholder="Select an option" />
        </SelectTrigger>

        <SelectContent className={sgClass}>
          <SelectGroup>
            {items.map((item) => (
              <SelectItem key={item.value} value={item.value}>
                {item.label}
              </SelectItem>
            ))}
          </SelectGroup>
        </SelectContent>
      </Select>
    </div>
  );
};

export default SelectHandler;
