export interface MoreInformationItem {
  title: string;
  text: string;
}

export interface MoreInformation {
  id: number;
  title: string;
  content: MoreInformationItem[];
}
export interface AccordionProps {
  items: MoreInformation[];
}
