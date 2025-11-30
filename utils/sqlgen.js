function create({ table }) {
  const columns = [];
  const values = [];
  for (const key in reqBody) {
    columns.push(key);
    values.push(reqBody[key]);
  }

  let sql = `INSERT INTO ${table} (${columns.join(", ")}) VALUES (${columns
    .map((_) => "?")
    .join(", ")});`;

  return {
    sql,
    values,
  };
}

function read({
  table,
  selectedCols = [],
  filterCols = [],
  searchableCols = [],
}) {
  const selectedColStr =
    selectedCols.length <= 0 ? "*" : selectedCols.join(", ");

  let filters;

  if (filterCols.length > 0) {
    filters = filterCols.map(
      (col) =>
        `${col} ${
          searchableCols.length && searchableCols.includes(col) ? "LIKE" : "="
        } ?`
    );
  }

  let sql = `SELECT ${selectedColStr} FROM ${table}`;

  if (filters) {
    sql += ` WHERE ${filters.join(" AND ")}`;
  }

  sql += ";";

  return {
    sql,
    filters,
  };
}

function update({table, pkCol, reqBody}) {
  const columns = [];
  const values = [];
  for (const key in reqBody) {
    columns.push(key);
    values.push(reqBody[key]);
  }

  const sql = `UPDATE ${table} SET ${columns
    .map((column) => `${column}=?`)
    .join(", ")} WHERE ${pkCol}=?;`;

  return {
    sql,
    values,
  };
}

function remove(pkCol, table) {
  const sql = `DELETE FROM ${table} WHERE ${pkCol}=?;`;

  return {
    sql,
    values,
  };
}

export default {
  create,
  read,
  update,
};
