
function Dashboard({ orders }) {
  const totalOrders = orders.length

  const totalSales = orders.reduce(
    (sum, order) => sum + Number(order.total || 0),
    0
  )

  const processingOrders = orders.filter(
    (order) => order.status === 'Processing'
  ).length

  const shippedOrders = orders.filter(
    (order) => order.status === 'Shipped'
  ).length

  const deliveredOrders = orders.filter(
    (order) => order.status === 'Delivered'
  ).length

  const stats = [
    {
      title: 'Total Orders',
      value: totalOrders,
      color: '#2563eb',
      background: '#eff6ff',
    },
    {
      title: 'Total Sales',
      value: `$${totalSales.toFixed(2)}`,
      color: '#059669',
      background: '#ecfdf5',
    },
    {
      title: 'Processing',
      value: processingOrders,
      color: '#d97706',
      background: '#fffbeb',
    },
    {
      title: 'Shipped',
      value: shippedOrders,
      color: '#7c3aed',
      background: '#f5f3ff',
    },
    {
      title: 'Delivered',
      value: deliveredOrders,
      color: '#16a34a',
      background: '#f0fdf4',
    },
  ]

  const recentOrders = [...orders]
    .sort((a, b) => b.id - a.id)
    .slice(0, 5)

  return (
    <main style={styles.container}>
      <div style={styles.heading}>
        <div>
          <h1 style={styles.title}>Dashboard</h1>
          <p style={styles.subtitle}>
            Welcome to your store overview.
          </p>
        </div>
      </div>

      <section style={styles.statsGrid}>
        {stats.map((stat) => (
          <div
            key={stat.title}
            style={{
              ...styles.statCard,
              background: stat.background,
            }}
          >
            <p style={styles.statTitle}>{stat.title}</p>

            <h2
              style={{
                ...styles.statValue,
                color: stat.color,
              }}
            >
              {stat.value}
            </h2>
          </div>
        ))}
      </section>

      <section style={styles.recentSection}>
        <h2 style={styles.sectionTitle}>Recent Orders</h2>

        {recentOrders.length === 0 ? (
          <div style={styles.empty}>
            <h3>No Orders Yet</h3>
            <p>Your recent orders will appear here.</p>
          </div>
        ) : (
          <div style={styles.tableWrapper}>
            <table style={styles.table}>
              <thead>
                <tr>
                  <th style={styles.th}>Order ID</th>
                  <th style={styles.th}>Customer</th>
                  <th style={styles.th}>Total</th>
                  <th style={styles.th}>Status</th>
                  <th style={styles.th}>Date</th>
                </tr>
              </thead>

              <tbody>
                {recentOrders.map((order) => (
                  <tr key={order.id}>
                    <td style={styles.td}>#{order.id}</td>

                    <td style={styles.td}>
                      {order.customer?.name || 'Unknown'}
                    </td>

                    <td style={styles.td}>
                      ${Number(order.total || 0).toFixed(2)}
                    </td>

                    <td style={styles.td}>
                      <span
                        style={{
                          ...styles.status,
                          background:
                            order.status === 'Delivered'
                              ? '#dcfce7'
                              : order.status === 'Shipped'
                                ? '#dbeafe'
                                : '#fef3c7',
                          color:
                            order.status === 'Delivered'
                              ? '#166534'
                              : order.status === 'Shipped'
                                ? '#1e40af'
                                : '#92400e',
                        }}
                      >
                        {order.status}
                      </span>
                    </td>

                    <td style={styles.td}>{order.date}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </section>
    </main>
  )
}

const styles = {
  container: {
    maxWidth: '1200px',
    margin: '40px auto',
    padding: '20px',
    color: '#1e293b',
  },
  heading: {
    marginBottom: '30px',
  },
  title: {
    fontSize: '32px',
    marginBottom: '8px',
  },
  subtitle: {
    color: '#64748b',
  },
  statsGrid: {
    display: 'grid',
    gridTemplateColumns: 'repeat(auto-fit, minmax(180px, 1fr))',
    gap: '18px',
    marginBottom: '40px',
  },
  statCard: {
    padding: '24px',
    borderRadius: '14px',
    minHeight: '125px',
  },
  statTitle: {
    color: '#475569',
    fontSize: '14px',
    marginBottom: '18px',
  },
  statValue: {
    fontSize: '28px',
    fontWeight: '700',
  },
  recentSection: {
    background: '#ffffff',
    padding: '24px',
    borderRadius: '14px',
    boxShadow: '0 5px 20px rgba(15, 23, 42, 0.06)',
    border: '1px solid #e2e8f0',
  },
  sectionTitle: {
    fontSize: '22px',
    marginBottom: '22px',
  },
  tableWrapper: {
    width: '100%',
    overflowX: 'auto',
  },
  table: {
    width: '100%',
    borderCollapse: 'collapse',
    textAlign: 'left',
    minWidth: '650px',
  },
  th: {
    padding: '14px',
    background: '#f8fafc',
    color: '#475569',
    fontSize: '13px',
    borderBottom: '1px solid #e2e8f0',
  },
  td: {
    padding: '15px 14px',
    borderBottom: '1px solid #f1f5f9',
    fontSize: '13px',
  },
  status: {
    display: 'inline-block',
    padding: '6px 10px',
    borderRadius: '20px',
    fontSize: '12px',
    fontWeight: '600',
    whiteSpace: 'nowrap',
  },
  empty: {
    textAlign: 'center',
    padding: '35px 15px',
    color: '#64748b',
  },
}

export default Dashboard
