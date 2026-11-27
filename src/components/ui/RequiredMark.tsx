import React from 'react';

// Red "*" after a required field's label. Hidden from screen readers; give the input aria-required instead.
export default function RequiredMark() {
  return (
    <span aria-hidden="true" className="ml-0.5 text-red-500">
      *
    </span>
  );
}
