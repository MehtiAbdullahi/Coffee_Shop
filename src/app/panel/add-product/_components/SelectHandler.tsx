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
}

const SelectHandler = ({ items, sgClass, stClass }: SelectProps) => {
  return (
    <div className="">
      <Select items={items}>
        <SelectTrigger className={stClass}>
          <SelectValue />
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
