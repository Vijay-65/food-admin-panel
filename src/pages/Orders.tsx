import {
  Button,
  Chip,
  Dialog,
  DialogActions,
  DialogContent,
  DialogTitle,
  IconButton,
  Stack,
  TextField,
  Typography,
} from "@mui/material";
import { DataGrid, type GridColDef } from "@mui/x-data-grid";
import VisibilityIcon from "@mui/icons-material/Visibility";
import EditIcon from "@mui/icons-material/Edit";
import { useState } from "react";

/* ===================== TYPES ===================== */
export interface Order {
  id: number;
  orderNo: string;
  customerName: string;
  itemsCount: number;
  totalAmount: number;
  paymentMethod: "COD" | "UPI" | "Card";
  paymentStatus: "Paid" | "Pending" | "Failed";
  orderStatus:
    | "Placed"
    | "Preparing"
    | "Out for Delivery"
    | "Delivered"
    | "Cancelled";
  createdAt: string;
}

/* ===================== MOCK DATA ===================== */
const initialOrders: Order[] = [
  {
    id: 1,
    orderNo: "#ORD1001",
    customerName: "Arun Kumar",
    itemsCount: 3,
    totalAmount: 549,
    paymentMethod: "UPI",
    paymentStatus: "Paid",
    orderStatus: "Placed",
    createdAt: "2026-01-01",
  },
  {
    id: 2,
    orderNo: "#ORD1002",
    customerName: "Priya",
    itemsCount: 1,
    totalAmount: 199,
    paymentMethod: "COD",
    paymentStatus: "Pending",
    orderStatus: "Preparing",
    createdAt: "2026-01-02",
  },
];

/* ===================== COMPONENT ===================== */
const Orders = () => {
  // eslint-disable-next-line @typescript-eslint/no-unused-vars
  const [rows, setRows] = useState<Order[]>(initialOrders);

  const [viewOrder, setViewOrder] = useState<Order | null>(null);
  const [editOrder, setEditOrder] = useState<Order | null>(null);

  const columns: GridColDef[] = [
    { field: "orderNo", headerName: "Order ID", width: 130 },
    { field: "customerName", headerName: "Customer", flex: 1 },
    { field: "itemsCount", headerName: "Items", width: 90 },
    {
      field: "totalAmount",
      headerName: "Total (₹)",
      width: 120,
    },
    {
      field: "paymentMethod",
      headerName: "Payment",
      width: 120,
    },
    {
      field: "paymentStatus",
      headerName: "Payment Status",
      width: 140,
      renderCell: (params) => (
        <Chip
          label={params.value}
          color={
            params.value === "Paid"
              ? "success"
              : params.value === "Pending"
                ? "warning"
                : "error"
          }
          size="small"
        />
      ),
    },
    {
      field: "orderStatus",
      headerName: "Order Status",
      width: 170,
      renderCell: (params) => (
        <Chip
          label={params.value}
          color={
            params.value === "Delivered"
              ? "success"
              : params.value === "Cancelled"
                ? "error"
                : "info"
          }
          size="small"
        />
      ),
    },
    {
      field: "createdAt",
      headerName: "Date",
      width: 120,
    },
    {
      field: "actions",
      headerName: "Actions",
      width: 120,
      sortable: false,
      renderCell: (params) => (
        <Stack direction="row" spacing={1}>
          {/* VIEW */}
          <IconButton
            size="small"
            color="primary"
            onClick={() => setViewOrder(params.row)}
          >
            <VisibilityIcon />
          </IconButton>

          {/* EDIT */}
          <IconButton
            size="small"
            color="secondary"
            onClick={() => setEditOrder(params.row)}
          >
            <EditIcon />
          </IconButton>
        </Stack>
      ),
    },
  ];

  return (
    <Stack gap={2}>
      <Typography variant="h5" fontWeight={600}>
        Order Management
      </Typography>

      <DataGrid
        rows={rows}
        columns={columns}
        autoHeight
        pageSizeOptions={[5, 10]}
        disableRowSelectionOnClick
      />

      {viewOrder && (
        <Dialog open onClose={() => setViewOrder(null)} maxWidth="sm" fullWidth>
          <DialogTitle>Order Details</DialogTitle>

          <DialogContent>
            <Stack spacing={1}>
              <Typography>
                <b>Order ID:</b> {viewOrder.orderNo}
              </Typography>
              <Typography>
                <b>Customer:</b> {viewOrder.customerName}
              </Typography>
              <Typography>
                <b>Items:</b> {viewOrder.itemsCount}
              </Typography>
              <Typography>
                <b>Total:</b> ₹{viewOrder.totalAmount}
              </Typography>
              <Typography>
                <b>Payment:</b> {viewOrder.paymentMethod}
              </Typography>
              <Typography>
                <b>Payment Status:</b> {viewOrder.paymentStatus}
              </Typography>
              <Typography>
                <b>Order Status:</b> {viewOrder.orderStatus}
              </Typography>
              <Typography>
                <b>Date:</b> {viewOrder.createdAt}
              </Typography>
            </Stack>
          </DialogContent>

          <DialogActions>
            <Button onClick={() => setViewOrder(null)}>Close</Button>
          </DialogActions>
        </Dialog>
      )}

      {editOrder && (
        <Dialog open onClose={() => setEditOrder(null)} maxWidth="xs" fullWidth>
          <DialogTitle>Update Order Status</DialogTitle>

          <DialogContent>
            <TextField
              select
              fullWidth
              label="Order Status"
              value={editOrder.orderStatus}
              onChange={(e) =>
                setEditOrder({
                  ...editOrder,
                  orderStatus: e.target.value as Order["orderStatus"],
                })
              }
              SelectProps={{ native: true }}
              sx={{ mt: 2 }}
            >
              <option value="Placed">Placed</option>
              <option value="Preparing">Preparing</option>
              <option value="Out for Delivery">Out for Delivery</option>
              <option value="Delivered">Delivered</option>
              <option value="Cancelled">Cancelled</option>
            </TextField>
          </DialogContent>

          <DialogActions>
            <Button onClick={() => setEditOrder(null)}>Cancel</Button>
            <Button
              variant="contained"
              onClick={() => {
                setRows((prev) =>
                  prev.map((row) =>
                    row.id === editOrder.id
                      ? { ...row, orderStatus: editOrder.orderStatus }
                      : row,
                  ),
                );
                setEditOrder(null);
              }}
            >
              Save
            </Button>
          </DialogActions>
        </Dialog>
      )}
    </Stack>
  );
};

export default Orders;
