import React from 'react';
import { Box, ButtonBase } from '@mui/material';

export const PRIORITIES = ['P1', 'P2', 'P3'];

// Colors from the priority field UI sketch, defined in index.css
const COLOR_SELECTED = 'var(--priority-selected-color)';
const COLOR_UNSELECTED = 'var(--priority-unselected-color)';

/**
 * Renders P1/P2/P3 controls that behave like a radio group: only one
 * priority can be selected at a time. Unselected options are gray,
 * the selected option is highlighted blue.
 */
function PrioritySelector({ value, onChange, disabled = false, size = 'small' }) {
  const dimensions = size === 'small'
    ? { minWidth: 32, height: 24, fontSize: '0.7rem' }
    : { minWidth: 44, height: 32, fontSize: '0.8rem' };

  return (
    <Box role="radiogroup" aria-label="Priority" sx={{ display: 'flex', gap: 0.5 }}>
      {PRIORITIES.map((priority) => {
        const isSelected = value === priority;
        return (
          <ButtonBase
            key={priority}
            role="radio"
            aria-checked={isSelected}
            aria-label={`Priority ${priority}`}
            data-testid={`priority-${priority}`}
            disabled={disabled}
            disableRipple
            onClick={() => onChange(priority)}
            sx={{
              ...dimensions,
              borderRadius: 1,
              fontWeight: 700,
              color: '#000000',
              backgroundColor: isSelected ? COLOR_SELECTED : COLOR_UNSELECTED,
              border: '1px solid',
              borderColor: isSelected ? COLOR_SELECTED : COLOR_UNSELECTED,
              transition: 'background-color 0.15s ease-in-out',
              '&:hover': {
                opacity: disabled ? 1 : 0.85,
              },
              '&.Mui-disabled': {
                opacity: 0.6,
              },
            }}
          >
            {priority}
          </ButtonBase>
        );
      })}
    </Box>
  );
}

export default PrioritySelector;
