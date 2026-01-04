import {
  Box,
  Card,
  CardContent,
  Grid,
  Paper,
  Stack,
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableRow,
  Typography,
} from "@mui/material";
import ShoppingCartIcon from "@mui/icons-material/ShoppingCart";
import MonetizationOnIcon from "@mui/icons-material/MonetizationOn";
import RestaurantMenuIcon from "@mui/icons-material/RestaurantMenu";
import LocalShippingIcon from "@mui/icons-material/LocalShipping";

const Dashboard = () => {
  return (
    <>
      <Box>
        <Typography variant="h5" fontWeight={600} mb={3}>
          Dashboard
        </Typography>

        {/* KPI Cards */}
        <Grid container spacing={3}>
          <Grid sx={{ xs: 12, sm: 6, md: 4 }}>
            <Card sx={{ width: 330 }}>
              <CardContent>
                <Stack direction="row" justifyContent="space-between">
                  <Box>
                    <Typography color="text.secondary" variant="body2">
                      today's offers
                    </Typography>
                    <Typography variant="h5" fontWeight={600}>
                      42
                    </Typography>
                  </Box>
                  <Box>
                    <ShoppingCartIcon color="primary" />
                  </Box>
                </Stack>
              </CardContent>
            </Card>
          </Grid>

          <Grid sx={{ xs: 12, sm: 6, md: 3 }}>
            <Card sx={{ width: 330 }}>
              <CardContent>
                <Stack direction="row" justifyContent="space-between">
                  <Box>
                    <Typography color="text.secondary" variant="body2">
                      Revenue
                    </Typography>
                    <Typography variant="h5" fontWeight={600}>
                      ₹12,450
                    </Typography>
                  </Box>
                  <Box>
                    <MonetizationOnIcon color="success" />
                  </Box>
                </Stack>
              </CardContent>
            </Card>
          </Grid>

          <Grid sx={{ xs: 12, sm: 6, md: 3 }}>
            <Card sx={{ width: 330 }}>
              <CardContent>
                <Stack direction="row" justifyContent="space-between">
                  <Box>
                    <Typography color="text.secondary" variant="body2">
                      Active Products
                    </Typography>
                    <Typography variant="h5" fontWeight={600}>
                      28
                    </Typography>
                  </Box>
                  <Box>
                    <RestaurantMenuIcon color="warning" />
                  </Box>
                </Stack>
              </CardContent>
            </Card>
          </Grid>

          <Grid sx={{ xs: 12, sm: 6, md: 3 }}>
            <Card sx={{ width: 330 }}>
              <CardContent>
                <Stack direction="row" justifyContent="space-between">
                  <Box>
                    <Typography color="text.secondary" variant="body2">
                      Pending Orders
                    </Typography>
                    <Typography variant="h5" fontWeight={600}>
                      5
                    </Typography>
                  </Box>
                  <Box>
                    <LocalShippingIcon color="error" />
                  </Box>
                </Stack>
              </CardContent>
            </Card>
          </Grid>
        </Grid>

        {/* Middle Area */}
        <Grid container spacing={3} mt={1}>
          <Grid sx={{ xs: 12, md: 6 }}>
            <Card>
              <CardContent>
                <Typography variant="h6" mb={2}>
                  Order Status
                </Typography>

                <Stack spacing={1}>
                  <Typography>Pending: 5</Typography>
                  <Typography>Preparing: 8</Typography>
                  <Typography>Completed: 29</Typography>
                </Stack>
              </CardContent>
            </Card>
          </Grid>

          <Grid sx={{ xs: 12, md: 6 }}>
            <Card>
              <CardContent>
                <Typography variant="h6" mb={2}>
                  Sales Summary
                </Typography>
                <Typography color="text.secondary">
                  Charts will be added later
                </Typography>
              </CardContent>
            </Card>
          </Grid>
        </Grid>

        {/* Bottom  */}
        <Card sx={{ mt: 4 }}>
          <CardContent>
            <Typography variant="h6" mb={2}>
              Recent Orders
            </Typography>

            <Paper variant="outlined">
              <Table>
                <TableHead>
                  <TableRow>
                    <TableCell>Order ID</TableCell>
                    <TableCell>Customer</TableCell>
                    <TableCell>Status</TableCell>
                    <TableCell align="right">Amount</TableCell>
                  </TableRow>
                </TableHead>
                <TableBody>
                  {[
                    {
                      id: "#1001",
                      name: "Arun",
                      status: "Completed",
                      amount: "₹350",
                    },
                    {
                      id: "#1002",
                      name: "Kumar",
                      status: "Preparing",
                      amount: "₹540",
                    },
                    {
                      id: "#1003",
                      name: "Ravi",
                      status: "Pending",
                      amount: "₹220",
                    },
                  ].map((row) => (
                    <TableRow key={row.id}>
                      <TableCell>{row.id}</TableCell>
                      <TableCell>{row.name}</TableCell>
                      <TableCell>{row.status}</TableCell>
                      <TableCell align="right">{row.amount}</TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            </Paper>
          </CardContent>
        </Card>
      </Box>
    </>
  );
};

export default Dashboard;
