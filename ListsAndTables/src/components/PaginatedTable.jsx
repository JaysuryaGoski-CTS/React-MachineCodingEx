import { useState } from "react";
import {
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableRow,
  TablePagination,
  TableHead,
  TableSortLabel,
  Paper,
  TextField,
} from "@mui/material";

function descendingComparator(a, b, orderBy) {
  if (b[orderBy] < a[orderBy]) return -1;
  if (b[orderBy] > a[orderBy]) return 1;
  return 0;
}

function getComparator(order, orderBy) {
  return order === "desc"
    ? (a, b) => descendingComparator(a, b, orderBy)
    : (a, b) => -descendingComparator(a, b, orderBy);
}

function stableSort(array, comparator) {
  const stabilized = array.map((el, index) => [el, index]);
  stabilized.sort((a, b) => {
    const order = comparator(a[0], b[0]);
    if (order !== 0) return order;
    return a[1] - b[1];
  });
  return stabilized.map((el) => el[0]);
}

const initialData = [
  { id: 1, name: "Alice", age: 25, role: "Developer" },
  { id: 2, name: "Bob", age: 30, role: "Designer" },
  { id: 3, name: "Charlie", age: 28, role: "Manager" },
  { id: 4, name: "David", age: 35, role: "Developer" },
  { id: 5, name: "Eva", age: 22, role: "Intern" },
  { id: 6, name: "Frank", age: 40, role: "Architect" },
  { id: 7, name: "Grace", age: 27, role: "QA" },
  { id: 8, name: "Helen", age: 29, role: "Developer" },
  { id: 9, name: "Ian", age: 33, role: "Manager" },
  { id: 10, name: "Jack", age: 26, role: "Designer" },
];

export default function PaginatedTable() {
  const [order, setOrder] = useState("asc");
  const [orderBy, setOrderBy] = useState("name");
  const [page, setPage] = useState(0);
  const [rowsPerPage, setRowsPerPage] = useState(3);
  const [filterText, setFilterText] = useState("");

  const handleRequestSort = (property) => {
    const isAsc = orderBy === property && order == "asc";
    setOrder(isAsc ? "desc" : "asc");
    setOrderBy(property);
  };

  const handleChangePage = (event, newPage) => {
    setPage(newPage);
  };

  const handleChangeRowsPerPage = (event) => {
    setRowsPerPage(parseInt(event.target.value, 10));
    setPage(0);
  };

  const filteredData = initialData.filter(
    (row) =>
      row.name.toLowerCase().includes(filterText.toLowerCase()) ||
      row.role.toLowerCase().includes(filterText.toLowerCase()),
  );

  // const filteredData = initialData.filter(
  //   (row) =>
  //     row.name.toLowerCase().includes(filterText.toLowerCase()) ||
  //     row.role.toLowerCase().includes(filterText.toLowerCase()),
  // );
  const sortedData = stableSort(filteredData, getComparator(order, orderBy));

  return (
    <Paper sx={{ width: "90%", margin: "20px auto", padding: "20px" }}>
      <TextField
        label="Search by name or role"
        variant="outlined"
        fullWidth
        margin="normal"
        value={filterText}
        onChange={(e) => setFilterText(e.target.value)}
      />
      <TableContainer>
        <Table>
          <TableHead>
            <TableRow>
              {["id", "name", "age", "role"].map((headCell) => (
                <TableCell key={headCell}>
                  <TableSortLabel
                    active={orderBy === headCell}
                    direction={orderBy === headCell ? order : "asc"}
                    onClick={() => handleRequestSort(headCell)}
                  >
                    {headCell.toUpperCase()}
                  </TableSortLabel>
                </TableCell>
              ))}
            </TableRow>
          </TableHead>
          <TableBody>
            {sortedData
              .slice(page * rowsPerPage, page * rowsPerPage + rowsPerPage)
              .map((row) => (
                <TableRow key={row.id} hover>
                  <TableCell>{row.id}</TableCell>
                  <TableCell>{row.name}</TableCell>
                  <TableCell>{row.age}</TableCell>
                  <TableCell>{row.role}</TableCell>
                </TableRow>
              ))}
          </TableBody>
        </Table>
      </TableContainer>
      <TablePagination
        component="div"
        count={sortedData.length}
        page={page}
        onPageChange={handleChangePage}
        rowsPerPage={rowsPerPage}
        onRowsPerPageChange={handleChangeRowsPerPage}
        rowsPerPageOptions={[3, 5, 7]}
      />
    </Paper>
  );
}
