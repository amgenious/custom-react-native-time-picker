import { FC } from "react";

interface CustomTimePickerProps {
  onTimeSelected?: (time: string) => void;
}

declare const CustomTimePicker: FC<CustomTimePickerProps>;

export default CustomTimePicker;
