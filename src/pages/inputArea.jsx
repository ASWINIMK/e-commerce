import React from "react";
import { Input } from "@windmill/react-ui";

const InputArea = ({
  register,
  defaultValue,
  required,
  name,
  label,
  type,
  autoComplete,
  placeholder,
}) => {

  const isPercentageField = name === "taxpercentage";
  return (
    <>
      <Input
        {...register(`${name}`, {
          required: required ? false : `${label} is required!`,
          ...(isPercentageField && {
            validate: {
              isNumber: (value) =>
                /^[0-9]*\.?[0-9]*$/.test(value) ||
                `Only numbers allowed`,
                
              validRange: (value) =>
                /^(100(\.0{1,2})?|[0-9]{1,2}(\.[0-9]{1,2})?)$/.test(value) ||
                `Enter a value 0–100 (max 2 decimals)`,
            },
          }),
        })}
        defaultValue={defaultValue}
        type={type}
        placeholder={placeholder}
        name={name}
        autoComplete={autoComplete}
        className="mr-2 h-12 p-2"
      />
    </>
  );
};

export default InputArea;
