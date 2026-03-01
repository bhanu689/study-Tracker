import {forwardRef } from "react"


export const InputComponent = forwardRef(
  ({ error, ...props }, ref) => {
    return (
      <>
        <input
          ref={ref}
          {...props}
          style={{
            border: error ? "2px solid red" : undefined
          }}
        />
        {error && (
          <p style={{ color: "red" }}>{error}</p>
        )}
      </>
    );
  }
);