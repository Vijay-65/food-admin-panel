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
import { DataGrid, type GridColDef } from "@mui/x-data-grid";
import AddIcon from "@mui/icons-material/Add";
import EditIcon from "@mui/icons-material/Edit";
import DeleteIcon from "@mui/icons-material/Delete";
import VisibilityIcon from "@mui/icons-material/Visibility";
import VisibilityOffIcon from "@mui/icons-material/VisibilityOff";
import { useState } from "react";
import type { ProductFormData } from "../components/ProductDialog";
import ProductDialog from "../components/ProductDialog";

export interface Product {
  id: number;
  name: string;
  category: string;
  price: number;
  discountPrice?: number;
  imageUrl: string;
  stock: number;
  isActive: boolean;
  createdAt: string;
}

const initialProducts: Product[] = [
  {
    id: 1,
    name: "Chicken Burger",
    category: "Food",
    price: 199,
    discountPrice: 149,
    imageUrl: "https://via.placeholder.com/80",
    stock: 50,
    isActive: true,
    createdAt: "2026-01-01",
  },
];

const Products = () => {
  const [rows, setRows] = useState<Product[]>(initialProducts);
  const [openDialog, setOpenDialog] = useState(false);
  const [editingProduct, setEditingProduct] = useState<Product | null>(null);

  const [deleteDialogOpen, setDeleteDialogOpen] = useState(false);
  const [deleteProductId, setDeleteProductId] = useState<number | null>(null);

  const handleSaveProduct = (data: ProductFormData) => {
    if (editingProduct) {
      setRows((prev) =>
        prev.map((row) =>
          row.id === editingProduct.id
            ? {
                ...row,
                ...data,
                imageUrl: data.imageFile
                  ? URL.createObjectURL(data.imageFile)
                  : row.imageUrl,
              }
            : row,
        ),
      );
      setEditingProduct(null);
    } else {
      setRows((prev) => [
        {
          id: Date.now(),
          ...data,
          imageUrl: data.imageFile ? URL.createObjectURL(data.imageFile) : "",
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
    setDeleteProductId(id);
    setDeleteDialogOpen(true);
  };

  const handleConfirmDelete = () => {
    if (deleteProductId === null) return;

    setRows((prev) => prev.filter((row) => row.id !== deleteProductId));
    setDeleteProductId(null);
    setDeleteDialogOpen(false);
  };

  const handleCancelDelete = () => {
    setDeleteProductId(null);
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
    { field: "name", headerName: "Name", flex: 1 },
    { field: "category", headerName: "Category", width: 150 },
    { field: "price", headerName: "Price (₹)", width: 120 },
    {
      field: "stock",
      headerName: "Stock",
      width: 120,
      renderCell: (params) =>
        params.value > 0 ? (
          <Chip label="In Stock" color="success" size="small" />
        ) : (
          <Chip label="Out of Stock" color="error" size="small" />
        ),
    },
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
    {
      field: "actions",
      headerName: "Actions",
      width: 160,
      renderCell: (params) => (
        <Stack direction="row" spacing={1}>
          <IconButton
            size="small"
            onClick={() => {
              setEditingProduct(params.row);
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
          Product Management
        </Typography>

        <Box
          sx={{
            display: "flex",
            flexDirection: "row",
            justifyContent: "flex-end",
          }}
        >
          <Button
            startIcon={<AddIcon />}
            variant="contained"
            onClick={() => setOpenDialog(true)}
          >
            Add Product
          </Button>
        </Box>

        <DataGrid
          rows={rows}
          columns={columns}
          pageSizeOptions={[5, 10]}
          autoHeight
        />
      </Stack>

      <ProductDialog
        open={openDialog}
        onClose={() => {
          setOpenDialog(false);
          setEditingProduct(null);
        }}
        onSubmit={handleSaveProduct}
        rowData={editingProduct}
      />

      <Dialog
        open={deleteDialogOpen}
        onClose={handleCancelDelete}
        maxWidth="xs"
        fullWidth
      >
        <DialogTitle>Delete Product</DialogTitle>

        <DialogContent>
          <Typography>
            Are you sure you want to delete this product?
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

export default Products;
