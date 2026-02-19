import { useState, useRef, useEffect } from "react";
import { ChevronDown } from "lucide-react";

interface Country {
  code: string;
  name: string;
  dialCode: string;
  flag: React.ReactNode;
}

// Flag container - fixed height, auto width, preserves aspect ratio
const FlagContainer = ({ children }: { children: React.ReactNode }) => (
  <span className="inline-flex items-center justify-center h-[14px] w-auto flex-shrink-0">
    {children}
  </span>
);

// Canada flag (emoji)
const CanadaFlag = () => (
  <FlagContainer>
    <span role="img" aria-label="Canada flag" className="text-[14px] leading-none">
      🇨🇦
    </span>
  </FlagContainer>
);

// US flag (emoji)
const USFlag = () => (
  <FlagContainer>
    <span role="img" aria-label="US flag" className="text-[14px] leading-none">
      🇺🇸
    </span>
  </FlagContainer>
);

const countries: Country[] = [
  {
    code: "CA",
    name: "Canada",
    dialCode: "+1",
    flag: <CanadaFlag />,
  },
  {
    code: "US",
    name: "United States",
    dialCode: "+1",
    flag: <USFlag />,
  },
];

interface PhoneInputProps {
  value: string;
  onChange: (value: string) => void;
  className?: string;
  placeholder?: string;
}

// Format phone number as (XXX) XXX-XXXX
function formatPhoneNumber(digits: string): string {
  const cleaned = digits.replace(/\D/g, "").slice(0, 10);
  
  if (cleaned.length === 0) return "";
  if (cleaned.length <= 3) return `(${cleaned}`;
  if (cleaned.length <= 6) return `(${cleaned.slice(0, 3)}) ${cleaned.slice(3)}`;
  return `(${cleaned.slice(0, 3)}) ${cleaned.slice(3, 6)}-${cleaned.slice(6)}`;
}

// Extract raw digits from formatted phone
function extractDigits(formatted: string): string {
  return formatted.replace(/\D/g, "").slice(0, 10);
}

// Normalize to +1XXXXXXXXXX format
export function normalizePhoneNumber(phone: string): string {
  const digits = phone.replace(/\D/g, "").slice(0, 10);
  return `+1${digits}`;
}

// Validate 10-digit phone number
export function isValidPhoneNumber(phone: string): boolean {
  const digits = phone.replace(/\D/g, "");
  return digits.length === 10;
}

export function PhoneInput({ value, onChange, className = "", placeholder = "(555) 123-4567" }: PhoneInputProps) {
  const [selectedCountry, setSelectedCountry] = useState<Country>(countries[0]);
  const [isOpen, setIsOpen] = useState(false);
  const dropdownRef = useRef<HTMLDivElement>(null);

  // Close dropdown when clicking outside
  useEffect(() => {
    function handleClickOutside(event: MouseEvent) {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target as Node)) {
        setIsOpen(false);
      }
    }
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const rawValue = e.target.value;
    const digits = extractDigits(rawValue);
    const formatted = formatPhoneNumber(digits);
    onChange(formatted);
  };

  const handleCountrySelect = (country: Country) => {
    setSelectedCountry(country);
    setIsOpen(false);
  };

  return (
    <div className={`relative flex-1 ${className}`} ref={dropdownRef}>
      {/* Input field */}
      <div className="relative h-14 flex items-center bg-gray-100 border border-gray-300 rounded-full focus-within:border-primary focus-within:ring-1 focus-within:ring-primary">
        {/* Country selector button - inside input */}
        <button
          type="button"
          onClick={() => setIsOpen(!isOpen)}
          className="flex items-center gap-1.5 pl-4 pr-1 h-full hover:opacity-80 transition-opacity"
        >
          {selectedCountry.flag}
          <ChevronDown className={`w-3 h-3 text-gray-500 transition-transform ${isOpen ? 'rotate-180' : ''}`} />
        </button>

        {/* Dial code */}
        <span className="text-gray-700 text-lg pr-2 select-none">
          {selectedCountry.dialCode}
        </span>

        {/* Phone input */}
        <input
          type="tel"
          placeholder={placeholder}
          value={value}
          onChange={handleInputChange}
          autoComplete="tel"
          className="flex-1 h-full bg-transparent text-lg text-gray-800 placeholder:text-gray-400 outline-none pr-4 cursor-text"
        />
      </div>

      {/* Dropdown - positioned above */}
      {isOpen && (
        <div className="absolute bottom-full left-0 mb-2 w-56 bg-[hsl(250,40%,15%)] border border-white/20 rounded-xl shadow-2xl z-[100] overflow-hidden">
          {countries.map((country) => (
            <button
              key={country.code}
              type="button"
              onClick={() => handleCountrySelect(country)}
              className={`w-full flex items-center gap-3 px-4 py-3 hover:bg-white/10 transition-colors text-left ${
                selectedCountry.code === country.code ? "bg-white/10" : ""
              }`}
            >
              {country.flag}
              <span className="text-white flex-1">{country.name}</span>
              <span className="text-white/60">{country.dialCode}</span>
            </button>
          ))}
        </div>
      )}
    </div>
  );
}
