import React from 'react';
import { ShieldAlert } from 'lucide-react';
import { FOOD_SAFETY_DECLARATIONS } from '../../data/kitchenMockData';

/**
 * Mandatory food safety declaration checkboxes and optional allergen field.
 */
export function FoodSafetyChecklist({
  declarations,
  allergenInfo,
  onToggleDeclaration,
  onAllergenChange,
  error,
  disabled = false,
}) {
  return (
    <div className="space-y-4">
      <div className="space-y-2.5">
        {FOOD_SAFETY_DECLARATIONS.map((item) => {
          const checked = Boolean(declarations[item.id]);
          return (
            <label
              key={item.id}
              className={`flex cursor-pointer items-start gap-3 rounded-xl border p-3.5 text-sm transition-colors ${
                checked
                  ? 'border-[#10B981]/40 bg-[#ECFDF5]/40'
                  : 'border-gray-200 bg-[#F8FAF9] hover:border-gray-300'
              }`}
            >
              <input
                type="checkbox"
                checked={checked}
                onChange={() => onToggleDeclaration(item.id)}
                disabled={disabled}
                className="mt-0.5 h-4 w-4 shrink-0 rounded border-gray-300 text-[#166534] accent-[#166534] focus:ring-2 focus:ring-[#10B981]"
              />
              <span className="text-xs leading-relaxed text-[#1F2937] sm:text-sm">
                {item.label}
              </span>
            </label>
          );
        })}
      </div>

      {error && (
        <p role="alert" className="text-xs font-medium text-red-600">
          {error}
        </p>
      )}

      {/* Optional Allergen Information */}
      <div>
        <label
          htmlFor="allergenInfo"
          className="mb-1.5 flex items-center justify-between text-sm font-medium text-[#1F2937]"
        >
          <span>Allergen Information</span>
          <span className="text-xs font-normal text-[#6B7280]">Optional</span>
        </label>
        <input
          id="allergenInfo"
          name="allergenInfo"
          type="text"
          disabled={disabled}
          value={allergenInfo}
          onChange={(e) => onAllergenChange(e.target.value)}
          placeholder="e.g. Contains dairy (ghee), wheat gluten, or peanuts"
          className="min-h-[44px] w-full rounded-xl border border-gray-200 bg-white px-3.5 py-2.5 text-sm text-[#1F2937] placeholder-[#6B7280]/75 transition-all focus:border-[#10B981] focus:outline-none focus:ring-4 focus:ring-[#10B981]/15"
        />
      </div>

      {/* Regulatory Disclaimer */}
      <div className="flex items-start gap-2.5 rounded-xl border border-amber-200 bg-amber-50/75 p-3.5 text-xs leading-relaxed text-amber-950">
        <ShieldAlert
          className="mt-0.5 h-4 w-4 shrink-0 text-amber-700"
          aria-hidden="true"
        />
        <p>
          <strong>Important Notice:</strong> Completing this declaration
          supports responsible surplus coordination and does not replace
          applicable food safety laws, FSSAI standards, or statutory storage
          requirements.
        </p>
      </div>
    </div>
  );
}
