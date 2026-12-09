import type { ComponentProps, ChangeEventHandler } from "react";
import { expectTypeOf, it } from "vitest";
import {
  Accordion,
  Alert,
  AlertDialog,
  Avatar,
  Badge,
  Breadcrumb,
  Button,
  IconButton,
  ButtonGroup,
  Card,
  Checkbox,
  Dialog,
  CommandPalette,
  type CommandPaletteProps,
  Drawer,
  Dropdown,
  DropdownMenu,
  EmptyState,
  FormField,
  Input,
  Textarea,
  NumberInput,
  Pagination,
  Popover,
  Progress,
  Questionnaire,
  RadioGroup,
  Select,
  Separator,
  Skeleton,
  Slider,
  RangeSlider,
  ColorPicker,
  type ColorPickerProps,
  Calendar,
  DatePicker,
  DateRangePicker,
  DateTimePicker,
  TimePicker,
  Spinner,
  Switch,
  Table,
  Tabs,
  Stepper,
  Sidebar,
  FindReplace,
  type FindReplaceProps,
  CodeEditor,
  type CodeEditorProps,
  SidebarHeader,
  SidebarBrand,
  SidebarFooter,
  SidebarContent,
  SidebarToggle,
  SidebarGroup,
  SidebarItem,
  SidebarDrawer,
  Toast,
  Toggle,
  ToggleGroup,
  Tooltip,
  type AccordionProps,
  type AlertProps,
  type AlertDialogProps,
  type AvatarProps,
  type BadgeProps,
  type BreadcrumbProps,
  type ButtonProps,
  type IconButtonProps,
  type ButtonGroupProps,
  type CardProps,
  type CheckboxProps,
  type DialogProps,
  type DrawerProps,
  type DropdownProps,
  type DropdownMenuProps,
  type EmptyStateProps,
  type FormFieldProps,
  type InputProps,
  type TextareaProps,
  type NumberInputProps,
  type PaginationProps,
  type PopoverProps,
  type ProgressProps,
  type QuestionnaireProps,
  type RadioGroupProps,
  type SelectProps,
  type SeparatorProps,
  type SkeletonProps,
  type SliderProps,
  type RangeSliderProps,
  type CalendarProps,
  type DatePickerProps,
  type DateRangePickerProps,
  type DateTimePickerProps,
  type TimePickerProps,
  type FieldVariant,
  type SpinnerProps,
  type SwitchProps,
  type TableProps,
  type TabsProps,
  type StepperProps,
  type SidebarProps,
  type SidebarSectionProps,
  type SidebarBrandProps,
  type SidebarContentProps,
  type SidebarToggleProps,
  type SidebarGroupProps,
  type SidebarItemProps,
  type SidebarDrawerProps,
  type StepperIndicatorContext,
  type StepperState,
  type ToastProps,
  type ToggleProps,
  type ToggleGroupProps,
  type TooltipProps,
} from "../src";

it("exports a typed props contract for every component", () => {
  expectTypeOf<
    ComponentProps<typeof CommandPalette>
  >().toEqualTypeOf<CommandPaletteProps>();
  expectTypeOf<
    ComponentProps<typeof ColorPicker>
  >().toEqualTypeOf<ColorPickerProps>();
  expectTypeOf<
    ComponentProps<typeof Accordion>
  >().toEqualTypeOf<AccordionProps>();
  expectTypeOf<ComponentProps<typeof Alert>>().toEqualTypeOf<AlertProps>();
  expectTypeOf<
    ComponentProps<typeof AlertDialog>
  >().toEqualTypeOf<AlertDialogProps>();
  expectTypeOf<ComponentProps<typeof Avatar>>().toEqualTypeOf<AvatarProps>();
  expectTypeOf<ComponentProps<typeof Badge>>().toEqualTypeOf<BadgeProps>();
  expectTypeOf<
    ComponentProps<typeof Breadcrumb>
  >().toEqualTypeOf<BreadcrumbProps>();
  expectTypeOf<ComponentProps<typeof Button>>().toEqualTypeOf<ButtonProps>();
  expectTypeOf<
    ComponentProps<typeof IconButton>
  >().toEqualTypeOf<IconButtonProps>();
  expectTypeOf<
    ComponentProps<typeof ButtonGroup>
  >().toEqualTypeOf<ButtonGroupProps>();
  expectTypeOf<ComponentProps<typeof Card>>().toEqualTypeOf<CardProps>();
  expectTypeOf<
    ComponentProps<typeof Checkbox>
  >().toEqualTypeOf<CheckboxProps>();
  expectTypeOf<ComponentProps<typeof Dialog>>().toEqualTypeOf<DialogProps>();
  expectTypeOf<ComponentProps<typeof Drawer>>().toEqualTypeOf<DrawerProps>();
  expectTypeOf<
    ComponentProps<typeof Dropdown>
  >().toEqualTypeOf<DropdownProps>();
  expectTypeOf<
    ComponentProps<typeof DropdownMenu>
  >().toEqualTypeOf<DropdownMenuProps>();
  expectTypeOf<
    ComponentProps<typeof EmptyState>
  >().toEqualTypeOf<EmptyStateProps>();
  expectTypeOf<
    ComponentProps<typeof FormField>
  >().toEqualTypeOf<FormFieldProps>();
  expectTypeOf<ComponentProps<typeof Input>>().toEqualTypeOf<InputProps>();
  expectTypeOf<
    ComponentProps<typeof Textarea>
  >().toEqualTypeOf<TextareaProps>();
  expectTypeOf<
    ComponentProps<typeof NumberInput>
  >().toEqualTypeOf<NumberInputProps>();
  expectTypeOf<
    ComponentProps<typeof Pagination>
  >().toEqualTypeOf<PaginationProps>();
  expectTypeOf<ComponentProps<typeof Popover>>().toEqualTypeOf<PopoverProps>();
  expectTypeOf<
    ComponentProps<typeof Progress>
  >().toEqualTypeOf<ProgressProps>();
  expectTypeOf<
    ComponentProps<typeof Questionnaire>
  >().toEqualTypeOf<QuestionnaireProps>();
  expectTypeOf<
    ComponentProps<typeof RadioGroup>
  >().toEqualTypeOf<RadioGroupProps>();
  expectTypeOf<ComponentProps<typeof Select>>().toEqualTypeOf<SelectProps>();
  expectTypeOf<
    ComponentProps<typeof Separator>
  >().toEqualTypeOf<SeparatorProps>();
  expectTypeOf<
    ComponentProps<typeof Skeleton>
  >().toEqualTypeOf<SkeletonProps>();
  expectTypeOf<ComponentProps<typeof Slider>>().toEqualTypeOf<SliderProps>();
  expectTypeOf<
    ComponentProps<typeof RangeSlider>
  >().toEqualTypeOf<RangeSliderProps>();
  expectTypeOf<
    ComponentProps<typeof Calendar>
  >().toEqualTypeOf<CalendarProps>();
  expectTypeOf<
    ComponentProps<typeof DatePicker>
  >().toEqualTypeOf<DatePickerProps>();
  expectTypeOf<
    ComponentProps<typeof DateRangePicker>
  >().toEqualTypeOf<DateRangePickerProps>();
  expectTypeOf<
    ComponentProps<typeof DateTimePicker>
  >().toEqualTypeOf<DateTimePickerProps>();
  expectTypeOf<
    ComponentProps<typeof TimePicker>
  >().toEqualTypeOf<TimePickerProps>();
  expectTypeOf<ComponentProps<typeof Spinner>>().toEqualTypeOf<SpinnerProps>();
  expectTypeOf<ComponentProps<typeof Switch>>().toEqualTypeOf<SwitchProps>();
  expectTypeOf<ComponentProps<typeof Table>>().toEqualTypeOf<TableProps>();
  expectTypeOf<ComponentProps<typeof Tabs>>().toEqualTypeOf<TabsProps>();
  expectTypeOf<ComponentProps<typeof Stepper>>().toEqualTypeOf<StepperProps>();
  expectTypeOf<ComponentProps<typeof Sidebar>>().toEqualTypeOf<SidebarProps>();
  expectTypeOf<
    ComponentProps<typeof FindReplace>
  >().toEqualTypeOf<FindReplaceProps>();
  expectTypeOf<
    ComponentProps<typeof CodeEditor>
  >().toEqualTypeOf<CodeEditorProps>();
  expectTypeOf<
    "lineNumbers" extends keyof TextareaProps ? true : false
  >().toEqualTypeOf<false>();
  expectTypeOf<
    ComponentProps<typeof SidebarHeader>
  >().toEqualTypeOf<SidebarSectionProps>();
  expectTypeOf<
    ComponentProps<typeof SidebarBrand>
  >().toEqualTypeOf<SidebarBrandProps>();
  expectTypeOf<
    ComponentProps<typeof SidebarFooter>
  >().toEqualTypeOf<SidebarSectionProps>();
  expectTypeOf<
    ComponentProps<typeof SidebarContent>
  >().toEqualTypeOf<SidebarContentProps>();
  expectTypeOf<
    ComponentProps<typeof SidebarToggle>
  >().toEqualTypeOf<SidebarToggleProps>();
  expectTypeOf<
    ComponentProps<typeof SidebarGroup>
  >().toEqualTypeOf<SidebarGroupProps>();
  expectTypeOf<
    ComponentProps<typeof SidebarItem>
  >().toEqualTypeOf<SidebarItemProps>();
  expectTypeOf<
    ComponentProps<typeof SidebarDrawer>
  >().toEqualTypeOf<SidebarDrawerProps>();
  expectTypeOf<ComponentProps<typeof Toast>>().toEqualTypeOf<ToastProps>();
  expectTypeOf<ComponentProps<typeof Toggle>>().toEqualTypeOf<ToggleProps>();
  expectTypeOf<
    ComponentProps<typeof ToggleGroup>
  >().toEqualTypeOf<ToggleGroupProps>();
  expectTypeOf<ComponentProps<typeof Tooltip>>().toEqualTypeOf<TooltipProps>();
});

it("preserves native event types and discriminates value callbacks", () => {
  expectTypeOf<NonNullable<StepperProps["onValueChange"]>>().toEqualTypeOf<
    (value: string) => void
  >();
  expectTypeOf<
    StepperIndicatorContext["state"]
  >().toEqualTypeOf<StepperState>();
  expectTypeOf<NonNullable<ButtonProps["align"]>>().toEqualTypeOf<
    "start" | "center" | "end"
  >();
  expectTypeOf<NonNullable<ButtonProps["wrap"]>>().toEqualTypeOf<boolean>();
  expectTypeOf<
    NonNullable<InputProps["variant"]>
  >().toEqualTypeOf<FieldVariant>();
  expectTypeOf<
    NonNullable<DatePickerProps["variant"]>
  >().toEqualTypeOf<FieldVariant>();
  expectTypeOf<NonNullable<RangeSliderProps["onValueChange"]>>().toEqualTypeOf<
    (value: [number, number]) => void
  >();
  expectTypeOf<NonNullable<InputProps["onChange"]>>().toEqualTypeOf<
    ChangeEventHandler<HTMLInputElement>
  >();
  expectTypeOf<NonNullable<InputProps["onValueChange"]>>().toEqualTypeOf<
    (value: string) => void
  >();
  expectTypeOf<NonNullable<CheckboxProps["onCheckedChange"]>>().toEqualTypeOf<
    (checked: boolean) => void
  >();
  expectTypeOf<NonNullable<NumberInputProps["onValueChange"]>>().toEqualTypeOf<
    (value: number | null) => void
  >();
  expectTypeOf<NonNullable<DialogProps["onOpenChange"]>>().toEqualTypeOf<
    (open: boolean) => void
  >();
  expectTypeOf<
    NonNullable<
      Extract<ToggleGroupProps, { type: "multiple" }>["onValueChange"]
    >
  >().toEqualTypeOf<(value: string[]) => void>();
  expectTypeOf<
    NonNullable<
      Exclude<ToggleGroupProps, { type: "multiple" }>["onValueChange"]
    >
  >().toEqualTypeOf<(value: string | null) => void>();
});
