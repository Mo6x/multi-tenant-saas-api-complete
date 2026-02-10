SELECT
  c.id AS client_id,
  c.full_name,
  SUM(i.total_amount) AS total_invoiced_amount,
  COUNT(i.id) AS invoice_count
FROM clients c
JOIN invoices i ON i.client_id = c.id
WHERE
  i.org_id = $1
  AND i.status = 'Paid'
  AND i.created_at BETWEEN $2 AND $3
GROUP BY c.id, c.full_name;
