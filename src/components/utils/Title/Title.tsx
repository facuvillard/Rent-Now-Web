import React from "react";
import {
  Box,
  Typography,
  Breadcrumbs,
  Chip,
  useMediaQuery,
  useTheme,
} from "@mui/material";
import NavigateNextIcon from '@mui/icons-material/NavigateNext';
import { Link, useParams } from "react-router-dom";

import type { Breadcrumb } from "constants/breadcrumbs";

const Title = ({ breadcrumbs, titulo }: { breadcrumbs?: Breadcrumb[]; titulo: string }) => {
  const theme = useTheme();
  const matches = useMediaQuery(theme.breakpoints.up('sm'));
  const { idComplejo } = useParams();

  const getBreadcrumbPath = (path: string) => {
    if (idComplejo && path && path.includes(':idComplejo')) {
      return path.replace(':idComplejo', idComplejo);
    }
    return path || '#';
  };

  return (
    <Box
      sx={{
        display: "flex",
        overflow: "hidden",
        backgroundColor: "#FFFFFF",
        border: "1px solid #E2E8F0",
        borderRadius: 3,
        my: 1,
        py: 1.5,
        px: { xs: 2, sm: 4 },
        alignItems: "center",
        justifyContent: "space-between",
        boxShadow: "0 1px 3px 0 rgba(0,0,0,0.04)",
      }}
    >
      <Typography
        variant={matches ? "h5" : "h6"}
        sx={{ fontWeight: 700, color: "#0F172A" }}
      >
        {titulo}
      </Typography>

      {breadcrumbs && (
        <Breadcrumbs
          separator={<NavigateNextIcon fontSize="small" sx={{ color: "#94A3B8" }} />}
          maxItems={3}
          sx={{ display: { xs: 'none', md: 'flex' } }}
        >
          {breadcrumbs.map((elemento) => (
            <Link
              key={elemento.nombre}
              to={getBreadcrumbPath(elemento.ruta)}
              style={{ textDecoration: 'none' }}
            >
              <Chip
                label={elemento.nombre}
                size="small"
                clickable
                sx={{
                  backgroundColor: 'primary.light',
                  color: 'text.primary',
                  fontWeight: 600,
                  fontSize: '0.8rem',
                  '&:hover': {
                    backgroundColor: 'primary.main',
                  },
                }}
              />
            </Link>
          ))}
        </Breadcrumbs>
      )}
    </Box>
  );
};

export default Title;
