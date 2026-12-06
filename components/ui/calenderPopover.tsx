import { useState } from "react";
import { Button } from "./button";
import { Calendar } from "./calendar";
import { Popover, PopoverContent, PopoverTrigger } from "./popover";
import { DateRange } from "react-day-picker";

export function CalenderPopover() {
  const [range, setRange] = useState<DateRange | undefined>();

  return (
    <div>
      <Popover>
        <PopoverTrigger asChild>
          <Button variant="outline">Time</Button>
        </PopoverTrigger>
        <PopoverContent className="w-auto p-0" align="start">
          <Calendar
            mode="range"
            selected={range}
            onSelect={setRange}
            numberOfMonths={2}
          />
        </PopoverContent>
      </Popover>
    </div>
  );
}
