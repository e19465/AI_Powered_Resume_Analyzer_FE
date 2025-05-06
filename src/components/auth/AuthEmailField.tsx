import { Mail } from "lucide-react";
///////////////////////////////////////////////////////////////

interface AuthEmailFieldProps {
  value: string;
  onChange: (e: React.ChangeEvent<HTMLInputElement>) => void;
  name?: string;
  placeholder?: string;
  label?: string;
  required?: boolean;
}

///////////////////////////////////////////////////////////////

const AuthEmailField = ({
  value,
  onChange,
  name,
  placeholder,
  label,
  required = true,
}: AuthEmailFieldProps) => {
  return (
    <div>
      <label className="label">
        <span className="label-text flex items-center gap-2">
          <Mail className="w-4 h-4" />
          {label}
        </span>
      </label>
      <div className="relative">
        <input
          type="email"
          name={name}
          id={name}
          value={value}
          onChange={onChange}
          placeholder={placeholder}
          className="input input-bordered w-full"
          required={required}
        />
      </div>
    </div>
  );
};

export default AuthEmailField;
