import {
  Box,
  Button,
  Chip,
  Dialog,
  DialogActions,
  DialogContent,
  DialogTitle,
  IconButton,
  Stack,
  Typography,
} from "@mui/material";
import EditIcon from "@mui/icons-material/Edit";
import DeleteIcon from "@mui/icons-material/Delete";
import VisibilityIcon from "@mui/icons-material/Visibility";
import VisibilityOffIcon from "@mui/icons-material/VisibilityOff";
import { type GridColDef, DataGrid } from "@mui/x-data-grid";
import BannerDialog, { type BannerFormData } from "../components/BannerDialog";
import { useState } from "react";
import AddIcon from "@mui/icons-material/Add";

export interface Banner {
  id: number;
  title: string;
  subtitle?: string;
  imageUrl: string; // backend file URL later
  isActive: boolean;
  createdAt: string;
}

const bannerRows: Banner[] = [
  {
    id: 1,
    title: "Burger Combo Offer",
    subtitle: "Flat 20% OFF",
    imageUrl: "https://via.placeholder.com/120x60",
    isActive: true,
    createdAt: "2026-01-01",
  },
  {
    id: 2,
    title: "Pizza Night",
    subtitle: "Buy 1 Get 1",
    imageUrl: "https://via.placeholder.com/120x60",
    isActive: false,
    createdAt: "2026-01-02",
  },
];

const Banners = () => {
  const [openDialog, setOpenDialog] = useState(false);
  const [rows, setRows] = useState<Banner[]>(bannerRows);
  // Track current editing banner
  const [tableRowData, setTableRowData] = useState<Banner | null>(null);

  const [deleteDialogOpen, setDeleteDialogOpen] = useState(false);
  const [deleteRowId, setDeleteRowId] = useState<number | null>(null);

  const handleAddBanner = (data: BannerFormData) => {
    if (tableRowData) {
      // Update existing banner
      setRows((prev) =>
        prev.map((row) =>
          row.id === tableRowData.id
            ? {
                ...row,
                title: data.title,
                subtitle: data.subtitle,
                imageUrl: data.imageFile
                  ? URL.createObjectURL(data.imageFile)
                  : row.imageUrl,
                isActive: data.isActive,
              }
            : row,
        ),
      );
      setTableRowData(null); // reset
    } else {
      // Add new banner
      const imageUrl = data.imageFile
        ? URL.createObjectURL(data.imageFile)
        : "";

      const newBanner: Banner = {
        id: Date.now(),
        title: data.title,
        subtitle: data.subtitle,
        imageUrl,
        isActive: data.isActive,
        createdAt: new Date().toISOString().split("T")[0],
      };

      setRows((prev) => [newBanner, ...prev]);
    }

    setOpenDialog(false);
  };

  const handleEdit = (banner: Banner) => {
    setTableRowData(banner);
    setOpenDialog(true);
  };

  const handleDeleteClick = (id: number) => {
    setDeleteRowId(id);
    setDeleteDialogOpen(true);
  };

  const handleConfirmDelete = () => {
    if (deleteRowId === null) return;

    setRows((prev) => prev.filter((row) => row.id !== deleteRowId));
    setDeleteRowId(null);
    setDeleteDialogOpen(false);
  };

  const handleCancelDelete = () => {
    setDeleteRowId(null);
    setDeleteDialogOpen(false);
  };

  const handleToggleStatus = (id: number) => {
    setRows((prev) =>
      prev.map((row) =>
        row.id === id ? { ...row, isActive: !row.isActive } : row,
      ),
    );
  };

  const columns: GridColDef[] = [
    {
      field: "imageUrl",
      headerName: "Banner",
      width: 150,
      // eslint-disable-next-line @typescript-eslint/no-explicit-any
      renderCell: (params: any) => (
        <img
          src={params.value}
          alt="banner"
          style={{
            width: 120,
            height: 60,
            objectFit: "cover",
            borderRadius: 6,
          }}
        />
      ),
      sortable: false,
      filterable: false,
    },
    {
      field: "title",
      headerName: "Title",
      flex: 1,
    },
    {
      field: "subtitle",
      headerName: "Sub Title",
      flex: 1,
    },

    {
      field: "isActive",
      headerName: "Status",
      width: 130,
      renderCell: (params) =>
        params.value ? (
          <Chip label="Active" color="success" size="small" />
        ) : (
          <Chip label="Inactive" color="default" size="small" />
        ),
    },
    {
      field: "createdAt",
      headerName: "Created At",
      width: 140,
    },
    {
      field: "actions",
      headerName: "Actions",
      width: 150,
      sortable: false,
      filterable: false,
      renderCell: (params) => (
        <Stack direction="row" spacing={1}>
          <IconButton
            size="small"
            color="primary"
            onClick={() => handleEdit(params.row)}
          >
            <EditIcon />
          </IconButton>

          <IconButton
            size="small"
            color="info"
            onClick={() => handleToggleStatus(params.row.id)}
          >
            {params.row.isActive ? <VisibilityOffIcon /> : <VisibilityIcon />}
          </IconButton>

          <IconButton
            size="small"
            color="error"
            onClick={() => handleDeleteClick(params.row.id)}
          >
            <DeleteIcon />
          </IconButton>
        </Stack>
      ),
    },
  ];

  return (
    <>
      <Stack gap={1}>
        <Typography variant="h5" fontWeight={600} mb={3}>
          Banner Management
        </Typography>

        <Box
          sx={{
            width: "100%",
            display: "flex",
            gap: 1,
            flexDirection: "row",
            justifyContent: "space-between",
          }}
        >
          <Button
            variant="contained"
            color="primary"
            size="small"
            onClick={() => setOpenDialog(true)}
          >
            Add Banner
            <AddIcon />
          </Button>
          <Button variant="contained" color="primary" size="small">
            Add Banner
            <AddIcon />
          </Button>
        </Box>

        <Box>
          <DataGrid
            rows={rows}
            columns={columns}
            pageSizeOptions={[5, 10]}
            initialState={{
              pagination: {
                paginationModel: { pageSize: 5, page: 0 },
              },
            }}
            disableRowSelectionOnClick
            sx={{
              borderRadius: 2,
              backgroundColor: "#fff",

              /* Header styling */
              "& .MuiDataGrid-columnHeaders": {
                backgroundColor: "#f5f7fa",
                borderBottom: "2px solid #e0e0e0",
              },

              "& .MuiDataGrid-columnHeaderTitle": {
                fontWeight: 700, // ✅ Bold header text
                fontSize: "0.95rem",
              },

              /* Cell styling */
              "& .MuiDataGrid-cell": {
                padding: "12px",
                fontSize: "0.9rem",
              },

              /* Row hover effect */
              "& .MuiDataGrid-row:hover": {
                backgroundColor: "#f9fafb",
              },

              /* Remove outline when clicking */
              "& .MuiDataGrid-cell:focus": {
                outline: "none",
              },
              "& .MuiDataGrid-columnHeader:focus": {
                outline: "none",
              },
            }}
          />
        </Box>
      </Stack>

      <BannerDialog
        open={openDialog}
        onClose={() => setOpenDialog(false)}
        onSubmit={handleAddBanner}
        rowData={tableRowData}
      />

      <Dialog
        open={deleteDialogOpen}
        onClose={handleCancelDelete}
        maxWidth="xs"
        fullWidth
      >
        <DialogTitle>Delete Banner</DialogTitle>

        <DialogContent>
          <Typography>
            Are you sure you want to delete this banner?
            <br />
            <strong>This action cannot be undone.</strong>
          </Typography>
        </DialogContent>

        <DialogActions>
          <Button onClick={handleCancelDelete}>Cancel</Button>
          <Button
            variant="contained"
            color="error"
            onClick={handleConfirmDelete}
          >
            Delete
          </Button>
        </DialogActions>
      </Dialog>
    </>
  );
};

export default Banners;
