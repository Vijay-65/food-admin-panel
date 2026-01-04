import {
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
import { DataGrid, type GridColDef } from "@mui/x-data-grid";
import AddIcon from "@mui/icons-material/Add";
import EditIcon from "@mui/icons-material/Edit";
import DeleteIcon from "@mui/icons-material/Delete";
import VisibilityIcon from "@mui/icons-material/Visibility";
import VisibilityOffIcon from "@mui/icons-material/VisibilityOff";
import { useState } from "react";
import CategoryDialog, {
  type CategoryFormData,
} from "../components/CategoryDialog";

export interface Category {
  id: number;
  name: string;
  description?: string;
  imageUrl: string;
  isActive: boolean;
  createdAt: string;
}

const initialCategories: Category[] = [
  {
    id: 1,
    name: "Food",
    description: "All food items",
    imageUrl: "https://via.placeholder.com/80",
    isActive: true,
    createdAt: "2026-01-01",
  },
];

const Categories = () => {
  const [rows, setRows] = useState<Category[]>(initialCategories);
  const [openDialog, setOpenDialog] = useState(false);
  const [editingCategory, setEditingCategory] = useState<Category | null>(null);

  const [deleteDialogOpen, setDeleteDialogOpen] = useState(false);
  const [deleteId, setDeleteId] = useState<number | null>(null);

  const handleSaveCategory = (data: CategoryFormData) => {
    if (editingCategory) {
      setRows((prev) =>
        prev.map((row) =>
          row.id === editingCategory.id
            ? {
                ...row,
                name: data.name,
                description: data.description,
                imageUrl: data.imageFile
                  ? URL.createObjectURL(data.imageFile)
                  : row.imageUrl,
                isActive: data.isActive,
              }
            : row,
        ),
      );
      setEditingCategory(null);
    } else {
      setRows((prev) => [
        {
          id: Date.now(),
          name: data.name,
          description: data.description,
          imageUrl: data.imageFile ? URL.createObjectURL(data.imageFile) : "",
          isActive: data.isActive,
          createdAt: new Date().toISOString().split("T")[0],
        },
        ...prev,
      ]);
    }
    setOpenDialog(false);
  };

  const handleToggleStatus = (id: number) => {
    setRows((prev) =>
      prev.map((row) =>
        row.id === id ? { ...row, isActive: !row.isActive } : row,
      ),
    );
  };

  const handleDeleteClick = (id: number) => {
    setDeleteId(id);
    setDeleteDialogOpen(true);
  };

  const handleConfirmDelete = () => {
    if (!deleteId) return;
    setRows((prev) => prev.filter((row) => row.id !== deleteId));
    setDeleteId(null);
    setDeleteDialogOpen(false);
  };

  const columns: GridColDef[] = [
    {
      field: "imageUrl",
      headerName: "Image",
      width: 100,
      renderCell: (params) => (
        <img
          src={params.value}
          alt=""
          style={{ width: 60, height: 60, borderRadius: 6 }}
        />
      ),
    },
    { field: "name", headerName: "Category Name", flex: 1 },
    {
      field: "isActive",
      headerName: "Status",
      width: 120,
      renderCell: (params) =>
        params.value ? (
          <Chip label="Active" color="success" size="small" />
        ) : (
          <Chip label="Inactive" size="small" />
        ),
    },
    { field: "createdAt", headerName: "Created At", width: 140 },
    {
      field: "actions",
      headerName: "Actions",
      width: 160,
      renderCell: (params) => (
        <Stack direction="row" spacing={1}>
          <IconButton
            size="small"
            onClick={() => {
              setEditingCategory(params.row);
              setOpenDialog(true);
            }}
          >
            <EditIcon />
          </IconButton>

          <IconButton
            size="small"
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
      <Stack gap={2}>
        <Typography variant="h5" fontWeight={600}>
          Category Management
        </Typography>

        <Button
          startIcon={<AddIcon />}
          variant="contained"
          onClick={() => setOpenDialog(true)}
        >
          Add Category
        </Button>

        <DataGrid
          rows={rows}
          columns={columns}
          autoHeight
          pageSizeOptions={[5, 10]}
        />
      </Stack>

      <CategoryDialog
        open={openDialog}
        onClose={() => {
          setOpenDialog(false);
          setEditingCategory(null);
        }}
        onSubmit={handleSaveCategory}
        rowData={editingCategory}
      />

      {/* Confirm Delete */}
      <Dialog
        open={deleteDialogOpen}
        onClose={() => setDeleteDialogOpen(false)}
      >
        <DialogTitle>Delete Category</DialogTitle>
        <DialogContent>
          <Typography>
            Are you sure you want to delete this category?
          </Typography>
        </DialogContent>
        <DialogActions>
          <Button onClick={() => setDeleteDialogOpen(false)}>Cancel</Button>
          <Button
            color="error"
            variant="contained"
            onClick={handleConfirmDelete}
          >
            Delete
          </Button>
        </DialogActions>
      </Dialog>
    </>
  );
};

export default Categories;
