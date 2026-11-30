/**
 * Shared reusable toolbar option pill for the board toolbar.
 * Renders a consistent icon + label button with unified hover state.
 */
import React from "react";
import Box from "@mui/material/Box";

interface ToolbarOptionProps {
  icon: React.ReactNode;
  label: string;
  onClick?: () => void;
  children?: React.ReactNode; // e.g. a dropdown alongside
}

const ToolbarOption: React.FC<ToolbarOptionProps> = ({ icon, label, onClick, children }) => {
  return (
    <Box
      onClick={onClick}
      sx={{
        height: '32px',
        display: 'flex',
        alignItems: 'center',
        borderRadius: '6px',
        cursor: 'pointer',
        mr: '2px',
        flexShrink: 0,
        '&:hover': {
          backgroundColor: 'rgba(255, 255, 255, 0.08)',
        },
        transition: 'background-color 0.12s',
      }}
    >
      <Box
        sx={{
          display: 'flex',
          alignItems: 'center',
          gap: '5px',
          px: '10px',
          height: '100%',
          fontSize: '13px',
          color: '#c6cad8',
          fontWeight: 400,
          whiteSpace: 'nowrap',
        }}
      >
        <Box sx={{ display: 'flex', alignItems: 'center', color: '#8b91bc' }}>
          {icon}
        </Box>
        {label}
      </Box>
      {children}
    </Box>
  );
};

export default ToolbarOption;
