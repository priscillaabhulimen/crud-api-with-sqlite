function create({ table, reqBody }) {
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

function update({table, pkCol, pkVal, reqBody}) {
  const columns = [];
  const values = [];
  for (const key in reqBody) {
    columns.push(key);
    values.push(reqBody[key]);
  }

  const sql = `UPDATE ${table} SET ${columns
    .map((column) => `${column}=?`)
    .join(", ")} WHERE ${pkCol}=${pkVal};`;

  return {
    sql,
    values,
  };
}

function remove({table, pkCol}) {
  const sql = `DELETE FROM ${table} WHERE ${pkCol}=?;`;

  return {
    sql,
  };
}

export default {
  create,
  read,
  update,
  remove,
};
