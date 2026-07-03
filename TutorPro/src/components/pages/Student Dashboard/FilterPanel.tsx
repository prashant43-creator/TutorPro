import React from "react";
import { Slider, Select, Button } from "antd";
import { SlidersHorizontal } from "lucide-react";

const { Option } = Select;

const FilterPanel = ({
  selectedSubject,
  setSelectedSubject,
  maxFees,
  setMaxFees,
  minExperience,
  setMinExperience,
  selectedSlot,
  setSelectedSlot,
  selectedLanguage,
  setSelectedLanguage,
  handleResetFilters,
}) => {
  const subjectOptions = [
    { value: "All", label: "All subject" },
    { value: "Mathematics", label: "Mathematics" },
    { value: "Physics", label: "Physics" },
    { value: "Chemistry", label: "Chemistry" },
    { value: "Computer Science", label: "Computer Science" },
    { value: "English", label: "English" },
    { value: "Biology", label: "Biology" },
  ];

  const experienceOptions = [

    { value: 2, label: "2+ Varshacha Anubhav" },
    { value: 4, label: "4+ Varshacha Anubhav" },
    { value: 6, label: "6+ Varshacha Anubhav" },
  ];

  const slotOptions = [
    { value: "Morning (8AM - 10AM)", label: "Morning (8AM - 10AM)" },
    { value: "Afternoon (2PM - 4PM)", label: "Afternoon (2PM - 4PM)" },
    { value: "Evening (6PM - 8PM)", label: "Evening (6PM - 8PM)" },
  ];

  const languageOptions = [
    { value: "All", label: "All" },
    { value: "English", label: "English" },
    { value: "Hindi", label: "Hindi" },
    { value: "Marathi", label: "Marathi" },
  ];

  return (
    <div className="space-y-5">
      {/* Subject Filter Option */}
      <div className="space-y-2">
        <label className="text-xs font-medium text-slate-500">
          Subject
        </label>
        <Select
          value={selectedSubject}
          onChange={setSelectedSubject}
          className="w-full mt-1!"
        >
          {subjectOptions.map((opt) => (
            <Option key={opt.value} value={opt.value}>
              {opt.label}
            </Option>
          ))}
        </Select>
      </div>

      {/* Backend price LTE filter (maxFees) */}
      <div className="space-y-1.5">
        <label className="text-xs font-medium text-slate-500">
          Max Fees
        </label>
        <Slider min={100} max={2000} value={maxFees} onChange={setMaxFees} />
        <div className="flex justify-between text-[14px] font-medium text-slate-400">
          <span>₹100</span>
          <span>₹{maxFees === 2000 ? "2000+" : maxFees}</span>
        </div>
      </div>

      {/* Backend experience GTE filter (minExperience) */}
      <div className="space-y-1.5">
        <label className="text-xs font-medium text-slate-500">
         Min Experience
        </label>
        <Select
          value={minExperience}
          onChange={setMinExperience}
          className="w-full"
        >
          {experienceOptions.map((opt) => (
            <Option key={opt.value} value={opt.value}>
              {opt.label}
            </Option>
          ))}
        </Select>
      </div>

      {/* Backend availableSlots list query selection */}
      <div className="space-y-1.5">
        <label className="text-xs font-medium text-slate-500">
          Available Slot
        </label>
        <Select
          placeholder="Slot select kara"
          value={selectedSlot}
          onChange={setSelectedSlot}
          className="w-full! mt-1!"
          allowClear
        >
          {slotOptions.map((opt) => (
            <Option key={opt.value} value={opt.value}>
              {opt.label}
            </Option>
          ))}
        </Select>
      </div>

      {/* Language filter */}
      <div className="space-y-1.5">
        <label className="text-xs font-medium text-slate-500">
         Language
        </label>
        <Select
          value={selectedLanguage}
          onChange={setSelectedLanguage}
          className="w-full"
        >
          {languageOptions.map((opt) => (
            <Option key={opt.value} value={opt.value}>
              {opt.label}
            </Option>
          ))}
        </Select>
      </div>

      <div className="space-y-2 pt-4">
        <Button
          type="primary"
          className="w-full h-10 bg-indigo-600! hover:bg-indigo-500! border-none! font-medium! text-xs rounded-xl shadow-sm"
        >
          Apply Filteres
        </Button>

        <Button
          type="link"
          onClick={handleResetFilters}
          className="w-full! h-10! text-xs text-slate-500! font-medium! block! text-center!"
        >
          Reset All
        </Button>
      </div>
    </div>
  );
};

export default FilterPanel;
