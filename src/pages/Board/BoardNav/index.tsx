// import React from "react";

import BoardViews from "./Views";
import BoardOptions from "./Options";
import RightBoardNavOption from "./TopNav/RightOption/RightBoardNavOption";

import Box from "@mui/material/Box";
import { ChevronDown, Star, Share2 } from "lucide-react";

import { BOARD_BG_COLOR_DARK } from "@utils/constants";

interface BoardNavbarProps {
  boardName?: string;
}

function BoardNavbar({ boardName }: BoardNavbarProps) {
  return (
    <Box
      sx={{
        backgroundColor: BOARD_BG_COLOR_DARK,
        pl: "32px",
        pr: "24px",
        pt: "14px",
        zIndex: 10,
        position: 'sticky',
        borderBottom: '1px solid #2a2d4a',
      }}
    >
      {/* Top row */}
      <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', mb: '10px' }}>
        {/* Board title + breadcrumb */}
        <Box sx={{ display: 'flex', alignItems: 'center', gap: '6px' }}>
          {/* Favourite star */}
          <Box
            sx={{
              display: 'flex',
              alignItems: 'center',
              cursor: 'pointer',
              color: '#6b7099',
              '&:hover': { color: '#fdab3d' },
              mr: '2px',
            }}
          >
            <Star size={15} />
          </Box>

          {/* Title */}
          <Box
            sx={{
              display: 'flex',
              alignItems: 'center',
              gap: '4px',
              cursor: 'pointer',
              borderRadius: '4px',
              px: '6px',
              py: '3px',
              '&:hover': { backgroundColor: 'rgba(255,255,255,0.07)' },
            }}
          >
            <Box
              component="span"
              sx={{
                fontSize: '18px',
                fontWeight: 600,
                color: '#d0d4f0',
                lineHeight: 1.3,
                letterSpacing: '-0.01em',
              }}
            >
              {boardName}
            </Box>
            <ChevronDown size={15} style={{ color: '#6b7099', marginTop: '1px' }} />
          </Box>

          {/* Share */}
          <Box
            sx={{
              display: 'flex',
              alignItems: 'center',
              gap: '5px',
              cursor: 'pointer',
              borderRadius: '4px',
              px: '8px',
              py: '4px',
              color: '#8b91bc',
              fontSize: '13px',
              '&:hover': { backgroundColor: 'rgba(255,255,255,0.07)', color: '#c6cad8' },
            }}
          >
            <Share2 size={13} />
            <span>Share</span>
          </Box>
        </Box>

        {/* Right controls */}
        <RightBoardNavOption />
      </Box>

      <BoardViews />
      <BoardOptions />
    </Box>
  );
};

export default BoardNavbar;

