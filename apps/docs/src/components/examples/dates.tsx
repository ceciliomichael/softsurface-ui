"use client";
import { useState } from "react";
import {
  Calendar,
  Card,
  DatePicker,
  DateRangePicker,
  TimePicker,
  DateTimePicker,
  type DateRange,
} from "../../../../../packages/ui/src";
import type { ComponentExample } from "./types";

function CalendarPreview() {
  const [date, setDate] = useState<string | null>("2026-12-04");
  const [range, setRange] = useState<DateRange>({
    start: "2026-12-07",
    end: "2026-12-11",
  });
  const [multiple, setMultiple] = useState(["2026-12-02", "2026-12-09"]);
  return (
    <div
      className="example-row"
      style={{
        justifyContent: "center",
        alignItems: "start",
        maxWidth: "100%",
      }}
    >
      <div style={{ display: "grid", gap: 6, minWidth: 0, maxWidth: "100%" }}>
        <small>Single date</small>
        <Card style={{ padding: 12, width: "fit-content", maxWidth: "100%" }}>
          <Calendar value={date} onValueChange={setDate} />
        </Card>
      </div>
      <div style={{ display: "grid", gap: 6, minWidth: 0, maxWidth: "100%" }}>
        <small>Date range</small>
        <Card style={{ padding: 12, width: "fit-content", maxWidth: "100%" }}>
          <Calendar mode="range" value={range} onValueChange={setRange} />
        </Card>
      </div>
      <div style={{ display: "grid", gap: 6, minWidth: 0, maxWidth: "100%" }}>
        <small>Multiple dates</small>
        <Card style={{ padding: 12, width: "fit-content", maxWidth: "100%" }}>
          <Calendar
            mode="multiple"
            value={multiple}
            onValueChange={setMultiple}
          />
        </Card>
      </div>
    </div>
  );
}
function DatePreview() {
  const [date, setDate] = useState<string | null>(null);
  return (
    <div className="example-fields">
      <DatePicker label="Due date" value={date} onValueChange={setDate} />
      <DatePicker label="Disabled date" disabled />
      <small>Selected: {date ?? "None"}</small>
    </div>
  );
}
function RangePreview() {
  const [range, setRange] = useState<DateRange>({ start: null, end: null });
  return (
    <div className="example-fields">
      <DateRangePicker
        label="Project dates"
        value={range}
        onValueChange={setRange}
        presets={[
          {
            label: "This week",
            value: { start: "2026-12-01", end: "2026-12-07" },
          },
        ]}
      />
      <small>
        {range.start ?? "Start date"} to {range.end ?? "End date"}
      </small>
    </div>
  );
}
function TimePreview() {
  const [time, setTime] = useState("09:30");
  return (
    <div className="example-fields">
      <TimePicker
        label="Meeting time"
        value={time}
        onValueChange={setTime}
        minuteStep={5}
      />
      <TimePicker
        label="24-hour time"
        format="24h"
        defaultValue="14:45"
        minuteStep={15}
      />
      <small>Selected: {time}</small>
    </div>
  );
}
function DateTimePreview() {
  const [value, setValue] = useState<string | null>(null);
  return (
    <div className="example-fields">
      <DateTimePicker
        label="Schedule"
        value={value}
        onValueChange={setValue}
        minuteStep={5}
      />
      <small>Selected: {value ?? "None"}</small>
    </div>
  );
}
const dateOptions = [
  ["locale", "string", "browser locale"],
  ["weekStartsOn", "0 | 1 | 2 | 3 | 4 | 5 | 6", "0"],
  ["min / max", "YYYY-MM-DD", "optional"],
  ["disabledDates", "(date: string) => boolean", "optional"],
  ["disabled", "boolean", "false"],
];
const pickerOptions = [
  ["label", "string", "required"],
  ["placeholder", "string", "component default"],
  ["name / form", "string", "optional"],
  ["size", "sm | md | lg", "md"],
  ["open / defaultOpen", "boolean", "false"],
  ["onOpenChange", "(open: boolean) => void", "optional"],
];
const timeOptions = [
  ["format", "12h | 24h", "12h"],
  ["minuteStep", "number", "1"],
];
export const dateExamples: ComponentExample[] = [
  {
    id: "calendar",
    name: "Calendar",
    group: "Forms",
    description:
      "A compact date grid with single, multiple and range selection. Arrow keys move between days, Page Up and Page Down change months.",
    code: '<Card style={{ padding: 12, width: "fit-content" }}>\n  <Calendar defaultValue="2026-12-04" />\n</Card>\n<Card style={{ padding: 12, width: "fit-content" }}>\n  <Calendar mode="range" defaultValue={{ start: "2026-12-07", end: "2026-12-11" }} />\n</Card>\n<Card style={{ padding: 12, width: "fit-content" }}>\n  <Calendar mode="multiple" defaultValue={["2026-12-02", "2026-12-09"]} />\n</Card>',
    api: [
      ["mode", "single | multiple | range", "single"],
      [
        "value / defaultValue",
        "string | null, string[], or DateRange",
        "mode-specific empty",
      ],
      ["onValueChange", "callback matching mode", "optional"],
      ["month / defaultMonth", "YYYY-MM-DD", "selected month or today"],
      ["onMonthChange", "(month: string) => void", "optional"],
      ...dateOptions,
    ],
    Preview: CalendarPreview,
  },
  {
    id: "date-picker",
    name: "Date Picker",
    group: "Forms",
    description:
      "Select a local calendar date in a floating panel. Named fields submit YYYY-MM-DD without timezone conversion.",
    code: '<DatePicker label="Due date" name="dueDate" defaultValue="2026-12-04" />',
    api: [
      ["value / defaultValue", "string | null", "null"],
      ["onValueChange", "(value: string | null) => void", "optional"],
      ...pickerOptions,
      ...dateOptions,
    ],
    Preview: DatePreview,
  },
  {
    id: "date-range-picker",
    name: "Date Range Picker",
    group: "Forms",
    description:
      "Select start and end dates, with optional range presets. Completed ranges submit JSON through a named hidden field.",
    code: '<DateRangePicker label="Project dates" name="dates" presets={[{ label: "First week", value: { start: "2026-12-01", end: "2026-12-07" } }]} />',
    api: [
      ["value / defaultValue", "DateRange { start, end }", "both null"],
      ["onValueChange", "(value: DateRange) => void", "optional"],
      ["presets", "DateRangePreset[]", "[]"],
      ...pickerOptions,
      ...dateOptions,
    ],
    Preview: RangePreview,
  },
  {
    id: "time-picker",
    name: "Time Picker",
    group: "Forms",
    description:
      "Choose hours and minutes using the existing dropdown controls. Values use HH:mm in 24-hour notation regardless of display format.",
    code: '<TimePicker label="Meeting time" defaultValue="09:30" minuteStep={5} />\n<TimePicker label="24-hour time" format="24h" defaultValue="14:45" />',
    api: [
      ["label", "string", "required"],
      ["value / defaultValue", "HH:mm", "09:00"],
      ["onValueChange", "(value: string) => void", "optional"],
      ["name / form", "string", "optional"],
      ["size", "sm | md | lg", "md"],
      ["disabled", "boolean", "false"],
      ...timeOptions,
    ],
    Preview: TimePreview,
  },
  {
    id: "date-time-picker",
    name: "Date Time Picker",
    group: "Forms",
    description:
      "Choose a local date and time in one floating panel. Apply commits the draft, while Cancel discards it. Values use YYYY-MM-DDTHH:mm.",
    code: '<DateTimePicker label="Schedule" name="schedule" minuteStep={5} />',
    api: [
      ["value / defaultValue", "string | null", "null"],
      ["onValueChange", "(value: string | null) => void", "optional"],
      ...pickerOptions,
      ...dateOptions,
      ...timeOptions,
    ],
    Preview: DateTimePreview,
  },
];
