import { useState } from "react";
import { Lock, Eye, EyeOff } from "lucide-react";
///////////////////////////////////////////////////////////////

interface AuthPasswordFieldProps {
  value: string;
  onChange: (e: React.ChangeEvent<HTMLInputElement>) => void;
  name?: string;
  placeholder?: string;
  label?: string;
}

///////////////////////////////////////////////////////////////

const AuthPasswordField = ({
  value,
  onChange,
  name,
  placeholder,
  label,
}: AuthPasswordFieldProps) => {
  const [showPassword, setShowPassword] = useState(false);

  const togglePasswordVisibility = () => {
    setShowPassword(!showPassword);
  };

  return (
    <div>
      <label className="label">
        <span className="label-text flex items-center gap-2">
          <Lock className="w-4 h-4" />
          {label}
        </span>
      </label>
      <div className="relative">
        <input
          type={showPassword ? "text" : "password"}
          name={name}
          id={name}
          value={value}
          onChange={onChange}
          placeholder={placeholder}
          className="input input-bordered w-full pr-12" // <-- notice pr-12 instead of pr-10
        />
        <button
          type="button"
          onClick={togglePasswordVisibility}
          className="absolute right-3 top-1/2 -translate-y-1/2 text-base-content/70 hover:text-base-content z-10" // <-- added z-10
        >
          {showPassword ? (
            <EyeOff className="w-5 h-5" />
          ) : (
            <Eye className="w-5 h-5" />
          )}
        </button>
      </div>
    </div>
  );
};

export default AuthPasswordField;
